import { deleteApp, initializeApp } from 'firebase/app';
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type Unsubscribe,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Unsubscribe as FirestoreUnsubscribe,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import type {
  AgeGroup,
  BrickItem,
  ChildLearnerProgress,
  ChildProfile,
  FamilyEntitlements,
  LandId,
  PaidLandId,
  PaymentReceipt,
  PrimaryGrade,
} from '../types/quest';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(): Promise<void> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return;
  }
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

const REMEMBERED_EMAILS_STORAGE_KEY = 'neema-remembered-emails-v1';

export function rememberLoginEmail(email: string | null | undefined): void {
  const cleaned = (email ?? '').trim().toLowerCase();
  if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned)) return;
  try {
    const raw = localStorage.getItem(REMEMBERED_EMAILS_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as unknown[]) : [];
    const list = Array.isArray(existing)
      ? existing.filter((item): item is string => typeof item === 'string')
      : [];
    const next = [cleaned, ...list.filter((e) => e !== cleaned)].slice(0, 5);
    localStorage.setItem(REMEMBERED_EMAILS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}

function mapFirebaseAuthError(err: unknown, fallback: string): Error {
  const code =
    err && typeof err === 'object' && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  switch (code) {
    case 'auth/popup-closed-by-user':
      return new Error('Google sign-in window was closed before completing login.');
    case 'auth/popup-blocked':
      return new Error(
        'Pop-up was blocked by your browser. Please allow pop-ups for this site and try again.'
      );
    case 'auth/cancelled-popup-request':
      return new Error('Another sign-in popup is already open.');
    case 'auth/network-request-failed':
      return new Error('Network error while connecting. Check your internet connection and retry.');
    case 'auth/unauthorized-domain':
      return new Error(
        `This domain (${typeof window !== 'undefined' ? window.location.hostname : 'preview'}) is not yet authorized in Firebase Authentication -> Settings -> Authorized domains.`
      );
    case 'auth/invalid-email':
      return new Error('Please enter a valid email address.');
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return new Error(
        'Incorrect email or password, or this account uses Google Sign-In. Click "Sign In with Google" above or reset your password below.'
      );
    case 'auth/email-already-in-use':
      return new Error(
        'An account with this email already exists. Try signing in with Google or reset your password below.'
      );
    case 'auth/weak-password':
      return new Error('Please choose a stronger password (at least 6 characters).');
    case 'auth/too-many-requests':
      return new Error('Too many attempts right now. Please wait a minute and try again.');
    case 'auth/operation-not-allowed':
      return new Error(
        'Email & password sign-in is not enabled in Firebase Authentication. Please use "Sign In with Google" above.'
      );
    default:
      return new Error(err instanceof Error && err.message ? err.message : fallback);
  }
}

export function subscribeToFirebaseAuth(
  callback: (user: User | null) => void
): Unsubscribe {
  return onAuthStateChanged(auth, callback);
}

export async function signInWithGoogle(): Promise<User> {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    rememberLoginEmail(result.user.email);
    return result.user;
  } catch (err) {
    throw mapFirebaseAuthError(err, 'Could not complete Google sign-in right now.');
  }
}

export async function signInWithEmailPassword(
  email: string,
  password: string
): Promise<{ user: User; needsVerification: boolean }> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    throw new Error('Please enter the email address you used for your account.');
  }
  if (!password) {
    throw new Error('Please enter your password.');
  }
  try {
    const result = await signInWithEmailAndPassword(auth, cleanEmail, password);
    rememberLoginEmail(result.user.email ?? cleanEmail);
    return {
      user: result.user,
      needsVerification: !result.user.emailVerified,
    };
  } catch (err) {
    throw mapFirebaseAuthError(err, 'Could not sign in with email and password.');
  }
}

export async function sendPasswordRecoveryEmail(email: string): Promise<void> {
  const cleanEmail = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    throw new Error('Please enter a valid email address to receive your password reset link.');
  }
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
    rememberLoginEmail(cleanEmail);
  } catch (err) {
    throw mapFirebaseAuthError(err, 'Could not send a password reset email right now.');
  }
}

export async function resendCurrentVerificationEmail(): Promise<void> {
  if (!auth.currentUser) {
    throw new Error('Please sign in with your email and password first.');
  }
  try {
    await sendEmailVerification(auth.currentUser);
  } catch (err) {
    throw mapFirebaseAuthError(err, 'Could not send verification email right now.');
  }
}

export async function reloadCurrentAuthUser(): Promise<User | null> {
  if (!auth.currentUser) return null;
  await auth.currentUser.reload();
  if (auth.currentUser.emailVerified) {
    await auth.currentUser.getIdToken(true);
  }
  return auth.currentUser;
}

export async function signOutFirebase(): Promise<void> {
  await signOut(auth);
}

const VALID_LAND_IDS = new Set<string>([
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
]);

function sanitizeId(raw: string, fallback: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128);
  return cleaned.length >= 1 ? cleaned : fallback;
}

function sanitizeLandIds(raw: unknown): LandId[] {
  const list = Array.isArray(raw) ? raw : [];
  const valid = list.filter(
    (id): id is LandId => typeof id === 'string' && VALID_LAND_IDS.has(id)
  );
  return Array.from(new Set<LandId>(['number', ...valid])).slice(0, 10);
}

function sanitizePrimaryGrade(raw: unknown): PrimaryGrade {
  if (raw === 1 || raw === 2 || raw === 3) return raw;
  return 3;
}

