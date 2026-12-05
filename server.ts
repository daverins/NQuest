import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PAYSTACK_API_BASE = 'https://api.paystack.co';

type PaidLandId =
  | 'plus'
  | 'minus'
  | 'times'
  | 'sharing'
  | 'fraction'
  | 'naira'
  | 'clock'
  | 'measuring'
  | 'shape';

type PassType = 'single_land' | 'full_quest';

const PAID_LANDS: Record<PaidLandId, string> = {
  plus: 'Plus River',
  minus: 'Minus Mountain',
  times: 'Times Table Forest',
  sharing: 'Sharing Farm',
  fraction: 'Fraction Bakery',
  naira: 'Naira Market',
  clock: 'Clock Tower',
  measuring: 'Measuring Workshop',
  shape: 'Shape & Chart Palace',
};

const SINGLE_LAND_NAIRA = 3500;
const SINGLE_LAND_KOBO = SINGLE_LAND_NAIRA * 100;
const FULL_QUEST_NAIRA = 30000;
const FULL_QUEST_KOBO = FULL_QUEST_NAIRA * 100;

interface VerifiedPaymentRecord {
  reference: string;
  passType: PassType;
  passName: string;
  targetLandId?: PaidLandId;
  amountNaira: number;
  creditAppliedNaira: number;
  currency: 'NGN';
  email: string;
  learnerName?: string;
  channel: string;
  paidAt: string;
  expiresAt?: string;
  mode: 'test' | 'live';
}

interface PendingCheckoutRecord {
  reference: string;
  passType: PassType;
  targetLandId?: PaidLandId;
  expectedAmountKobo: number;
  creditAppliedNaira: number;
  learnerName?: string;
}

const MAX_CACHE_ENTRIES = 1000;
const RECEIPTS_STORE_PATH = path.resolve(__dirname, '.paystack-verified-receipts.json');
const verifiedPayments = new Map<string, VerifiedPaymentRecord>();
const pendingCheckouts = new Map<string, PendingCheckoutRecord>();

function loadPersistedVerifiedPayments(): void {
  try {
    if (!fs.existsSync(RECEIPTS_STORE_PATH)) return;
    const raw = fs.readFileSync(RECEIPTS_STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return;
    for (const item of parsed) {
      if (
        item &&
        typeof item === 'object' &&
        typeof (item as VerifiedPaymentRecord).reference === 'string'
      ) {
        verifiedPayments.set(
          (item as VerifiedPaymentRecord).reference,
          item as VerifiedPaymentRecord
        );
      }
    }
  } catch {
    // Ignore corrupted cache file on boot
  }
}

function persistVerifiedPayments(): void {
  try {
    const entries = Array.from(verifiedPayments.values());
    fs.writeFileSync(RECEIPTS_STORE_PATH, JSON.stringify(entries, null, 2), 'utf8');
  } catch {
    // Non-fatal if filesystem is read-only
  }
}

loadPersistedVerifiedPayments();

function cacheVerifiedPayment(record: VerifiedPaymentRecord): void {
  if (verifiedPayments.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = verifiedPayments.keys().next().value;
    if (oldestKey) verifiedPayments.delete(oldestKey);
  }
  verifiedPayments.set(record.reference, record);
  persistVerifiedPayments();
}

function cachePendingCheckout(record: PendingCheckoutRecord): void {
  if (pendingCheckouts.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = pendingCheckouts.keys().next().value;
    if (oldestKey) pendingCheckouts.delete(oldestKey);
  }
  pendingCheckouts.set(record.reference, record);
}

function getPaystackSecretKey(): string {
  return (process.env.PAYSTACK_SECRET_KEY ?? '').trim();
}

function getPaystackMode(secretKey: string): 'test' | 'live' | 'unconfigured' {
  if (!secretKey) return 'unconfigured';
  if (secretKey.startsWith('sk_live_')) return 'live';
  if (secretKey.startsWith('sk_test_')) return 'test';
  return 'test';
}

function getCachedVerifiedPayment(
  reference: string,
  secretKey: string
): VerifiedPaymentRecord | undefined {
  const cached = verifiedPayments.get(reference);
  if (!cached) return undefined;
  const activeMode = getPaystackMode(secretKey);
  if (activeMode !== 'unconfigured' && cached.mode !== activeMode) {
    return undefined;
  }
  return cached;
}

interface FirebaseAppletConfig {
  projectId: string;
  firestoreDatabaseId: string;
  apiKey: string;
}

let cachedFirebaseAppletConfig: FirebaseAppletConfig | null | undefined;
function getFirebaseAppletConfig(): FirebaseAppletConfig | null {
  if (cachedFirebaseAppletConfig !== undefined) return cachedFirebaseAppletConfig;
  try {
    const configPath = path.resolve(__dirname, 'firebase-applet-config.json');
    if (fs.existsSync(configPath)) {
      const parsed = JSON.parse(fs.readFileSync(configPath, 'utf8')) as {
        projectId?: unknown;
        firestoreDatabaseId?: unknown;
        apiKey?: unknown;
      };
      if (typeof parsed.projectId === 'string' && parsed.projectId.trim()) {
        cachedFirebaseAppletConfig = {
          projectId: parsed.projectId.trim(),
          firestoreDatabaseId:
            typeof parsed.firestoreDatabaseId === 'string' && parsed.firestoreDatabaseId.trim()
              ? parsed.firestoreDatabaseId.trim()
              : '(default)',
          apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey.trim() : '',
        };
        return cachedFirebaseAppletConfig;
      }
    }
  } catch {
    // Ignore unreadable firebase config
  }
  cachedFirebaseAppletConfig = null;
  return null;
}

let cachedFirebaseWebApiKey: string | null | undefined;
function getFirebaseWebApiKey(): string | null {
  if (cachedFirebaseWebApiKey !== undefined) return cachedFirebaseWebApiKey;
  const fromEnv = (process.env.FIREBASE_WEB_API_KEY ?? '').trim();
  if (fromEnv) {
    cachedFirebaseWebApiKey = fromEnv;
    return fromEnv;
  }
  const appletCfg = getFirebaseAppletConfig();
  cachedFirebaseWebApiKey = appletCfg?.apiKey || null;
  return cachedFirebaseWebApiKey;
}

interface GoogleServiceAccount {
  client_email: string;
  private_key: string;
  token_uri?: string;
}

let cachedGoogleAccessToken: { token: string; expiresAt: number } | null = null;
async function getFirestoreAdminAccessToken(): Promise<string | null> {
  const rawJson = (process.env.FIREBASE_SERVICE_ACCOUNT_JSON ?? '').trim();
  if (!rawJson) return null;

  const now = Date.now();
  if (cachedGoogleAccessToken && cachedGoogleAccessToken.expiresAt > now + 60_000) {
    return cachedGoogleAccessToken.token;
  }

  let sa: GoogleServiceAccount;
  try {
    const parsed = JSON.parse(rawJson) as Partial<GoogleServiceAccount>;
    if (typeof parsed.client_email !== 'string' || typeof parsed.private_key !== 'string') {
      return null;
    }
    sa = {
      client_email: parsed.client_email,
      private_key: parsed.private_key.replace(/\\n/g, '\n'),
      token_uri:
        typeof parsed.token_uri === 'string' && parsed.token_uri
          ? parsed.token_uri
          : 'https://oauth2.googleapis.com/token',
    };
  } catch {
    return null;
  }

  const iat = Math.floor(now / 1000);
  const exp = iat + 3600;
  const headerB64 = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url');
  const claimB64 = Buffer.from(
    JSON.stringify({
      iss: sa.client_email,
      scope: 'https://www.googleapis.com/auth/datastore',
      aud: sa.token_uri,
      iat,
      exp,
    })
  ).toString('base64url');

  const unsignedJwt = `${headerB64}.${claimB64}`;
  const signature = crypto
    .createSign('RSA-SHA256')
    .update(unsignedJwt)
    .sign(sa.private_key, 'base64url');
  const assertion = `${unsignedJwt}.${signature}`;

  try {
    const tokenRes = await fetch(sa.token_uri!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
        assertion,
      }),
    });
    if (!tokenRes.ok) return null;
    const tokenData = (await tokenRes.json()) as { access_token?: string; expires_in?: number };
    if (!tokenData.access_token) return null;
    cachedGoogleAccessToken = {
      token: tokenData.access_token,
      expiresAt: now + (tokenData.expires_in ?? 3600) * 1000,
    };
    return tokenData.access_token;
  } catch {
    return null;
  }
}