function sanitizeBricks(raw: unknown): BrickItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item): BrickItem | null => {
      if (item && typeof item === 'object' && 'colorClass' in item) {
        const obj = item as { colorClass?: unknown; isGoldenExam?: unknown };
        if (typeof obj.colorClass === 'string') {
          return {
            colorClass: obj.colorClass.slice(0, 64),
            isGoldenExam: Boolean(obj.isGoldenExam),
          };
        }
      }
      return null;
    })
    .filter((b): b is BrickItem => b !== null)
    .slice(0, 180);
}

function sanitizeNumberRecord(raw: unknown, maxKeys: number): Record<string, number> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, number> = {};
  for (const [k, v] of Object.entries(raw).slice(0, maxKeys)) {
    if (typeof v === 'number' && Number.isFinite(v)) {
      result[k] = v;
    }
  }
  return result;
}

function sanitizeBoolRecord(raw: unknown, maxKeys: number): Record<string, boolean> {
  if (!raw || typeof raw !== 'object') return {};
  const result: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw).slice(0, maxKeys)) {
    if (typeof v === 'boolean') {
      result[k] = v;
    }
  }
  return result;
}

function isValidStatsKey(key: string): boolean {
  const base = key.replace(/^p[12]-/, '');
  return VALID_LAND_IDS.has(base);
}

function sanitizeLandStats(
  raw: unknown
): ChildLearnerProgress['landStats'] {
  if (!raw || typeof raw !== 'object') return {};
  const result: ChildLearnerProgress['landStats'] = {};
  for (const [k, v] of Object.entries(raw).slice(0, 35)) {
    if (isValidStatsKey(k) && v && typeof v === 'object') {
      const stat = v as Record<string, unknown>;
      result[k] = {
        questionsAnswered:
          typeof stat.questionsAnswered === 'number' ? stat.questionsAnswered : 0,
        firstTryCorrect:
          typeof stat.firstTryCorrect === 'number' ? stat.firstTryCorrect : 0,
        wrongAttempts:
          typeof stat.wrongAttempts === 'number' ? stat.wrongAttempts : 0,
        sessionsCompleted:
          typeof stat.sessionsCompleted === 'number' ? stat.sessionsCompleted : 0,
        ...(typeof stat.lastPracticedAt === 'string'
          ? { lastPracticedAt: stat.lastPracticedAt.slice(0, 64) }
          : {}),
      };
    }
  }
  return result;
}

const DEVICE_ID_STORAGE_KEY = 'neema-device-id-v1';
const ACTIVE_SESSION_STORAGE_KEY = 'neema-active-session-v1';

export class DeviceSessionConflictError extends Error {
  readonly activeDeviceLabel: string;

  constructor(activeDeviceLabel: string) {
    const label = activeDeviceLabel.trim() || 'another device';
    super(
      `This Google account is already signed in on ${label}. You can only be signed in on one device at a time.`
    );
    this.name = 'DeviceSessionConflictError';
    this.activeDeviceLabel = label;
  }
}

function sanitizeShortToken(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
}

function generateUniqueToken(prefix: string): string {
  const raw =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? `${prefix}-${crypto.randomUUID()}`
      : `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return sanitizeShortToken(raw);
}

export function getOrCreateDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_STORAGE_KEY);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
      return existing;
    }
    const created = generateUniqueToken('dev');
    localStorage.setItem(DEVICE_ID_STORAGE_KEY, created);
    return created;
  } catch {
    return generateUniqueToken('dev');
  }
}

export function getDeviceLabel(): string {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent || '';
  let browser = 'Browser';
  if (/Edg\//i.test(ua)) browser = 'Edge';
  else if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) browser = 'Chrome';
  else if (/Firefox\//i.test(ua)) browser = 'Firefox';
  else if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) browser = 'Safari';

  let os = 'Device';
  if (/iPhone/i.test(ua)) os = 'iPhone';
  else if (/iPad/i.test(ua)) os = 'iPad';
  else if (/Android/i.test(ua)) os = 'Android';
  else if (/Windows/i.test(ua)) os = 'Windows';
  else if (/Macintosh|Mac OS/i.test(ua)) os = 'Mac';
  else if (/Linux/i.test(ua)) os = 'Linux';

  return `${browser} on ${os}`.slice(0, 64);
}

export function getStoredActiveSession(userId: string): string | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { uid?: unknown; sessionId?: unknown };
    if (
      parsed &&
      parsed.uid === userId &&
      typeof parsed.sessionId === 'string' &&
      /^[a-zA-Z0-9_-]{8,64}$/.test(parsed.sessionId)
    ) {
      return parsed.sessionId;
    }
    return null;
  } catch {
    return null;
  }
}

export function setStoredActiveSession(userId: string, sessionId: string): void {
  try {
    localStorage.setItem(
      ACTIVE_SESSION_STORAGE_KEY,
      JSON.stringify({ uid: userId, sessionId: sanitizeShortToken(sessionId) })
    );
  } catch {
    // Ignore storage errors
  }
}

export function clearStoredActiveSession(): void {
  try {
    localStorage.removeItem(ACTIVE_SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export async function claimSingleDeviceSession(
  user: User,
  activeChildId: string,
  entitlements: FamilyEntitlements,
  options?: { forceTakeover?: boolean }
): Promise<string> {
  const safeUid = sanitizeId(user.uid, user.uid);
  const userPath = `users/${safeUid}`;
  const userRef = doc(db, 'users', safeUid);
  const deviceId = getOrCreateDeviceId();
  const deviceLabel = getDeviceLabel();
  const newSessionId = generateUniqueToken('ses');

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      if (!snap.exists()) {
        tx.set(userRef, {
          uid: safeUid,
          email: (user.email ?? '').trim().slice(0, 160),
          displayName: (user.displayName ?? '').trim().slice(0, 80),
          photoURL: (user.photoURL ?? '').trim().slice(0, 500),
          activeChildId: sanitizeId(activeChildId, 'default-neema'),
          unlockedLandIds: sanitizeLandIds(entitlements.unlockedLandIds),
          hasFullQuestPass: Boolean(entitlements.hasFullQuestPass),
          fullQuestExpiresAt: (entitlements.fullQuestExpiresAt ?? '').slice(0, 64),
          activeDeviceId: deviceId,
          activeSessionId: newSessionId,
          activeDeviceLabel: deviceLabel,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        return;
      }

      const data = snap.data() as Record<string, unknown>;
      const existingDeviceId =
        typeof data.activeDeviceId === 'string' ? data.activeDeviceId : '';
      const existingDeviceLabel =
        typeof data.activeDeviceLabel === 'string' && data.activeDeviceLabel.trim()
          ? data.activeDeviceLabel.trim()
          : 'another device';

      if (
        existingDeviceId !== '' &&
        existingDeviceId !== deviceId &&
        !options?.forceTakeover
      ) {
        throw new DeviceSessionConflictError(existingDeviceLabel);
      }

      const resolvedLabel =
        existingDeviceId === deviceId &&
        typeof data.activeDeviceLabel === 'string' &&
        data.activeDeviceLabel.trim()
          ? data.activeDeviceLabel.trim().slice(0, 64)
          : deviceLabel;

      tx.update(userRef, {
        activeDeviceId: deviceId,
        activeSessionId: newSessionId,
        activeDeviceLabel: resolvedLabel,
        updatedAt: serverTimestamp(),
      });
    });

    setStoredActiveSession(safeUid, newSessionId);
    return newSessionId;
  } catch (error) {
    if (error instanceof DeviceSessionConflictError) {
      throw error;
    }
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function verifyOrClaimExistingSession(
  user: User,
  activeChildId: string,
  entitlements: FamilyEntitlements
): Promise<{ ok: true; offline?: boolean } | { ok: false; activeDeviceLabel: string }> {
  const safeUid = sanitizeId(user.uid, user.uid);
  const localDeviceId = getOrCreateDeviceId();
  const localSessionId = getStoredActiveSession(safeUid);

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    if (localSessionId) {
      return { ok: true, offline: true };
    }
    return { ok: false, activeDeviceLabel: 'another device' };
  }

  const userPath = `users/${safeUid}`;
  const userRef = doc(db, 'users', safeUid);

  try {
    const snap = await getDocFromServer(userRef);
    if (!snap.exists()) {
      await claimSingleDeviceSession(user, activeChildId, entitlements);
      return { ok: true };
    }

    const data = snap.data() as Record<string, unknown>;
    const existingDeviceId =
      typeof data.activeDeviceId === 'string' ? data.activeDeviceId : '';
    const existingSessionId =
      typeof data.activeSessionId === 'string' ? data.activeSessionId : '';
    const existingDeviceLabel =
      typeof data.activeDeviceLabel === 'string' && data.activeDeviceLabel.trim()
        ? data.activeDeviceLabel.trim()
        : 'another device';

    if (existingDeviceId !== '' && existingDeviceId !== localDeviceId) {
      return { ok: false, activeDeviceLabel: existingDeviceLabel };
    }

    if (
      existingDeviceId === localDeviceId &&
      existingSessionId !== '' &&
      localSessionId !== null &&
      existingSessionId !== localSessionId
    ) {
      return { ok: false, activeDeviceLabel: existingDeviceLabel };
    }

    if (existingDeviceId === '' || existingSessionId === '') {
      await claimSingleDeviceSession(user, activeChildId, entitlements);
      return { ok: true };
    }

    setStoredActiveSession(safeUid, existingSessionId);
    return { ok: true };
  } catch (error) {
    if (error instanceof DeviceSessionConflictError) {
      return { ok: false, activeDeviceLabel: error.activeDeviceLabel };
    }
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('offline') || msg.includes('unavailable')) {
      if (localSessionId) {
        return { ok: true, offline: true };
      }
      return { ok: false, activeDeviceLabel: 'another device' };
    }
    handleFirestoreError(error, OperationType.GET, userPath);
  }
}

export async function releaseSingleDeviceSession(userId: string): Promise<void> {
  const safeUid = sanitizeId(userId, userId);
  const localDeviceId = getOrCreateDeviceId();
  clearStoredActiveSession();

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return;
  }

  const userPath = `users/${safeUid}`;
  const userRef = doc(db, 'users', safeUid);

  try {
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      if (!snap.exists()) return;
      const data = snap.data() as Record<string, unknown>;
      const existingDeviceId =
        typeof data.activeDeviceId === 'string' ? data.activeDeviceId : '';
      if (existingDeviceId && existingDeviceId !== localDeviceId) {
        return;
      }
      tx.update(userRef, {
        activeDeviceId: '',
        activeSessionId: '',
        activeDeviceLabel: '',
        updatedAt: serverTimestamp(),
      });
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message.toLowerCase() : '';
    if (msg.includes('offline') || msg.includes('unavailable')) {
      return;
    }
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export function subscribeToUserSession(
  userId: string,
  onSessionInvalidated: (otherDeviceLabel: string) => void
): FirestoreUnsubscribe {
  const safeUid = sanitizeId(userId, userId);
  const userPath = `users/${safeUid}`;
  const userRef = doc(db, 'users', safeUid);
  const localDeviceId = getOrCreateDeviceId();

  return onSnapshot(
    userRef,
    (snap) => {
      if (!snap.exists()) return;
      if (snap.metadata.fromCache && typeof navigator !== 'undefined' && !navigator.onLine) {
        return;
      }
      const data = snap.data() as Record<string, unknown>;
      const remoteDeviceId =
        typeof data.activeDeviceId === 'string' ? data.activeDeviceId : '';
      const remoteSessionId =
        typeof data.activeSessionId === 'string' ? data.activeSessionId : '';
      const remoteLabel =
        typeof data.activeDeviceLabel === 'string' && data.activeDeviceLabel.trim()
          ? data.activeDeviceLabel.trim()
          : 'another device';
      const localSessionId = getStoredActiveSession(safeUid);

      if (remoteDeviceId !== '' && remoteDeviceId !== localDeviceId) {
        onSessionInvalidated(remoteLabel);
        return;
      }

      if (
        remoteSessionId !== '' &&
        localSessionId !== null &&
        remoteSessionId !== localSessionId
      ) {
        onSessionInvalidated(remoteLabel);
      }
    },
    (error) => {
      if (!auth.currentUser) return;
      handleFirestoreError(error, OperationType.GET, userPath);
    }
  );
}

export async function ensureFirebaseUserAccount(
  user: User,
  activeChildId: string,
  entitlements: FamilyEntitlements
): Promise<void> {
  const safeUid = sanitizeId(user.uid, user.uid);
  const userPath = `users/${safeUid}`;
  const userRef = doc(db, 'users', safeUid);

  const basePayload = {
    email: (user.email ?? '').trim().slice(0, 160),
    displayName: (user.displayName ?? '').trim().slice(0, 80),
    photoURL: (user.photoURL ?? '').trim().slice(0, 500),
    activeChildId: sanitizeId(activeChildId, 'default-neema'),
    unlockedLandIds: sanitizeLandIds(entitlements.unlockedLandIds),
    hasFullQuestPass: Boolean(entitlements.hasFullQuestPass),
    fullQuestExpiresAt: (entitlements.fullQuestExpiresAt ?? '').slice(0, 64),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(userRef);
    if (!snap.exists()) {
      const sessionId =
        getStoredActiveSession(safeUid) ?? generateUniqueToken('ses');
      setStoredActiveSession(safeUid, sessionId);
      await setDoc(userRef, {
        uid: safeUid,
        ...basePayload,
        activeDeviceId: getOrCreateDeviceId(),
        activeSessionId: sessionId,
        activeDeviceLabel: getDeviceLabel(),
        createdAt: serverTimestamp(),
      });
    } else {
      const existingData = snap.data() as Record<string, unknown>;
      const missingSessionFields =
        typeof existingData.activeDeviceId !== 'string' ||
        typeof existingData.activeSessionId !== 'string' ||
        typeof existingData.activeDeviceLabel !== 'string';

      if (missingSessionFields) {
        const sessionId =
          getStoredActiveSession(safeUid) ?? generateUniqueToken('ses');
        setStoredActiveSession(safeUid, sessionId);
        await updateDoc(userRef, {
          ...basePayload,
          activeDeviceId: getOrCreateDeviceId(),
          activeSessionId: sessionId,
          activeDeviceLabel: getDeviceLabel(),
        });
      } else {
        await updateDoc(userRef, basePayload);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function saveFirebaseChild(
  userId: string,
  child: ChildProfile
): Promise<ChildProfile> {
  const safeUid = sanitizeId(userId, userId);
  const safeChildId = sanitizeId(child.id, 'default-neema');
  const childPath = `users/${safeUid}/children/${safeChildId}`;
  const childRef = doc(db, 'users', safeUid, 'children', safeChildId);

  const mutableFields = {
    name: child.name.trim().slice(0, 40) || 'Learner',
    ageGroup: (child.ageGroup === 'nursery' ? 'nursery' : 'primary') as 'nursery' | 'primary',
    primaryGrade: sanitizePrimaryGrade(child.primaryGrade),
    avatarColor: (child.avatarColor || 'bg-land-number').slice(0, 64),
    levelStars: sanitizeNumberRecord(child.progress.levelStars, 160),
    examPassed: sanitizeBoolRecord(child.progress.examPassed, 35),
    collectedBricks: sanitizeBricks(child.progress.collectedBricks),
    landStats: sanitizeLandStats(child.progress.landStats),
    nurseryStars: sanitizeNumberRecord(child.progress.nurseryStars, 10),
    updatedAt: serverTimestamp(),
  };

  try {
    const snap = await getDoc(childRef);
    if (!snap.exists()) {
      await setDoc(childRef, {
        id: safeChildId,
        ownerId: safeUid,
        ...mutableFields,
        createdAt: serverTimestamp(),
      });
    } else {
      await updateDoc(childRef, mutableFields);
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, childPath);
  }

  return {
    ...child,
    id: safeChildId,
    name: mutableFields.name,
    ageGroup: mutableFields.ageGroup,
    primaryGrade: mutableFields.primaryGrade,
    avatarColor: mutableFields.avatarColor,
    progress: {
      levelStars: mutableFields.levelStars,
      examPassed: mutableFields.examPassed,
      collectedBricks: mutableFields.collectedBricks,
      landStats: mutableFields.landStats,
      nurseryStars: mutableFields.nurseryStars,
    },
  };
}

export async function deleteFirebaseChild(
  userId: string,
  childId: string
): Promise<void> {
  const safeUid = sanitizeId(userId, userId);
  const safeChildId = sanitizeId(childId, childId);
  const childPath = `users/${safeUid}/children/${safeChildId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'children', safeChildId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, childPath);
  }
}