const ALL_LAND_IDS = [
  'number',
  'plus',
  'minus',
  'times',
  'sharing',
  'fraction',
  'naira',
  'clock',
  'measuring',
  'shape',
] as const;

/**
 * Server-authoritative Firestore sync: persists a verified Paystack receipt and
 * updates pass entitlements on /users/{uid} using the Firebase Service Account.
 * Safe no-op when FIREBASE_SERVICE_ACCOUNT_JSON is not configured.
 */
async function syncVerifiedPaymentToFirestore(
  uid: string,
  record: VerifiedPaymentRecord
): Promise<boolean> {
  if (!/^[a-zA-Z0-9_-]{1,128}$/.test(uid) || !isValidReference(record.reference)) {
    return false;
  }
  const appletCfg = getFirebaseAppletConfig();
  const accessToken = await getFirestoreAdminAccessToken();
  if (!appletCfg || !accessToken) return false;

  const baseDocsUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
    appletCfg.projectId
  )}/databases/${encodeURIComponent(appletCfg.firestoreDatabaseId)}/documents`;
  const authHeaders = {
    Authorization: `Bearer ${accessToken}`,
    'Content-Type': 'application/json',
  };
  const nowIso = new Date().toISOString();

  try {
    // 1. Write append-only receipt document (create-only via currentDocument.exists=false)
    const receiptUrl = `${baseDocsUrl}/users/${encodeURIComponent(uid)}/receipts/${encodeURIComponent(
      record.reference
    )}?currentDocument.exists=false`;
    await fetch(receiptUrl, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        fields: {
          reference: { stringValue: record.reference },
          ownerId: { stringValue: uid },
          passType: { stringValue: record.passType },
          passName: { stringValue: record.passName.slice(0, 120) },
          targetLandId: { stringValue: (record.targetLandId ?? '').slice(0, 32) },
          amountNaira: { integerValue: String(Math.max(0, Math.round(record.amountNaira))) },
          creditAppliedNaira: {
            integerValue: String(Math.max(0, Math.round(record.creditAppliedNaira))),
          },
          currency: { stringValue: 'NGN' },
          email: { stringValue: (record.email ?? '').slice(0, 160) },
          channel: { stringValue: (record.channel || 'card').slice(0, 32) },
          paidAt: { stringValue: (record.paidAt || nowIso).slice(0, 64) },
          expiresAt: { stringValue: (record.expiresAt ?? '').slice(0, 64) },
          mode: { stringValue: record.mode === 'live' ? 'live' : 'test' },
          createdAt: { timestampValue: nowIso },
        },
      }),
    });

    // 2. Read existing /users/{uid} doc so we merge unlockedLandIds safely
    const userDocUrl = `${baseDocsUrl}/users/${encodeURIComponent(uid)}`;
    const userGetRes = await fetch(userDocUrl, { method: 'GET', headers: authHeaders });
    if (!userGetRes.ok) return false;
    const userDoc = (await userGetRes.json()) as {
      fields?: {
        unlockedLandIds?: { arrayValue?: { values?: Array<{ stringValue?: string }> } };
        hasFullQuestPass?: { booleanValue?: boolean };
        fullQuestExpiresAt?: { stringValue?: string };
      };
    };

    const existingLands = new Set<string>(['number']);
    const rawValues = userDoc.fields?.unlockedLandIds?.arrayValue?.values ?? [];
    for (const v of rawValues) {
      if (v.stringValue && (ALL_LAND_IDS as readonly string[]).includes(v.stringValue)) {
        existingLands.add(v.stringValue);
      }
    }

    let hasFullQuestPass = Boolean(userDoc.fields?.hasFullQuestPass?.booleanValue);
    if (record.passType === 'full_quest') {
      hasFullQuestPass = true;
      for (const id of ALL_LAND_IDS) existingLands.add(id);
    } else if (record.targetLandId) {
      existingLands.add(record.targetLandId);
    }

    const patchUrl =
      `${userDocUrl}?updateMask.fieldPaths=unlockedLandIds` +
      `&updateMask.fieldPaths=hasFullQuestPass` +
      `&updateMask.fieldPaths=fullQuestExpiresAt` +
      `&updateMask.fieldPaths=updatedAt`;
    const patchRes = await fetch(patchUrl, {
      method: 'PATCH',
      headers: authHeaders,
      body: JSON.stringify({
        fields: {
          unlockedLandIds: {
            arrayValue: {
              values: Array.from(existingLands).map((id) => ({ stringValue: id })),
            },
          },
          hasFullQuestPass: { booleanValue: hasFullQuestPass },
          fullQuestExpiresAt: {
            stringValue: (record.expiresAt ?? userDoc.fields?.fullQuestExpiresAt?.stringValue ?? '').slice(
              0,
              64
            ),
          },
          updatedAt: { timestampValue: nowIso },
        },
      }),
    });
    return patchRes.ok;
  } catch {
    return false;
  }
}

interface VerifiedFirebaseUser {
  uid: string;
  email: string;
  emailVerified: boolean;
}

async function verifyFirebaseIdToken(req: Request): Promise<VerifiedFirebaseUser | null> {
  const authHeader = req.get('authorization') ?? '';
  if (!authHeader.toLowerCase().startsWith('bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) return null;

  const apiKey = getFirebaseWebApiKey();
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        emailVerified?: boolean;
      }>;
    };
    const user = data.users?.[0];
    if (!user?.localId || !user.email) return null;
    return {
      uid: user.localId,
      email: user.email.trim().toLowerCase(),
      emailVerified: Boolean(user.emailVerified),
    };
  } catch {
    return null;
  }
}

function createRateLimiter(options: { windowMs: number; max: number; keyPrefix: string }) {
  const buckets = new Map<string, { count: number; resetAt: number }>();
  const MAX_BUCKETS = 5000;

  return (req: Request, res: Response, next: NextFunction): void => {
    const now = Date.now();
    if (buckets.size > MAX_BUCKETS) {
      for (const [key, entry] of buckets) {
        if (entry.resetAt <= now) buckets.delete(key);
      }
    }
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const key = `${options.keyPrefix}:${clientIp}`;
    const existing = buckets.get(key);
    if (!existing || existing.resetAt <= now) {
      buckets.set(key, { count: 1, resetAt: now + options.windowMs });
      next();
      return;
    }
    if (existing.count >= options.max) {
      const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: 'Too many requests. Please wait a moment and try again.',
      });
      return;
    }
    existing.count += 1;
    next();
  };
}

function redactReceiptForUnauthenticatedCaller(
  receipt: VerifiedPaymentRecord,
  verifiedUser: VerifiedFirebaseUser | null
): VerifiedPaymentRecord {
  const receiptEmail = receipt.email.trim().toLowerCase();
  if (
    verifiedUser &&
    verifiedUser.emailVerified &&
    receiptEmail &&
    verifiedUser.email === receiptEmail
  ) {
    return receipt;
  }
  return {
    ...receipt,
    email: '',
  };
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 160;
}

function isValidReference(value: string): boolean {
  return /^[A-Za-z0-9_-]{8,80}$/.test(value);
}

function isPaidLandId(value: unknown): value is PaidLandId {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(PAID_LANDS, value);
}

function isPassType(value: unknown): value is PassType {
  return value === 'single_land' || value === 'full_quest';
}

function buildCallbackUrl(req: Request): string | undefined {
  const appUrl = (process.env.APP_URL ?? '').trim();
  if (appUrl) {
    try {
      const parsed = new URL(appUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return `${parsed.origin}/#/plans`;
      }
    } catch {
      // Fall through to validated host header
    }
  }
  const rawHost = (req.get('x-forwarded-host') || req.get('host') || '').split(',')[0].trim();
  if (!rawHost || !/^[a-zA-Z0-9.-]+(?::\d{1,5})?$/.test(rawHost)) {
    return undefined;
  }
  const rawProto = (req.get('x-forwarded-proto') || req.protocol || 'https')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const safeProto = rawProto === 'http' ? 'http' : 'https';
  return `${safeProto}://${rawHost}/#/plans`;
}