export async function saveFirebaseReceipts(
  userId: string,
  receipts: PaymentReceipt[]
): Promise<void> {
  const safeUid = sanitizeId(userId, userId);
  for (const receipt of receipts) {
    const safeRefId = sanitizeId(receipt.reference, '');
    if (safeRefId.length < 8 || safeRefId.length > 80) continue;
    const receiptPath = `users/${safeUid}/receipts/${safeRefId}`;
    const docRef = doc(db, 'users', safeUid, 'receipts', safeRefId);
    try {
      const existing = await getDoc(docRef);
      if (!existing.exists()) {
        await setDoc(docRef, {
          reference: safeRefId,
          ownerId: safeUid,
          passType: receipt.passType === 'full_quest' ? 'full_quest' : 'single_land',
          passName: receipt.passName.slice(0, 120) || 'Maths Pass',
          targetLandId: (receipt.targetLandId ?? '').slice(0, 32),
          amountNaira: Math.max(0, Math.round(receipt.amountNaira)),
          creditAppliedNaira: Math.max(0, Math.round(receipt.creditAppliedNaira)),
          currency: 'NGN',
          email: (receipt.email ?? '').slice(0, 160),
          channel: (receipt.channel || 'card').slice(0, 32),
          paidAt: (receipt.paidAt || new Date().toISOString()).slice(0, 64),
          expiresAt: (receipt.expiresAt ?? '').slice(0, 64),
          mode: receipt.mode === 'live' ? 'live' : 'test',
          createdAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, receiptPath);
    }
  }
}

export async function loadFirebaseFamilyData(userId: string): Promise<{
  activeChildId: string | null;
  children: ChildProfile[];
  entitlements: FamilyEntitlements | null;
}> {
  const safeUid = sanitizeId(userId, userId);
  const userPath = `users/${safeUid}`;
  const childrenPath = `users/${safeUid}/children`;
  const receiptsPath = `users/${safeUid}/receipts`;

  let activeChildId: string | null = null;
  let unlockedLandIds: LandId[] = ['number'];
  let hasFullQuestPass = false;
  let fullQuestExpiresAt: string | null = null;
  let hasUserDoc = false;

  try {
    const userSnap = await getDoc(doc(db, 'users', safeUid));
    if (userSnap.exists()) {
      hasUserDoc = true;
      const data = userSnap.data() as Record<string, unknown>;
      if (typeof data.activeChildId === 'string' && data.activeChildId) {
        activeChildId = data.activeChildId;
      }
      unlockedLandIds = sanitizeLandIds(data.unlockedLandIds);
      hasFullQuestPass = Boolean(data.hasFullQuestPass);
      fullQuestExpiresAt =
        typeof data.fullQuestExpiresAt === 'string' && data.fullQuestExpiresAt
          ? data.fullQuestExpiresAt
          : null;
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, userPath);
  }

  const children: ChildProfile[] = [];
  try {
    const childSnaps = await getDocs(
      query(collection(db, 'users', safeUid, 'children'), where('ownerId', '==', safeUid))
    );
    childSnaps.forEach((docSnap) => {
      const data = docSnap.data() as Record<string, unknown>;
      children.push({
        id: typeof data.id === 'string' ? data.id : docSnap.id,
        name:
          typeof data.name === 'string' && data.name.trim()
            ? data.name.trim().slice(0, 40)
            : 'Learner',
        ageGroup: data.ageGroup === 'nursery' ? 'nursery' : 'primary',
        primaryGrade: sanitizePrimaryGrade(data.primaryGrade),
        avatarColor:
          typeof data.avatarColor === 'string' ? data.avatarColor : 'bg-land-number',
        progress: {
          levelStars: sanitizeNumberRecord(data.levelStars, 160),
          examPassed: sanitizeBoolRecord(data.examPassed, 35),
          collectedBricks: sanitizeBricks(data.collectedBricks),
          landStats: sanitizeLandStats(data.landStats),
          nurseryStars: sanitizeNumberRecord(data.nurseryStars, 10),
        },
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, childrenPath);
  }

  const receipts: PaymentReceipt[] = [];
  try {
    const receiptSnaps = await getDocs(
      query(collection(db, 'users', safeUid, 'receipts'), where('ownerId', '==', safeUid))
    );
    receiptSnaps.forEach((docSnap) => {
      const r = docSnap.data() as Record<string, unknown>;
      const targetLand =
        typeof r.targetLandId === 'string' &&
        r.targetLandId &&
        VALID_LAND_IDS.has(r.targetLandId) &&
        r.targetLandId !== 'number'
          ? (r.targetLandId as PaidLandId)
          : undefined;

      receipts.push({
        reference: typeof r.reference === 'string' ? r.reference : docSnap.id,
        passType: r.passType === 'full_quest' ? 'full_quest' : 'single_land',
        passName: typeof r.passName === 'string' ? r.passName : 'Maths Pass',
        ...(targetLand ? { targetLandId: targetLand } : {}),
        amountNaira: typeof r.amountNaira === 'number' ? r.amountNaira : 0,
        creditAppliedNaira:
          typeof r.creditAppliedNaira === 'number' ? r.creditAppliedNaira : 0,
        currency: 'NGN',
        email: typeof r.email === 'string' ? r.email : '',
        channel: typeof r.channel === 'string' ? r.channel : 'card',
        paidAt: typeof r.paidAt === 'string' ? r.paidAt : new Date().toISOString(),
        ...(typeof r.expiresAt === 'string' && r.expiresAt
          ? { expiresAt: r.expiresAt }
          : {}),
        mode: r.mode === 'live' ? 'live' : 'test',
      });
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, receiptsPath);
  }

  const entitlements: FamilyEntitlements | null =
    hasUserDoc || receipts.length > 0
      ? {
          unlockedLandIds,
          hasFullQuestPass,
          fullQuestExpiresAt,
          paymentReceipts: receipts,
        }
      : null;

  return { activeChildId, children, entitlements };
}

export const ROOT_ADMIN_EMAIL = 'daverins@gmail.com';

export interface AdminFamilyRecord {
  uid: string;
  email: string;
  displayName: string;
  activeChildId: string;
  unlockedLandIds: LandId[];
  hasFullQuestPass: boolean;
  activeDeviceId: string;
  activeDeviceLabel: string;
  updatedAtIso: string | null;
  totalStars: number;
  totalBricks: number;
  children: ChildProfile[];
  receipts: PaymentReceipt[];
}

function toIsoTimestamp(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === 'string') return value;
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate?: unknown }).toDate === 'function'
  ) {
    try {
      return (value as { toDate: () => Date }).toDate().toISOString();
    } catch {
      return null;
    }
  }
  return null;
}

export async function isFirebaseUserAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  const email = (user.email ?? '').trim().toLowerCase();
  if (email === ROOT_ADMIN_EMAIL) return true;
  try {
    const safeUid = sanitizeId(user.uid, user.uid);
    const snap = await getDocFromServer(doc(db, 'admins', safeUid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function adminListFamilies(): Promise<AdminFamilyRecord[]> {
  let userSnaps;
  try {
    userSnaps = await getDocs(collection(db, 'users'));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'users');
  }

  const records = await Promise.all(
    userSnaps.docs.map(async (userDoc): Promise<AdminFamilyRecord> => {
      const uid = userDoc.id;
      const data = userDoc.data() as Record<string, unknown>;

      const children: ChildProfile[] = [];
      try {
        const childSnaps = await getDocs(collection(db, 'users', uid, 'children'));
        childSnaps.forEach((docSnap) => {
          const c = docSnap.data() as Record<string, unknown>;
          children.push({
            id: typeof c.id === 'string' ? c.id : docSnap.id,
            name:
              typeof c.name === 'string' && c.name.trim()
                ? c.name.trim().slice(0, 40)
                : 'Learner',
            ageGroup: c.ageGroup === 'nursery' ? 'nursery' : 'primary',
            primaryGrade: sanitizePrimaryGrade(c.primaryGrade),
            avatarColor:
              typeof c.avatarColor === 'string' ? c.avatarColor : 'bg-land-number',
            progress: {
              levelStars: sanitizeNumberRecord(c.levelStars, 160),
              examPassed: sanitizeBoolRecord(c.examPassed, 35),
              collectedBricks: sanitizeBricks(c.collectedBricks),
              landStats: sanitizeLandStats(c.landStats),
              nurseryStars: sanitizeNumberRecord(c.nurseryStars, 10),
            },
          });
        });
      } catch {
        // Non-blocking fallback if child subcollection fails individually
      }

      const receipts: PaymentReceipt[] = [];
      try {
        const receiptSnaps = await getDocs(collection(db, 'users', uid, 'receipts'));
        receiptSnaps.forEach((docSnap) => {
          const r = docSnap.data() as Record<string, unknown>;
          const targetLand =
            typeof r.targetLandId === 'string' &&
            r.targetLandId &&
            VALID_LAND_IDS.has(r.targetLandId) &&
            r.targetLandId !== 'number'
              ? (r.targetLandId as PaidLandId)
              : undefined;

          receipts.push({
            reference: typeof r.reference === 'string' ? r.reference : docSnap.id,
            passType: r.passType === 'full_quest' ? 'full_quest' : 'single_land',
            passName: typeof r.passName === 'string' ? r.passName : 'Maths Pass',
            ...(targetLand ? { targetLandId: targetLand } : {}),
            amountNaira: typeof r.amountNaira === 'number' ? r.amountNaira : 0,
            creditAppliedNaira:
              typeof r.creditAppliedNaira === 'number' ? r.creditAppliedNaira : 0,
            currency: 'NGN',
            email: typeof r.email === 'string' ? r.email : '',
            channel: typeof r.channel === 'string' ? r.channel : 'card',
            paidAt: typeof r.paidAt === 'string' ? r.paidAt : new Date().toISOString(),
            ...(typeof r.expiresAt === 'string' && r.expiresAt
              ? { expiresAt: r.expiresAt }
              : {}),
            mode: r.mode === 'live' ? 'live' : 'test',
          });
        });
      } catch {
        // Non-blocking fallback
      }

      let totalStars = 0;
      let totalBricks = 0;
      for (const child of children) {
        totalStars += Object.values(child.progress.levelStars).reduce((a, b) => a + b, 0);
        totalStars += Object.values(child.progress.nurseryStars).reduce((a, b) => a + b, 0);
        totalBricks += child.progress.collectedBricks.length;
      }

      return {
        uid,
        email: typeof data.email === 'string' ? data.email : '',
        displayName: typeof data.displayName === 'string' ? data.displayName : '',
        activeChildId: typeof data.activeChildId === 'string' ? data.activeChildId : '',
        unlockedLandIds: sanitizeLandIds(data.unlockedLandIds),
        hasFullQuestPass: Boolean(data.hasFullQuestPass),
        activeDeviceId: typeof data.activeDeviceId === 'string' ? data.activeDeviceId : '',
        activeDeviceLabel:
          typeof data.activeDeviceLabel === 'string' ? data.activeDeviceLabel : '',
        updatedAtIso: toIsoTimestamp(data.updatedAt),
        totalStars,
        totalBricks,
        children,
        receipts: receipts.sort((a, b) => b.paidAt.localeCompare(a.paidAt)),
      };
    })
  );

  return records.sort((a, b) => {
    const tA = a.updatedAtIso ? Date.parse(a.updatedAtIso) : 0;
    const tB = b.updatedAtIso ? Date.parse(b.updatedAtIso) : 0;
    return tB - tA;
  });
}

export async function adminUpdateFamilyPasses(
  targetUid: string,
  unlockedLandIds: LandId[],
  hasFullQuestPass: boolean
): Promise<void> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const userPath = `users/${safeUid}`;
  try {
    await updateDoc(doc(db, 'users', safeUid), {
      unlockedLandIds: sanitizeLandIds(unlockedLandIds),
      hasFullQuestPass: Boolean(hasFullQuestPass),
      fullQuestExpiresAt: '',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function adminReleaseDeviceLock(targetUid: string): Promise<void> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const userPath = `users/${safeUid}`;
  try {
    await updateDoc(doc(db, 'users', safeUid), {
      activeDeviceId: '',
      activeSessionId: '',
      activeDeviceLabel: '',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function adminAssignDevice(
  targetUid: string,
  deviceId: string,
  deviceLabel: string
): Promise<{ activeDeviceId: string; activeDeviceLabel: string }> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const cleanDeviceId = sanitizeShortToken(deviceId.trim());
  if (!cleanDeviceId || cleanDeviceId.length < 3) {
    throw new Error(
      'Please enter a valid Device ID (at least 3 letters, numbers, or hyphens) or click Generate ID.'
    );
  }
  const cleanDeviceLabel =
    deviceLabel.trim().slice(0, 64) || `Registered Device (${cleanDeviceId.slice(0, 12)})`;
  const isCurrentAdminSelfDevice =
    auth.currentUser?.uid === safeUid && cleanDeviceId === getOrCreateDeviceId();
  const nextSessionId = isCurrentAdminSelfDevice
    ? getStoredActiveSession(safeUid) ?? generateUniqueToken('ses')
    : '';

  if (isCurrentAdminSelfDevice && nextSessionId) {
    setStoredActiveSession(safeUid, nextSessionId);
  }

  const userPath = `users/${safeUid}`;
  try {
    await updateDoc(doc(db, 'users', safeUid), {
      activeDeviceId: cleanDeviceId,
      activeSessionId: nextSessionId,
      activeDeviceLabel: cleanDeviceLabel,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }

  return {
    activeDeviceId: cleanDeviceId,
    activeDeviceLabel: cleanDeviceLabel,
  };
}

export interface AdminCreateFamilyUserInput {
  email: string;
  displayName: string;
  password: string;
  childName: string;
  ageGroup: AgeGroup;
  primaryGrade: PrimaryGrade;
  unlockedLandIds: LandId[];
  hasFullQuestPass: boolean;
  sendVerification?: boolean;
  initialDeviceId?: string;
  initialDeviceLabel?: string;
}

export async function adminCreateFamilyUser(
  input: AdminCreateFamilyUserInput
): Promise<AdminFamilyRecord> {
  if (!auth.currentUser || !auth.currentUser.emailVerified) {
    throw new Error('Please sign in as a verified administrator first.');
  }

  const cleanEmail = input.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail) || cleanEmail.length > 160) {
    throw new Error('Please enter a valid parent or guardian email address.');
  }

  const cleanDisplayName = input.displayName.trim().slice(0, 80);
  if (!cleanDisplayName) {
    throw new Error('Please enter a parent or guardian name.');
  }

  if (!input.password || input.password.length < 6) {
    throw new Error('Temporary password must be at least 6 characters long.');
  }

  const rawChildName = input.childName.trim().slice(0, 40);
  const cleanChildName =
    rawChildName && !['neema', 'friend', 'learner'].includes(rawChildName.toLowerCase())
      ? rawChildName
      : cleanDisplayName.slice(0, 40) || 'Friend';
  const safeAgeGroup: AgeGroup = input.ageGroup === 'nursery' ? 'nursery' : 'primary';
  const safeGrade = sanitizePrimaryGrade(input.primaryGrade);
  const safeLandIds = sanitizeLandIds(input.unlockedLandIds);
  const hasFullQuestPass = Boolean(input.hasFullQuestPass);

  const secondaryAppName = `admin-user-provisioner-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  const secondaryApp = initializeApp(firebaseConfig, secondaryAppName);
  const secondaryAuth = getAuth(secondaryApp);

  let newUid = '';
  try {
    const credential = await createUserWithEmailAndPassword(
      secondaryAuth,
      cleanEmail,
      input.password
    );
    await updateProfile(credential.user, { displayName: cleanDisplayName }).catch(() => {});
    if (input.sendVerification !== false) {
      await sendEmailVerification(credential.user).catch(() => {});
    }
    newUid = sanitizeId(credential.user.uid, credential.user.uid);
    await signOut(secondaryAuth).catch(() => {});
  } catch (err) {
    throw mapFirebaseAuthError(err, 'Could not create the new user account in Firebase Auth.');
  } finally {
    await deleteApp(secondaryApp).catch(() => {});
  }

  const initialDeviceId = input.initialDeviceId
    ? sanitizeShortToken(input.initialDeviceId.trim())
    : '';
  const initialDeviceLabel = initialDeviceId
    ? (input.initialDeviceLabel ?? '').trim().slice(0, 64) ||
      `Registered Device (${initialDeviceId.slice(0, 12)})`
    : '';

  const childId = generateUniqueToken('child');
  const userPath = `users/${newUid}`;
  const childPath = `users/${newUid}/children/${childId}`;

  try {
    await setDoc(doc(db, 'users', newUid), {
      uid: newUid,
      email: cleanEmail,
      displayName: cleanDisplayName,
      photoURL: '',
      activeChildId: childId,
      unlockedLandIds: safeLandIds,
      hasFullQuestPass,
      fullQuestExpiresAt: '',
      activeDeviceId: initialDeviceId,
      activeSessionId: '',
      activeDeviceLabel: initialDeviceLabel,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, userPath);
  }

  try {
    await setDoc(doc(db, 'users', newUid, 'children', childId), {
      id: childId,
      ownerId: newUid,
      name: cleanChildName,
      ageGroup: safeAgeGroup,
      primaryGrade: safeGrade,
      avatarColor: 'bg-land-number',
      levelStars: {},
      examPassed: {},
      collectedBricks: [],
      landStats: {},
      nurseryStars: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, childPath);
  }

  const initialChild: ChildProfile = {
    id: childId,
    name: cleanChildName,
    ageGroup: safeAgeGroup,
    primaryGrade: safeGrade,
    avatarColor: 'bg-land-number',
    progress: {
      levelStars: {},
      examPassed: {},
      collectedBricks: [],
      landStats: {},
      nurseryStars: {},
    },
  };

  return {
    uid: newUid,
    email: cleanEmail,
    displayName: cleanDisplayName,
    activeChildId: childId,
    unlockedLandIds: safeLandIds,
    hasFullQuestPass,
    activeDeviceId: initialDeviceId,
    activeDeviceLabel: initialDeviceLabel,
    updatedAtIso: new Date().toISOString(),
    totalStars: 0,
    totalBricks: 0,
    children: [initialChild],
    receipts: [],
  };
}

export interface AdminLearnerProfileUpdateInput {
  name: string;
  ageGroup: AgeGroup;
  primaryGrade: PrimaryGrade;
  avatarColor: string;
  setAsActive?: boolean;
  resetProgress?: boolean;
}

export async function adminUpdateLearnerProfile(
  targetUid: string,
  childId: string,
  input: AdminLearnerProfileUpdateInput
): Promise<{
  name: string;
  ageGroup: AgeGroup;
  primaryGrade: PrimaryGrade;
  avatarColor: string;
  setAsActive: boolean;
  resetProgress: boolean;
}> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const safeChildId = sanitizeId(childId, childId);
  const cleanName = input.name.trim().slice(0, 40);
  if (!cleanName) {
    throw new Error('Learner name cannot be empty.');
  }
  const safeAgeGroup: AgeGroup = input.ageGroup === 'nursery' ? 'nursery' : 'primary';
  const safeGrade = sanitizePrimaryGrade(input.primaryGrade);
  const safeColor = input.avatarColor.trim().slice(0, 64) || 'bg-land-number';
  const shouldReset = Boolean(input.resetProgress);
  const setAsActive = Boolean(input.setAsActive);

  const childPath = `users/${safeUid}/children/${safeChildId}`;
  try {
    if (shouldReset) {
      await updateDoc(doc(db, 'users', safeUid, 'children', safeChildId), {
        name: cleanName,
        ageGroup: safeAgeGroup,
        primaryGrade: safeGrade,
        avatarColor: safeColor,
        levelStars: {},
        examPassed: {},
        collectedBricks: [],
        landStats: {},
        nurseryStars: {},
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'users', safeUid, 'children', safeChildId), {
        name: cleanName,
        ageGroup: safeAgeGroup,
        primaryGrade: safeGrade,
        avatarColor: safeColor,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, childPath);
  }

  if (setAsActive) {
    const userPath = `users/${safeUid}`;
    try {
      await updateDoc(doc(db, 'users', safeUid), {
        activeChildId: safeChildId,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }

  return {
    name: cleanName,
    ageGroup: safeAgeGroup,
    primaryGrade: safeGrade,
    avatarColor: safeColor,
    setAsActive,
    resetProgress: shouldReset,
  };
}

export async function adminAddLearnerProfile(
  targetUid: string,
  input: {
    name: string;
    ageGroup: AgeGroup;
    primaryGrade: PrimaryGrade;
    avatarColor: string;
    setAsActive?: boolean;
  }
): Promise<ChildProfile> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const cleanName = input.name.trim().slice(0, 40);
  if (!cleanName) {
    throw new Error('Learner name cannot be empty.');
  }
  const safeAgeGroup: AgeGroup = input.ageGroup === 'nursery' ? 'nursery' : 'primary';
  const safeGrade = sanitizePrimaryGrade(input.primaryGrade);
  const safeColor = input.avatarColor.trim().slice(0, 64) || 'bg-land-number';
  const childId = generateUniqueToken('child');
  const childPath = `users/${safeUid}/children/${childId}`;

  try {
    await setDoc(doc(db, 'users', safeUid, 'children', childId), {
      id: childId,
      ownerId: safeUid,
      name: cleanName,
      ageGroup: safeAgeGroup,
      primaryGrade: safeGrade,
      avatarColor: safeColor,
      levelStars: {},
      examPassed: {},
      collectedBricks: [],
      landStats: {},
      nurseryStars: {},
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, childPath);
  }

  if (input.setAsActive) {
    const userPath = `users/${safeUid}`;
    try {
      await updateDoc(doc(db, 'users', safeUid), {
        activeChildId: childId,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }

  return {
    id: childId,
    name: cleanName,
    ageGroup: safeAgeGroup,
    primaryGrade: safeGrade,
    avatarColor: safeColor,
    progress: {
      levelStars: {},
      examPassed: {},
      collectedBricks: [],
      landStats: {},
      nurseryStars: {},
    },
  };
}

export async function adminDeleteLearnerProfile(
  targetUid: string,
  childId: string,
  nextActiveChildId?: string
): Promise<void> {
  const safeUid = sanitizeId(targetUid, targetUid);
  const safeChildId = sanitizeId(childId, childId);
  const childPath = `users/${safeUid}/children/${safeChildId}`;
  try {
    await deleteDoc(doc(db, 'users', safeUid, 'children', safeChildId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, childPath);
  }

  if (nextActiveChildId) {
    const safeNextId = sanitizeId(nextActiveChildId, nextActiveChildId);
    const userPath = `users/${safeUid}`;
    try {
      await updateDoc(doc(db, 'users', safeUid), {
        activeChildId: safeNextId,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, userPath);
    }
  }
}