/**
 * Verifies prior Single Land Paystack references on the server to safely calculate
 * upgrade credit for Full Quest Pass. Untrusted client counts are never trusted.
 */
async function computeVerifiedUpgradeCredit(
  priorReferences: unknown,
  secretKey: string,
  buyerEmail?: string
): Promise<{ creditNaira: number; creditedLandIds: PaidLandId[]; verifiedRefs: string[] }> {
  if (!Array.isArray(priorReferences) || priorReferences.length === 0) {
    return { creditNaira: 0, creditedLandIds: [], verifiedRefs: [] };
  }

  const normalizedBuyerEmail = buyerEmail?.trim().toLowerCase() ?? '';
  const candidateRefs = priorReferences
    .filter((ref): ref is string => typeof ref === 'string' && isValidReference(ref))
    .slice(0, 9);

  const creditedLands = new Set<PaidLandId>();
  const verifiedRefs: string[] = [];

  for (const ref of candidateRefs) {
    const cached = getCachedVerifiedPayment(ref, secretKey);
    if (cached && cached.passType === 'single_land' && cached.targetLandId) {
      const cachedEmail = cached.email.trim().toLowerCase();
      if (normalizedBuyerEmail && cachedEmail && cachedEmail !== normalizedBuyerEmail) {
        continue;
      }
      if (!creditedLands.has(cached.targetLandId)) {
        creditedLands.add(cached.targetLandId);
        verifiedRefs.push(ref);
      }
      continue;
    }

    try {
      const res = await fetch(
        `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(ref)}`,
        {
          method: 'GET',
          headers: { Authorization: `Bearer ${secretKey}` },
        }
      );
      if (!res.ok) continue;
      const payload = (await res.json()) as {
        status?: boolean;
        data?: {
          status?: string;
          amount?: number;
          currency?: string;
          channel?: string;
          paid_at?: string;
          customer?: { email?: string };
          metadata?: { passType?: unknown; targetLandId?: unknown };
        };
      };
      const tx = payload.data;
      if (
        payload.status &&
        tx &&
        tx.status === 'success' &&
        tx.currency === 'NGN' &&
        tx.metadata?.passType === 'single_land' &&
        isPaidLandId(tx.metadata?.targetLandId) &&
        typeof tx.amount === 'number' &&
        tx.amount >= SINGLE_LAND_KOBO
      ) {
        const landId = tx.metadata.targetLandId;
        cacheVerifiedPayment({
          reference: ref,
          passType: 'single_land',
          passName: `Land Pass: ${PAID_LANDS[landId]}`,
          targetLandId: landId,
          amountNaira: Math.round(tx.amount / 100),
          creditAppliedNaira: 0,
          currency: 'NGN',
          email: tx.customer?.email ?? '',
          channel: tx.channel ?? 'card',
          paidAt: tx.paid_at ?? new Date().toISOString(),
          mode: getPaystackMode(secretKey) === 'live' ? 'live' : 'test',
        });
        const txEmail = (tx.customer?.email ?? '').trim().toLowerCase();
        if (normalizedBuyerEmail && txEmail && txEmail !== normalizedBuyerEmail) {
          continue;
        }
        if (!creditedLands.has(landId)) {
          creditedLands.add(landId);
          verifiedRefs.push(ref);
        }
      }
    } catch {
      // Ignore transient lookup error for an individual prior reference
    }
  }

  const maxCreditNaira = FULL_QUEST_NAIRA - SINGLE_LAND_NAIRA;
  const creditNaira = Math.min(creditedLands.size * SINGLE_LAND_NAIRA, maxCreditNaira);
  return {
    creditNaira,
    creditedLandIds: Array.from(creditedLands),
    verifiedRefs,
  };
}

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers for all responses
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(self "https://checkout.paystack.com")'
    );
    if (isProd) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
      res.setHeader(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' https://js.paystack.co https://apis.google.com https://accounts.google.com https://www.gstatic.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' data: https://fonts.gstatic.com",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' https://api.paystack.co https://checkout.paystack.com https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://securetoken.googleapis.com https://identitytoolkit.googleapis.com",
          "frame-src 'self' https://checkout.paystack.com https://js.paystack.co https://*.firebaseapp.com https://accounts.google.com",
          "object-src 'none'",
          "base-uri 'self'",
          "frame-ancestors 'none'",
        ].join('; ')
      );
    }
    next();
  });

  const configRateLimit = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 120,
    keyPrefix: 'paystack-config',
  });
  const initRateLimit = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 15,
    keyPrefix: 'paystack-init',
  });
  const verifyRateLimit = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 30,
    keyPrefix: 'paystack-verify',
  });
  const restoreRateLimit = createRateLimiter({
    windowMs: 15 * 60 * 1000,
    max: 10,
    keyPrefix: 'paystack-restore',
  });

  // Paystack Webhook endpoint (raw body required for HMAC-SHA512 verification)
  app.post(
    '/api/paystack/webhook',
    express.raw({ type: 'application/json', limit: '256kb' }),
    (req: Request, res: Response) => {
      const secretKey = getPaystackSecretKey();
      if (!secretKey) {
        res.status(503).json({ error: 'Paystack webhook not configured.' });
        return;
      }

      const signature = req.get('x-paystack-signature') ?? '';
      if (!signature || !Buffer.isBuffer(req.body)) {
        res.status(401).json({ error: 'Missing webhook signature.' });
        return;
      }

      const expectedHex = crypto
        .createHmac('sha512', secretKey)
        .update(req.body)
        .digest('hex');

      const sigBuf = Buffer.from(signature, 'utf8');
      const expBuf = Buffer.from(expectedHex, 'utf8');
      if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
        res.status(401).json({ error: 'Invalid webhook signature.' });
        return;
      }

      try {
        const event = JSON.parse(req.body.toString('utf8')) as {
          event?: string;
          data?: {
            reference?: string;
            status?: string;
            amount?: number;
            currency?: string;
            channel?: string;
            paid_at?: string;
            customer?: { email?: string };
            metadata?: {
              passType?: unknown;
              targetLandId?: unknown;
              creditAppliedNaira?: unknown;
            };
          };
        };

        if (event.event === 'charge.success' && event.data) {
          const { reference, status, amount, currency, channel, paid_at, customer, metadata } =
            event.data;
          if (
            reference &&
            isValidReference(reference) &&
            status === 'success' &&
            currency === 'NGN' &&
            isPassType(metadata?.passType) &&
            typeof amount === 'number'
          ) {
            const pending = pendingCheckouts.get(reference);
            const passType = metadata.passType;

            if (passType === 'single_land' && isPaidLandId(metadata.targetLandId)) {
              if (amount >= SINGLE_LAND_KOBO) {
                cacheVerifiedPayment({
                  reference,
                  passType: 'single_land',
                  passName: `Land Pass: ${PAID_LANDS[metadata.targetLandId]}`,
                  targetLandId: metadata.targetLandId,
                  amountNaira: Math.round(amount / 100),
                  creditAppliedNaira: 0,
                  currency: 'NGN',
                  email: customer?.email ?? '',
                  channel: channel ?? 'card',
                  paidAt: paid_at ?? new Date().toISOString(),
                  mode: getPaystackMode(secretKey) === 'live' ? 'live' : 'test',
                });
              }
            } else if (passType === 'full_quest') {
              const requiredKobo = pending?.expectedAmountKobo ?? FULL_QUEST_KOBO;
              if (amount >= requiredKobo) {
                const paidAtIso = paid_at ?? new Date().toISOString();
                cacheVerifiedPayment({
                  reference,
                  passType: 'full_quest',
                  passName: 'Full Quest Pass (All 10 Lands)',
                  amountNaira: Math.round(amount / 100),
                  creditAppliedNaira: pending?.creditAppliedNaira ?? 0,
                  currency: 'NGN',
                  email: customer?.email ?? '',
                  channel: channel ?? 'card',
                  paidAt: paidAtIso,
                  mode: getPaystackMode(secretKey) === 'live' ? 'live' : 'test',
                });
              }
            }
          }
        }

        res.status(200).json({ received: true });
      } catch {
        res.status(400).json({ error: 'Malformed webhook payload.' });
      }
    }
  );

  // JSON parser for regular API routes
  app.use('/api', express.json({ limit: '32kb' }));

  // Public Paystack readiness + server-authoritative pay-as-you-go pass catalog
  app.get('/api/paystack/config', configRateLimit, (_req: Request, res: Response) => {
    const secretKey = getPaystackSecretKey();
    const mode = getPaystackMode(secretKey);

    res.json({
      configured: Boolean(secretKey),
      mode,
      currency: 'NGN',
      passes: {
        single_land: {
          passType: 'single_land',
          name: 'Land Pass',
          amountNaira: SINGLE_LAND_NAIRA,
          billing: 'one_time',
        },
        full_quest: {
          passType: 'full_quest',
          name: 'Full Quest Pass',
          amountNaira: FULL_QUEST_NAIRA,
          billing: 'one_time',
        },
      },
    });
  });

  // Initialize a one-time Paystack Pay-As-You-Go transaction
  app.post('/api/paystack/initialize', initRateLimit, async (req: Request, res: Response) => {
    const secretKey = getPaystackSecretKey();
    if (!secretKey) {
      res.status(503).json({
        code: 'PAYSTACK_NOT_CONFIGURED',
        error:
          'Paystack is not connected yet. Add PAYSTACK_SECRET_KEY in Settings -> Secrets to enable Naira checkout.',
      });
      return;
    }

    const body = req.body as {
      passType?: unknown;
      targetLandId?: unknown;
      email?: unknown;
      learnerName?: unknown;
      priorReferences?: unknown;
    };

    if (!isPassType(body.passType)) {
      res.status(400).json({ error: 'Please select a valid pass (Land Pass or Full Quest Pass).' });
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid parent or guardian email address.' });
      return;
    }

    const learnerName =
      typeof body.learnerName === 'string'
        ? body.learnerName.trim().slice(0, 60) || 'Neema'
        : 'Neema';

    let targetLandId: PaidLandId | undefined;
    let passName = '';
    let amountNaira = 0;
    let creditAppliedNaira = 0;
    let verifiedPriorRefs: string[] = [];

    if (body.passType === 'single_land') {
      if (!isPaidLandId(body.targetLandId)) {
        res.status(400).json({ error: 'Please choose a locked Maths Land to unlock.' });
        return;
      }
      targetLandId = body.targetLandId;
      passName = `Land Pass: ${PAID_LANDS[targetLandId]}`;
      amountNaira = SINGLE_LAND_NAIRA;
    } else {
      const credit = await computeVerifiedUpgradeCredit(body.priorReferences, secretKey, email);
      if (credit.creditedLandIds.length >= Object.keys(PAID_LANDS).length) {
        res.status(400).json({ error: 'All 10 Maths Lands are already unlocked!' });
        return;
      }
      creditAppliedNaira = credit.creditNaira;
      verifiedPriorRefs = credit.verifiedRefs;
      amountNaira = Math.max(SINGLE_LAND_NAIRA, FULL_QUEST_NAIRA - creditAppliedNaira);
      passName = 'Full Quest Pass (All 10 Lands)';
    }

    const amountKobo = amountNaira * 100;
    const refTag = targetLandId ? `LAND_${targetLandId.toUpperCase()}` : 'FULL_QUEST';
    const reference = `NMQ_${refTag}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
    const callbackUrl = buildCallbackUrl(req);

    const payload: Record<string, unknown> = {
      email,
      amount: amountKobo,
      currency: 'NGN',
      reference,
      channels: ['card', 'bank', 'ussd', 'bank_transfer', 'mobile_money'],
      metadata: {
        passType: body.passType,
        passName,
        ...(targetLandId ? { targetLandId } : {}),
        creditAppliedNaira,
        creditedReferences: verifiedPriorRefs,
        learnerName,
        app: 'NeemasMathsQuest',
        custom_fields: [
          {
            display_name: 'Pass',
            variable_name: 'pass_name',
            value: passName,
          },
          {
            display_name: 'Learner',
            variable_name: 'learner_name',
            value: learnerName,
          },
        ],
      },
    };

    if (callbackUrl) {
      payload.callback_url = callbackUrl;
    }

    try {
      const upstream = await fetch(`${PAYSTACK_API_BASE}/transaction/initialize`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${secretKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await upstream.json()) as {
        status?: boolean;
        message?: string;
        data?: {
          authorization_url?: string;
          access_code?: string;
          reference?: string;
        };
      };

      if (!upstream.ok || !data.status || !data.data?.access_code || !data.data?.reference) {
        res.status(502).json({
          error: data.message || 'Could not start Paystack checkout. Please check your Paystack key.',
        });
        return;
      }

      cachePendingCheckout({
        reference: data.data.reference,
        passType: body.passType,
        targetLandId,
        expectedAmountKobo: amountKobo,
        creditAppliedNaira,
        learnerName,
      });

      res.json({
        accessCode: data.data.access_code,
        authorizationUrl: data.data.authorization_url,
        reference: data.data.reference,
        passType: body.passType,
        targetLandId,
        amountNaira,
        creditAppliedNaira,
        mode: getPaystackMode(secretKey),
      });
    } catch {
      res.status(502).json({
        error:
          'Unable to reach Paystack right now. Please check your internet connection and try again.',
      });
    }
  });

  // Verify a one-time Paystack transaction server-side before unlocking the pass
  app.get('/api/paystack/verify/:reference', verifyRateLimit, async (req: Request, res: Response) => {
    const reference = req.params.reference ?? '';
    if (!isValidReference(reference)) {
      res.status(400).json({ error: 'Invalid payment reference format.' });
      return;
    }

    const secretKey = getPaystackSecretKey();
    const verifiedUser = await verifyFirebaseIdToken(req);
    const cached = getCachedVerifiedPayment(reference, secretKey);
    if (cached) {
      if (verifiedUser?.emailVerified) {
        await syncVerifiedPaymentToFirestore(verifiedUser.uid, cached);
      }
      res.json({ verified: true, payment: cached });
      return;
    }

    if (!secretKey) {
      res.status(503).json({
        code: 'PAYSTACK_NOT_CONFIGURED',
        error: 'Paystack is not configured on the server.',
      });
      return;
    }

    try {
      const upstream = await fetch(
        `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(reference)}`,
        {
          method: 'GET',
          headers: { Authorization: `Bearer ${secretKey}` },
        }
      );

      const payload = (await upstream.json()) as {
        status?: boolean;
        message?: string;
        data?: {
          status?: string;
          reference?: string;
          amount?: number;
          currency?: string;
          channel?: string;
          paid_at?: string;
          customer?: { email?: string };
          metadata?: {
            passType?: unknown;
            targetLandId?: unknown;
            creditedReferences?: unknown;
          };
        };
      };

      if (!upstream.ok || !payload.status || !payload.data) {
        res.status(400).json({
          verified: false,
          error: payload.message || 'Could not verify this Paystack payment.',
        });
        return;
      }

      const tx = payload.data;
      if (tx.status !== 'success') {
        res.status(402).json({
          verified: false,
          error: `Payment status is "${tx.status ?? 'incomplete'}". Please complete checkout to unlock your pass.`,
        });
        return;
      }

      if (tx.currency !== 'NGN') {
        res.status(400).json({ verified: false, error: 'Unexpected payment currency.' });
        return;
      }

      const passType = tx.metadata?.passType;
      if (!isPassType(passType)) {
        res.status(400).json({
          verified: false,
          error: 'Transaction does not match a valid pass.',
        });
        return;
      }

      let targetLandId: PaidLandId | undefined;
      let passName = '';
      let requiredAmountKobo = SINGLE_LAND_KOBO;
      let creditAppliedNaira = 0;

      if (passType === 'single_land') {
        if (!isPaidLandId(tx.metadata?.targetLandId)) {
          res.status(400).json({ verified: false, error: 'Invalid land in transaction metadata.' });
          return;
        }
        targetLandId = tx.metadata.targetLandId;
        passName = `Land Pass: ${PAID_LANDS[targetLandId]}`;
        requiredAmountKobo = SINGLE_LAND_KOBO;
      } else {
        const pending = pendingCheckouts.get(reference);
        if (pending && pending.passType === 'full_quest') {
          requiredAmountKobo = pending.expectedAmountKobo;
          creditAppliedNaira = pending.creditAppliedNaira;
        } else {
          // Re-verify any credited references from metadata if server restarted
          const credit = await computeVerifiedUpgradeCredit(
            tx.metadata?.creditedReferences,
            secretKey,
            tx.customer?.email
          );
          creditAppliedNaira = credit.creditNaira;
          requiredAmountKobo = Math.max(SINGLE_LAND_NAIRA, FULL_QUEST_NAIRA - creditAppliedNaira) * 100;
        }
        passName = 'Full Quest Pass (All 10 Lands)';
      }

      if (typeof tx.amount !== 'number' || tx.amount < requiredAmountKobo) {
        res.status(400).json({
          verified: false,
          error: 'Paid amount does not match the required pass price.',
        });
        return;
      }

      const pendingForLearner = pendingCheckouts.get(reference);
      const rawMetaLearner = (tx.metadata as { learnerName?: unknown } | undefined)?.learnerName;
      const verifiedLearnerName =
        typeof rawMetaLearner === 'string' && rawMetaLearner.trim()
          ? rawMetaLearner.trim().slice(0, 60)
          : pendingForLearner?.learnerName;

      const paidAtIso = tx.paid_at ?? new Date().toISOString();
      const record: VerifiedPaymentRecord = {
        reference: tx.reference ?? reference,
        passType,
        passName,
        ...(targetLandId ? { targetLandId } : {}),
        amountNaira: Math.round(tx.amount / 100),
        creditAppliedNaira,
        currency: 'NGN',
        email: tx.customer?.email ?? '',
        ...(verifiedLearnerName ? { learnerName: verifiedLearnerName } : {}),
        channel: tx.channel ?? 'card',
        paidAt: paidAtIso,
        mode: getPaystackMode(secretKey) === 'live' ? 'live' : 'test',
      };

      cacheVerifiedPayment(record);
      pendingCheckouts.delete(record.reference);
      if (verifiedUser?.emailVerified) {
        await syncVerifiedPaymentToFirestore(verifiedUser.uid, record);
      }
      res.json({ verified: true, payment: record });
    } catch {
      res.status(502).json({
        verified: false,
        error: 'Unable to verify payment with Paystack right now. Please try again.',
      });
    }
  });

  // Restore purchases using a signed-in verified parent email or a Paystack receipt reference
  app.post('/api/paystack/restore', restoreRateLimit, async (req: Request, res: Response) => {
    const body = req.body as { query?: unknown };
    const rawQuery = typeof body.query === 'string' ? body.query.trim() : '';
    if (!rawQuery) {
      res.status(400).json({
        error: 'Please enter the email address or Paystack receipt reference used for payment.',
      });
      return;
    }

    const secretKey = getPaystackSecretKey();
    const activeMode = getPaystackMode(secretKey);
    const verifiedUser = await verifyFirebaseIdToken(req);
    const isEmailQuery = rawQuery.includes('@');

    if (isEmailQuery) {
      const normalizedEmail = rawQuery.toLowerCase();
      if (!isValidEmail(normalizedEmail)) {
        res.status(400).json({ error: 'Please enter a valid email address.' });
        return;
      }

      if (!verifiedUser || !verifiedUser.emailVerified) {
        res.status(401).json({
          restored: false,
          error:
            'Please sign in with your verified parent email to restore passes by email, or enter your Paystack receipt reference (e.g. NMQ_...).',
        });
        return;
      }

      if (verifiedUser.email !== normalizedEmail) {
        res.status(403).json({
          restored: false,
          error:
            'You can only restore by email for the signed-in parent account. To restore another receipt, paste the Paystack receipt reference (e.g. NMQ_...).',
        });
        return;
      }

      // If Paystack is configured, also query recent successful Paystack transactions for this email
      if (secretKey) {
        try {
          const upstream = await fetch(
            `${PAYSTACK_API_BASE}/transaction?status=success&perPage=100`,
            {
              method: 'GET',
              headers: { Authorization: `Bearer ${secretKey}` },
            }
          );
          if (upstream.ok) {
            const payload = (await upstream.json()) as {
              status?: boolean;
              data?: Array<{
                reference?: string;
                status?: string;
                amount?: number;
                currency?: string;
                channel?: string;
                paid_at?: string;
                customer?: { email?: string };
                metadata?: {
                  passType?: unknown;
                  targetLandId?: unknown;
                  creditAppliedNaira?: unknown;
                  creditedReferences?: unknown;
                  learnerName?: unknown;
                };
              }>;
            };
            if (payload.status && Array.isArray(payload.data)) {
              for (const tx of payload.data) {
                const txEmail = (tx.customer?.email ?? '').trim().toLowerCase();
                if (
                  txEmail !== normalizedEmail ||
                  tx.status !== 'success' ||
                  tx.currency !== 'NGN' ||
                  !tx.reference ||
                  !isValidReference(tx.reference) ||
                  typeof tx.amount !== 'number'
                ) {
                  continue;
                }
                const pType = tx.metadata?.passType;
                if (!isPassType(pType)) continue;
                const txLearner =
                  typeof tx.metadata?.learnerName === 'string' && tx.metadata.learnerName.trim()
                    ? tx.metadata.learnerName.trim().slice(0, 60)
                    : undefined;

                if (pType === 'single_land' && isPaidLandId(tx.metadata?.targetLandId)) {
                  if (tx.amount >= SINGLE_LAND_KOBO) {
                    cacheVerifiedPayment({
                      reference: tx.reference,
                      passType: 'single_land',
                      passName: `Land Pass: ${PAID_LANDS[tx.metadata.targetLandId]}`,
                      targetLandId: tx.metadata.targetLandId,
                      amountNaira: Math.round(tx.amount / 100),
                      creditAppliedNaira: 0,
                      currency: 'NGN',
                      email: tx.customer?.email ?? normalizedEmail,
                      ...(txLearner ? { learnerName: txLearner } : {}),
                      channel: tx.channel ?? 'card',
                      paidAt: tx.paid_at ?? new Date().toISOString(),
                      mode: getPaystackMode(secretKey) === 'live' ? 'live' : 'test',
                    });
                  }
                } else if (pType === 'full_quest') {
                  const credit = await computeVerifiedUpgradeCredit(
                    tx.metadata?.creditedReferences,
                    secretKey,
                    tx.customer?.email
                  );
                  const requiredKobo =
                    Math.max(SINGLE_LAND_NAIRA, FULL_QUEST_NAIRA - credit.creditNaira) * 100;
                  if (tx.amount >= requiredKobo) {
                    cacheVerifiedPayment({
                      reference: tx.reference,
                      passType: 'full_quest',
                      passName: 'Full Quest Pass (All 10 Lands)',
                      amountNaira: Math.round(tx.amount / 100),
                      creditAppliedNaira: credit.creditNaira,
                      currency: 'NGN',
                      email: tx.customer?.email ?? normalizedEmail,
                      ...(txLearner ? { learnerName: txLearner } : {}),
                      channel: tx.channel ?? 'card',
                      paidAt: tx.paid_at ?? new Date().toISOString(),
                      mode: activeMode === 'live' ? 'live' : 'test',
                    });
                  }
                }
              }
            }
          }
        } catch {
          // Fall back to cached receipts if Paystack list endpoint is unreachable
        }
      }

      const matched = Array.from(verifiedPayments.values()).filter(
        (r) =>
          r.email.trim().toLowerCase() === normalizedEmail &&
          (activeMode === 'unconfigured' || r.mode === activeMode)
      );

      if (matched.length === 0) {
        res.status(404).json({
          restored: false,
          error:
            'No verified Paystack passes were found for that email address. You can also paste your Paystack receipt reference (e.g. NMQ_...).',
        });
        return;
      }

      for (const receipt of matched) {
        await syncVerifiedPaymentToFirestore(verifiedUser.uid, receipt);
      }

      const latestLearnerName = [...matched]
        .reverse()
        .find((r) => r.learnerName && r.learnerName.trim())?.learnerName;

      res.json({
        restored: true,
        receipts: matched,
        ...(latestLearnerName ? { learnerName: latestLearnerName } : {}),
      });
      return;
    }

    // Reference lookup
    if (!isValidReference(rawQuery)) {
      res.status(400).json({
        error: 'Please enter a valid email address or Paystack receipt reference.',
      });
      return;
    }

    const cached = getCachedVerifiedPayment(rawQuery, secretKey);
    if (cached) {
      if (verifiedUser?.emailVerified) {
        await syncVerifiedPaymentToFirestore(verifiedUser.uid, cached);
      }
      const safeReceipt = redactReceiptForUnauthenticatedCaller(cached, verifiedUser);
      res.json({
        restored: true,
        receipts: [safeReceipt],
        ...(safeReceipt.learnerName ? { learnerName: safeReceipt.learnerName } : {}),
      });
      return;
    }

    if (!secretKey) {
      res.status(404).json({
        restored: false,
        error: 'Could not find that receipt reference.',
      });
      return;
    }

    try {
      const upstream = await fetch(
        `${PAYSTACK_API_BASE}/transaction/verify/${encodeURIComponent(rawQuery)}`,
        {
          method: 'GET',
          headers: { Authorization: `Bearer ${secretKey}` },
        }
      );
      const payload = (await upstream.json()) as {
        status?: boolean;
        data?: {
          status?: string;
          reference?: string;
          amount?: number;
          currency?: string;
          channel?: string;
          paid_at?: string;
          customer?: { email?: string };
          metadata?: {
            passType?: unknown;
            targetLandId?: unknown;
            creditAppliedNaira?: unknown;
            creditedReferences?: unknown;
            learnerName?: unknown;
          };
        };
      };

      const tx = payload.data;
      if (
        !upstream.ok ||
        !payload.status ||
        !tx ||
        tx.status !== 'success' ||
        tx.currency !== 'NGN' ||
        !isPassType(tx.metadata?.passType) ||
        typeof tx.amount !== 'number'
      ) {
        res.status(404).json({
          restored: false,
          error: 'Could not find a completed Paystack pass for that receipt reference.',
        });
        return;
      }

      const passType = tx.metadata.passType;
      let targetLandId: PaidLandId | undefined;
      let passName = 'Full Quest Pass (All 10 Lands)';
      let requiredAmountKobo = SINGLE_LAND_KOBO;
      let creditAppliedNaira = 0;

      if (passType === 'single_land') {
        if (!isPaidLandId(tx.metadata.targetLandId)) {
          res.status(400).json({ restored: false, error: 'Invalid land in transaction metadata.' });
          return;
        }
        targetLandId = tx.metadata.targetLandId;
        passName = `Land Pass: ${PAID_LANDS[targetLandId]}`;
        requiredAmountKobo = SINGLE_LAND_KOBO;
      } else {
        const pending = pendingCheckouts.get(rawQuery);
        if (pending && pending.passType === 'full_quest') {
          requiredAmountKobo = pending.expectedAmountKobo;
          creditAppliedNaira = pending.creditAppliedNaira;
        } else {
          const credit = await computeVerifiedUpgradeCredit(
            tx.metadata?.creditedReferences,
            secretKey,
            tx.customer?.email
          );
          creditAppliedNaira = credit.creditNaira;
          requiredAmountKobo =
            Math.max(SINGLE_LAND_NAIRA, FULL_QUEST_NAIRA - creditAppliedNaira) * 100;
        }
      }

      if (tx.amount < requiredAmountKobo) {
        res.status(400).json({
          restored: false,
          error: 'Paid amount does not match the required pass price.',
        });
        return;
      }

      const txLearner =
        typeof tx.metadata?.learnerName === 'string' && tx.metadata.learnerName.trim()
          ? tx.metadata.learnerName.trim().slice(0, 60)
          : undefined;

      const record: VerifiedPaymentRecord = {
        reference: tx.reference ?? rawQuery,
        passType,
        passName,
        ...(targetLandId ? { targetLandId } : {}),
        amountNaira: Math.round(tx.amount / 100),
        creditAppliedNaira,
        currency: 'NGN',
        email: tx.customer?.email ?? '',
        ...(txLearner ? { learnerName: txLearner } : {}),
        channel: tx.channel ?? 'card',
        paidAt: tx.paid_at ?? new Date().toISOString(),
        mode: activeMode === 'live' ? 'live' : 'test',
      };

      cacheVerifiedPayment(record);
      if (verifiedUser?.emailVerified) {
        await syncVerifiedPaymentToFirestore(verifiedUser.uid, record);
      }
      const safeReceipt = redactReceiptForUnauthenticatedCaller(record, verifiedUser);
      res.json({
        restored: true,
        receipts: [safeReceipt],
        ...(safeReceipt.learnerName ? { learnerName: safeReceipt.learnerName } : {}),
      });
    } catch {
      res.status(502).json({
        restored: false,
        error: 'Unable to reach Paystack right now. Please try again.',
      });
    }
  });

  // Mount Vite dev middleware or serve production build
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        ws: false,
        hmr: false,
      },
      appType: 'spa',
    });

    app.get('/@vite/client', async (_req: Request, res: Response, next) => {
      try {
        const transformed = await vite.transformRequest('/@vite/client');
        if (!transformed) {
          next();
          return;
        }
        const patchedCode = transformed.code.replace(
          /let wsTransport = createWebSocketModuleRunnerTransport\(\{[\s\S]*?pingInterval: hmrTimeout\s*\}\);/,
          'let wsTransport = { async connect() {}, async disconnect() {}, send() {} };'
        );
        res.setHeader('Cache-Control', 'no-cache');
        res.type('text/javascript').send(patchedCode);
      } catch {
        next();
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        setHeaders: (res, filePath) => {
          const base = path.basename(filePath);
          if (
            base === 'sw.js' ||
            base === 'registerSW.js' ||
            base === 'manifest.webmanifest' ||
            base === 'index.html'
          ) {
            res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
          }
          if (base === 'manifest.webmanifest') {
            res.type('application/manifest+json');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-cache, max-age=0, must-revalidate');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Neema's Maths Quest server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
