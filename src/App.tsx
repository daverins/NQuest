/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { AdminDashboardScreen } from './components/AdminDashboardScreen';
import { FamilyAccountModal } from './components/FamilyAccountModal';
import { HomeLandsMap } from './components/HomeLandsMap';
import { LandLevelsScreen } from './components/LandLevelsScreen';
import { LevelCompleteScreen } from './components/LevelCompleteScreen';
import { MimiFabAndSheet } from './components/MimiFabAndSheet';
import { NurseryPlayScreen } from './components/NurseryPlayScreen';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ParentReportScreen } from './components/ParentReportScreen';
import { QuestionPlayScreen } from './components/QuestionPlayScreen';
import { SubscriptionPlansScreen } from './components/SubscriptionPlansScreen';
import { TopBar } from './components/TopBar';
import {
  FRESH_PROGRESS,
  FULL_QUEST_PRICE_NAIRA,
  MATHS_LANDS,
  getTotalStars,
  isLandUnlocked,
} from './data/curriculum';
import { NURSERY_PLAYGROUNDS, getNurseryPlaygroundById } from './data/nurseryCurriculum';
import {
  PRIMARY_GRADE_META,
  TOTAL_ALL_GRADES_BRICKS,
  getCompletedLevelsCountForGrade,
  getExamKey,
  getHighestUnlockedLevelForGrade,
  getLandForPrimaryGrade,
  getLandsForPrimaryGrade,
  getLevelKey,
  getStatsKey,
} from './data/primaryGradesCurriculum';
import {
  clearStoredActiveSession,
  deleteFirebaseChild,
  ensureFirebaseUserAccount,
  isFirebaseUserAdmin,
  loadFirebaseFamilyData,
  releaseSingleDeviceSession,
  reloadCurrentAuthUser,
  resendCurrentVerificationEmail,
  saveFirebaseChild,
  saveFirebaseReceipts,
  sendPasswordRecoveryEmail,
  signInWithEmailPassword,
  signInWithGoogle,
  signOutFirebase,
  subscribeToFirebaseAuth,
  subscribeToUserSession,
  verifyOrClaimExistingSession,
} from './lib/firebase';
import type {
  AgeGroup,
  BrickItem,
  ChildLearnerProgress,
  ChildProfile,
  FamilyEntitlements,
  LandId,
  NurseryPlaygroundId,
  PaidLandId,
  PaymentReceipt,
  PrimaryGrade,
  QuestProgress,
  ScreenRoute,
  SessionAccuracyReport,
} from './types/quest';
import { playLevelCompleteSound } from './utils/sound';

const LEGACY_PROGRESS_STORAGE_KEY = 'neema-quest-progress-v1';
const V2_FAMILY_STORAGE_KEY = 'neema-family-state-v2';
const V3_FAMILY_STORAGE_KEY = 'neema-family-state-v3';
const FAMILY_STORAGE_KEY = 'neema-family-state-v4';
const THEME_STORAGE_KEY = 'neema-theme';
const SOUND_STORAGE_KEY = 'neema-sound';

const VALID_LAND_IDS = new Set<string>(MATHS_LANDS.map((l) => l.id));
const VALID_NURSERY_IDS = new Set<string>(NURSERY_PLAYGROUNDS.map((p) => p.id));

function isValidLandId(id: string): id is LandId {
  return VALID_LAND_IDS.has(id);
}

function isValidNurseryId(id: string): id is NurseryPlaygroundId {
  return VALID_NURSERY_IDS.has(id);
}

function makeLocalId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `child-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

function sanitizePrimaryGrade(raw: unknown): PrimaryGrade {
  return raw === 1 || raw === 2 || raw === 3 ? raw : 3;
}

function normalizeBricks(raw: unknown): BrickItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item): BrickItem | null => {
      if (typeof item === 'string') return { colorClass: item };
      if (item && typeof item === 'object' && 'colorClass' in item) {
        const obj = item as { colorClass?: unknown; isGoldenExam?: unknown };
        if (typeof obj.colorClass === 'string') {
          return {
            colorClass: obj.colorClass,
            isGoldenExam: Boolean(obj.isGoldenExam),
          };
        }
      }
      return null;
    })
    .filter((b): b is BrickItem => b !== null)
    .slice(0, TOTAL_ALL_GRADES_BRICKS);
}

function normalizePaymentReceipts(raw: unknown): PaymentReceipt[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is PaymentReceipt => {
    if (!item || typeof item !== 'object') return false;
    const r = item as Partial<PaymentReceipt>;
    return (
      typeof r.reference === 'string' &&
      (r.passType === 'single_land' || r.passType === 'full_quest') &&
      typeof r.passName === 'string' &&
      typeof r.amountNaira === 'number' &&
      typeof r.email === 'string' &&
      typeof r.channel === 'string' &&
      typeof r.paidAt === 'string'
    );
  });
}

function createFreshLearnerProgress(): ChildLearnerProgress {
  return {
    levelStars: {},
    examPassed: {},
    collectedBricks: [],
    landStats: {},
    nurseryStars: {},
  };
}

interface StoredFamilyState {
  children: ChildProfile[];
  activeChildId: string;
  entitlements: FamilyEntitlements;
}

function hasCarriedOverDemoSeed(
  child: ChildProfile,
  entitlements: FamilyEntitlements
): boolean {
  if (entitlements.hasFullQuestPass) return false;
  const hasPlusReceipt = entitlements.paymentReceipts.some(
    (r) => r.passType === 'single_land' && r.targetLandId === 'plus'
  );
  if (hasPlusReceipt) return false;
  const stars = child.progress.levelStars;
  return (
    stars['number-1'] === 3 &&
    stars['number-2'] === 3 &&
    stars['number-3'] === 3 &&
    stars['number-4'] === 3 &&
    stars['number-5'] === 3 &&
    stars['plus-1'] === 3 &&
    stars['plus-2'] === 3 &&
    stars['plus-3'] === 3 &&
    Boolean(child.progress.examPassed['number'])
  );
}

function stripCarriedOverDemoSeed(state: StoredFamilyState): StoredFamilyState {
  const paidLandIds = state.entitlements.paymentReceipts
    .filter((r) => r.passType === 'single_land' && r.targetLandId)
    .map((r) => r.targetLandId as LandId);

  let strippedAny = false;
  const nextChildren = state.children.map((child) => {
    if (!hasCarriedOverDemoSeed(child, state.entitlements)) return child;
    strippedAny = true;
    return {
      ...child,
      progress: {
        ...createFreshLearnerProgress(),
        nurseryStars: child.progress.nurseryStars,
      },
    };
  });

  if (!strippedAny) return state;

  return {
    ...state,
    children: nextChildren,
    entitlements: {
      ...state.entitlements,
      unlockedLandIds: Array.from(new Set<LandId>(['number', ...paidLandIds])),
    },
  };
}

const DEFAULT_PLACEHOLDER_LEARNER_NAMES = new Set([
  'neema',
  'friend',
  'learner',
  'user',
  'david',
  'daverins',
]);

function isDefaultLearnerName(name: string | null | undefined): boolean {
  if (!name) return true;
  return DEFAULT_PLACEHOLDER_LEARNER_NAMES.has(name.trim().toLowerCase());
}

function parseStoredFamilyState(raw: string): StoredFamilyState | null {
  const parsed = JSON.parse(raw) as Partial<StoredFamilyState>;
  if (!parsed || !Array.isArray(parsed.children) || parsed.children.length === 0) {
    return null;
  }

  const children: ChildProfile[] = parsed.children.map((c) => {
    const rawTrimmed = typeof c.name === 'string' ? c.name.trim().slice(0, 40) : '';
    const cleanName = !rawTrimmed || isDefaultLearnerName(rawTrimmed) ? 'Friend' : rawTrimmed;
    return {
      id: typeof c.id === 'string' ? c.id : makeLocalId(),
      name: cleanName,
      ageGroup: c.ageGroup === 'nursery' ? 'nursery' : 'primary',
      primaryGrade: sanitizePrimaryGrade(c.primaryGrade),
      avatarColor: typeof c.avatarColor === 'string' ? c.avatarColor : 'bg-land-number',
      progress: {
        levelStars: c.progress?.levelStars ?? {},
        examPassed: c.progress?.examPassed ?? {},
        collectedBricks: normalizeBricks(c.progress?.collectedBricks ?? []),
        landStats: c.progress?.landStats ?? {},
        nurseryStars: c.progress?.nurseryStars ?? {},
      },
    };
  });

  const entRaw = parsed.entitlements;
  const validUnlocked = Array.isArray(entRaw?.unlockedLandIds)
    ? entRaw.unlockedLandIds.filter(
        (id): id is LandId => typeof id === 'string' && isValidLandId(id)
      )
    : ['number' as LandId];

  const entitlements: FamilyEntitlements = {
    unlockedLandIds: Array.from(new Set<LandId>(['number', ...validUnlocked])),
    hasFullQuestPass: Boolean(entRaw?.hasFullQuestPass),
    fullQuestExpiresAt:
      typeof entRaw?.fullQuestExpiresAt === 'string' ? entRaw.fullQuestExpiresAt : null,
    paymentReceipts: normalizePaymentReceipts(entRaw?.paymentReceipts),
  };

  const activeChildId = children.some((c) => c.id === parsed.activeChildId)
    ? (parsed.activeChildId as string)
    : children[0].id;

  return { children, activeChildId, entitlements };
}

function loadLegacyProgressAsFamily(): StoredFamilyState {
  const defaultChildId = 'default-neema';
  const fallback: StoredFamilyState = {
    children: [
      {
        id: defaultChildId,
        name: 'Friend',
        ageGroup: 'primary',
        primaryGrade: 3,
        avatarColor: 'bg-land-number',
        progress: createFreshLearnerProgress(),
      },
    ],
    activeChildId: defaultChildId,
    entitlements: {
      unlockedLandIds: [...FRESH_PROGRESS.unlockedLandIds],
      hasFullQuestPass: FRESH_PROGRESS.hasFullQuestPass,
      fullQuestExpiresAt: FRESH_PROGRESS.fullQuestExpiresAt ?? null,
      paymentReceipts: [],
    },
  };

  try {
    const raw = localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<QuestProgress> & { selectedPlan?: string };
    if (!parsed || typeof parsed !== 'object' || !parsed.levelStars) return fallback;

    let unlockedLandIds: LandId[];
    if (Array.isArray(parsed.unlockedLandIds)) {
      const validIds = parsed.unlockedLandIds.filter(
        (id): id is LandId => typeof id === 'string' && isValidLandId(id)
      );
      unlockedLandIds = Array.from(new Set<LandId>(['number', ...validIds]));
    } else {
      unlockedLandIds = ['number'];
    }

    const paymentReceipts = normalizePaymentReceipts(parsed.paymentReceipts);
    const latestFull = [...paymentReceipts].reverse().find((r) => r.passType === 'full_quest');

    return {
      children: [
        {
          id: defaultChildId,
          name: 'Neema',
          ageGroup: 'primary',
          primaryGrade: 3,
          avatarColor: 'bg-land-number',
          progress: {
            levelStars: parsed.levelStars,
            examPassed: parsed.examPassed ?? {},
            collectedBricks: normalizeBricks(parsed.collectedBricks),
            landStats: parsed.landStats ?? {},
            nurseryStars: parsed.nurseryStars ?? {},
          },
        },
      ],
      activeChildId: defaultChildId,
      entitlements: {
        unlockedLandIds,
        hasFullQuestPass: Boolean(parsed.hasFullQuestPass) || Boolean(latestFull),
        fullQuestExpiresAt: null,
        paymentReceipts,
      },
    };
  } catch {
    return fallback;
  }
}

function loadInitialFamilyState(): StoredFamilyState {
  try {
    const rawV4 = localStorage.getItem(FAMILY_STORAGE_KEY);
    if (rawV4) {
      const parsedV4 = parseStoredFamilyState(rawV4);
      if (parsedV4) return parsedV4;
    }

    for (const prevKey of [V3_FAMILY_STORAGE_KEY, V2_FAMILY_STORAGE_KEY]) {
      const rawPrev = localStorage.getItem(prevKey);
      if (rawPrev) {
        const parsedPrev = parseStoredFamilyState(rawPrev);
        if (parsedPrev) {
          return stripCarriedOverDemoSeed(parsedPrev);
        }
      }
    }

    return stripCarriedOverDemoSeed(loadLegacyProgressAsFamily());
  } catch {
    return loadLegacyProgressAsFamily();
  }
}

function combineProgress(child: ChildProfile, entitlements: FamilyEntitlements): QuestProgress {
  return {
    levelStars: child.progress.levelStars,
    examPassed: child.progress.examPassed,
    collectedBricks: child.progress.collectedBricks,
    landStats: child.progress.landStats,
    nurseryStars: child.progress.nurseryStars,
    unlockedLandIds: entitlements.unlockedLandIds,
    hasFullQuestPass: entitlements.hasFullQuestPass,
    fullQuestExpiresAt: entitlements.fullQuestExpiresAt,
    paymentReceipts: entitlements.paymentReceipts,
  };
}

function mergeEntitlements(
  local: FamilyEntitlements,
  cloud: FamilyEntitlements | null
): FamilyEntitlements {
  if (!cloud) return local;
  const receiptMap = new Map<string, PaymentReceipt>();
  for (const r of [...local.paymentReceipts, ...cloud.paymentReceipts]) {
    receiptMap.set(r.reference, r);
  }
  const unlockedLandIds = Array.from(
    new Set<LandId>(['number', ...local.unlockedLandIds, ...cloud.unlockedLandIds])
  );
  const hasFullQuestPass = local.hasFullQuestPass || cloud.hasFullQuestPass;
  const localExp = local.fullQuestExpiresAt ? Date.parse(local.fullQuestExpiresAt) : 0;
  const cloudExp = cloud.fullQuestExpiresAt ? Date.parse(cloud.fullQuestExpiresAt) : 0;
  const fullQuestExpiresAt =
    cloudExp >= localExp
      ? cloud.fullQuestExpiresAt ?? local.fullQuestExpiresAt
      : local.fullQuestExpiresAt ?? cloud.fullQuestExpiresAt;

  return {
    unlockedLandIds,
    hasFullQuestPass,
    fullQuestExpiresAt,
    paymentReceipts: Array.from(receiptMap.values()),
  };
}

function routeToHash(route: ScreenRoute): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'land-levels':
      return `#/land/${route.landId}`;
    case 'question-play':
      return `#/play/${route.landId}/${route.levelNumber}`;
    case 'land-exam':
      return `#/exam/${route.landId}`;
    case 'nursery-play':
      return `#/nursery/${route.playgroundId}`;
    case 'report':
      return '#/report';
    case 'admin':
      return '#/admin';
    case 'plans':
      return route.preselectedLandId
        ? `#/plans/${route.preselectedLandId}`
        : '#/plans';
    case 'level-complete':
      return `#/land/${route.landId}`;
  }
}

function parseHashToRoute(
  hash: string,
  progress: QuestProgress,
  primaryGrade: PrimaryGrade
): ScreenRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { name: 'home' };

  const parts = cleaned.split('/');
  if (parts[0] === 'report') {
    return { name: 'report' };
  }

  if (parts[0] === 'admin') {
    return { name: 'admin' };
  }

  if (parts[0] === 'nursery' && parts[1] && isValidNurseryId(parts[1])) {
    return { name: 'nursery-play', playgroundId: parts[1] };
  }

  if (parts[0] === 'plans') {
    if (parts[1] && isValidLandId(parts[1]) && parts[1] !== 'number') {
      return { name: 'plans', preselectedLandId: parts[1] as PaidLandId };
    }
    return { name: 'plans' };
  }

  if (parts[0] === 'land' && parts[1] && isValidLandId(parts[1])) {
    if (!isLandUnlocked(parts[1], progress)) {
      return {
        name: 'plans',
        preselectedLandId: parts[1] !== 'number' ? (parts[1] as PaidLandId) : undefined,
      };
    }
    return { name: 'land-levels', landId: parts[1] };
  }

  if (parts[0] === 'play' && parts[1] && isValidLandId(parts[1])) {
    if (!isLandUnlocked(parts[1], progress)) {
      return {
        name: 'plans',
        preselectedLandId: parts[1] !== 'number' ? (parts[1] as PaidLandId) : undefined,
      };
    }
    const lvl = Number(parts[2]);
    if (Number.isInteger(lvl) && lvl >= 1 && lvl <= 5) {
      const land = getLandForPrimaryGrade(parts[1], primaryGrade);
      const highest = getHighestUnlockedLevelForGrade(land, progress.levelStars, primaryGrade);
      const safeLevel = Math.min(lvl, highest);
      return { name: 'question-play', landId: parts[1], levelNumber: safeLevel };
    }
    return { name: 'land-levels', landId: parts[1] };
  }

  if (parts[0] === 'exam' && parts[1] && isValidLandId(parts[1])) {
    if (!isLandUnlocked(parts[1], progress)) {
      return {
        name: 'plans',
        preselectedLandId: parts[1] !== 'number' ? (parts[1] as PaidLandId) : undefined,
      };
    }
    const land = getLandForPrimaryGrade(parts[1], primaryGrade);
    if (getCompletedLevelsCountForGrade(land, progress.levelStars, primaryGrade) < 5) {
      return { name: 'land-levels', landId: parts[1] };
    }
    return { name: 'land-exam', landId: parts[1] };
  }

  return { name: 'home' };
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SOUND_STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  });

  const [familyState, setFamilyState] = useState<StoredFamilyState>(loadInitialFamilyState);

  const activeChild = useMemo(
    () =>
      familyState.children.find((c) => c.id === familyState.activeChildId) ??
      familyState.children[0],
    [familyState.children, familyState.activeChildId]
  );

  const activePrimaryGrade: PrimaryGrade = sanitizePrimaryGrade(activeChild.primaryGrade);

  const activeGradeLands = useMemo(
    () => getLandsForPrimaryGrade(activePrimaryGrade),
    [activePrimaryGrade]
  );

  const progress = useMemo(
    () => combineProgress(activeChild, familyState.entitlements),
    [activeChild, familyState.entitlements]
  );

  const [activeLandId, setActiveLandId] = useState<LandId>(() => {
    const initial = loadInitialFamilyState();
    const firstChild =
      initial.children.find((c) => c.id === initial.activeChildId) ?? initial.children[0];
    const grade = sanitizePrimaryGrade(firstChild.primaryGrade);
    const combined = combineProgress(firstChild, initial.entitlements);
    const nextUnlockedLand = getLandsForPrimaryGrade(grade).find(
      (land) =>
        isLandUnlocked(land.id, combined) &&
        (getCompletedLevelsCountForGrade(land, combined.levelStars, grade) < 5 ||
          !combined.examPassed[getExamKey(land.id, grade)])
    );
    return nextUnlockedLand?.id ?? 'number';
  });

  const [route, setRoute] = useState<ScreenRoute>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('reference') || params.get('trxref')) {
      return { name: 'plans' };
    }
    const initial = loadInitialFamilyState();
    const firstChild =
      initial.children.find((c) => c.id === initial.activeChildId) ?? initial.children[0];
    const grade = sanitizePrimaryGrade(firstChild.primaryGrade);
    return parseHashToRoute(
      window.location.hash,
      combineProgress(firstChild, initial.entitlements),
      grade
    );
  });

  const [sheetOpen, setSheetOpen] = useState(false);
  const [customSheet, setCustomSheet] = useState<{ title: string; message: string } | null>(null);
  const [familyModalOpen, setFamilyModalOpen] = useState(false);

  const familyStateRef = useRef(familyState);
  familyStateRef.current = familyState;

  // Firebase Auth + Firestore Family Sync state
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAdmin, setCheckingAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const [sessionKickoutNotice, setSessionKickoutNotice] = useState<string | null>(null);
  const lastSyncedUidRef = useRef<string | null>(null);
  const pendingCloudSyncRef = useRef(false);
  const signingInRef = useRef(false);
  const verifiedSessionUidRef = useRef<string | null>(null);

  const handleRemoteSessionKickout = useCallback(async (otherDeviceLabel: string) => {
    if (signingInRef.current) return;
    verifiedSessionUidRef.current = null;
    lastSyncedUidRef.current = null;
    pendingCloudSyncRef.current = false;
    clearStoredActiveSession();
    setFirebaseUser(null);
    const notice = `Signed out automatically because this account signed in on ${otherDeviceLabel}.`;
    setSessionKickoutNotice(notice);
    await signOutFirebase().catch(() => {});
  }, []);

  const syncWithFirebaseUser = useCallback(async (user: User) => {
    try {
      const current = familyStateRef.current;
      const cloud = await loadFirebaseFamilyData(user.uid);

      if (cloud.children.length === 0) {
        await ensureFirebaseUserAccount(user, current.activeChildId, current.entitlements);
        const uploadedChildren: ChildProfile[] = [];
        for (let idx = 0; idx < current.children.length; idx++) {
          const localChild = current.children[idx];
          const childToUpload = isDefaultLearnerName(localChild.name)
            ? { ...localChild, name: 'Friend' }
            : localChild;
          const saved = await saveFirebaseChild(user.uid, childToUpload);
          uploadedChildren.push(saved);
        }
        if (current.entitlements.paymentReceipts.length > 0) {
          await saveFirebaseReceipts(user.uid, current.entitlements.paymentReceipts);
        }
        setFamilyState((prev) => ({
          ...prev,
          children: uploadedChildren.length > 0 ? uploadedChildren : prev.children,
          activeChildId: uploadedChildren[0]?.id ?? prev.activeChildId,
        }));
        pendingCloudSyncRef.current = false;
      } else {
        const mergedEntitlements = mergeEntitlements(
          current.entitlements,
          cloud.entitlements
        );

        const normalizedCloudChildren: ChildProfile[] = [];
        for (const cloudChild of cloud.children) {
          if (isDefaultLearnerName(cloudChild.name) && cloudChild.name !== 'Friend') {
            const renamed = { ...cloudChild, name: 'Friend' };
            await saveFirebaseChild(user.uid, renamed).catch(() => {});
            normalizedCloudChildren.push(renamed);
          } else {
            normalizedCloudChildren.push(cloudChild);
          }
        }

        const nextActiveId = normalizedCloudChildren.some((c) => c.id === cloud.activeChildId)
          ? (cloud.activeChildId as string)
          : normalizedCloudChildren[0].id;

        await ensureFirebaseUserAccount(user, nextActiveId, mergedEntitlements);
        if (mergedEntitlements.paymentReceipts.length > 0) {
          await saveFirebaseReceipts(user.uid, mergedEntitlements.paymentReceipts);
        }

        setFamilyState({
          children: normalizedCloudChildren,
          activeChildId: nextActiveId,
          entitlements: mergedEntitlements,
        });
        pendingCloudSyncRef.current = false;
      }
    } catch {
      pendingCloudSyncRef.current = true;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToFirebaseAuth((user) => {
      if (!user) {
        verifiedSessionUidRef.current = null;
        lastSyncedUidRef.current = null;
        pendingCloudSyncRef.current = false;
        setFirebaseUser(null);
        setIsAdmin(false);
        setCheckingAdmin(false);
        setAuthReady(true);
        return;
      }

      if (signingInRef.current) {
        setAuthReady(true);
        return;
      }

      if (!user.emailVerified) {
        verifiedSessionUidRef.current = null;
        lastSyncedUidRef.current = null;
        setFirebaseUser(null);
        setIsAdmin(false);
        setCheckingAdmin(false);
        setAuthReady(true);
        return;
      }

      setCheckingAdmin(true);
      void (async () => {
        try {
          const adminAllowed = await isFirebaseUserAdmin(user);
          if (adminAllowed) {
            verifiedSessionUidRef.current = user.uid;
            setIsAdmin(true);
            setFirebaseUser(user);
            setCheckingAdmin(false);
            setAuthReady(true);
            return;
          }

          setIsAdmin(false);
          const current = familyStateRef.current;
          const check = await verifyOrClaimExistingSession(
            user,
            current.activeChildId,
            current.entitlements
          );
          if (!check.ok) {
            verifiedSessionUidRef.current = null;
            lastSyncedUidRef.current = null;
            pendingCloudSyncRef.current = false;
            clearStoredActiveSession();
            setFirebaseUser(null);
            setCheckingAdmin(false);
            setAuthReady(true);
            const notice = `This account is currently signed in on ${check.activeDeviceLabel}. Log out there first or sign in again to switch to this device.`;
            setSessionKickoutNotice(notice);
            await signOutFirebase().catch(() => {});
            return;
          }

          verifiedSessionUidRef.current = user.uid;
          setFirebaseUser(user);
          setCheckingAdmin(false);
          setAuthReady(true);
          if (lastSyncedUidRef.current !== user.uid) {
            lastSyncedUidRef.current = user.uid;
            await syncWithFirebaseUser(user);
          }
        } catch {
          setCheckingAdmin(false);
          setAuthReady(true);
        }
      })();
    });
    return () => unsubscribe();
  }, [syncWithFirebaseUser]);

  useEffect(() => {
    if (!authReady || !firebaseUser || isAdmin) return;
    if (verifiedSessionUidRef.current !== firebaseUser.uid) return;
    const unsubscribe = subscribeToUserSession(firebaseUser.uid, (otherDeviceLabel) => {
      void handleRemoteSessionKickout(otherDeviceLabel);
    });
    return () => unsubscribe();
  }, [authReady, firebaseUser, isAdmin, handleRemoteSessionKickout]);

  const persistChildToCloud = useCallback(
    async (child: ChildProfile) => {
      if (!firebaseUser || verifiedSessionUidRef.current !== firebaseUser.uid) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        pendingCloudSyncRef.current = true;
        return;
      }
      try {
        await ensureFirebaseUserAccount(
          firebaseUser,
          familyStateRef.current.activeChildId,
          familyStateRef.current.entitlements
        );
        await saveFirebaseChild(firebaseUser.uid, child);
      } catch {
        pendingCloudSyncRef.current = true;
      }
    },
    [firebaseUser]
  );

  const persistEntitlementsToCloud = useCallback(
    async (entitlements: FamilyEntitlements) => {
      if (!firebaseUser || verifiedSessionUidRef.current !== firebaseUser.uid) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        pendingCloudSyncRef.current = true;
        return;
      }
      try {
        await ensureFirebaseUserAccount(
          firebaseUser,
          familyStateRef.current.activeChildId,
          entitlements
        );
        if (entitlements.paymentReceipts.length > 0) {
          await saveFirebaseReceipts(firebaseUser.uid, entitlements.paymentReceipts);
        }
      } catch {
        pendingCloudSyncRef.current = true;
      }
    },
    [firebaseUser]
  );

  useEffect(() => {
    if (!firebaseUser || isAdmin) return;
    const handleReconnect = async () => {
      const snapshot = familyStateRef.current;
      try {
        const check = await verifyOrClaimExistingSession(
          firebaseUser,
          snapshot.activeChildId,
          snapshot.entitlements
        );
        if (!check.ok) {
          await handleRemoteSessionKickout(check.activeDeviceLabel);
          return;
        }
      } catch {
        return;
      }

      if (!pendingCloudSyncRef.current) return;
      try {
        await ensureFirebaseUserAccount(
          firebaseUser,
          snapshot.activeChildId,
          snapshot.entitlements
        );
        for (const child of snapshot.children) {
          await saveFirebaseChild(firebaseUser.uid, child);
        }
        if (snapshot.entitlements.paymentReceipts.length > 0) {
          await saveFirebaseReceipts(firebaseUser.uid, snapshot.entitlements.paymentReceipts);
        }
        pendingCloudSyncRef.current = false;
      } catch {
        // Keep pending flag for next reconnect
      }
    };
    window.addEventListener('online', handleReconnect);
    return () => window.removeEventListener('online', handleReconnect);
  }, [firebaseUser, isAdmin, handleRemoteSessionKickout]);

  const completeAdminOrVerifiedSignIn = useCallback(async (user: User) => {
    setCheckingAdmin(true);
    try {
      const adminAllowed = await isFirebaseUserAdmin(user);
      verifiedSessionUidRef.current = user.uid;
      setIsAdmin(adminAllowed);
      setFirebaseUser(user);
      setAuthReady(true);
    } finally {
      setCheckingAdmin(false);
    }
  }, []);

  const handleGoogleSignIn = async (_options?: { forceTakeover?: boolean }) => {
    signingInRef.current = true;
    setSessionKickoutNotice(null);
    let signedInUser: User | null = null;
    try {
      signedInUser = await signInWithGoogle();
      await completeAdminOrVerifiedSignIn(signedInUser);
    } catch (err) {
      if (signedInUser) {
        verifiedSessionUidRef.current = null;
        lastSyncedUidRef.current = null;
        setFirebaseUser(null);
        setIsAdmin(false);
        clearStoredActiveSession();
        await signOutFirebase().catch(() => {});
      }
      throw err;
    } finally {
      signingInRef.current = false;
    }
  };

  const handleEmailSignIn = async (
    email: string,
    password: string,
    _options?: { forceTakeover?: boolean }
  ): Promise<{ needsVerification: boolean }> => {
    signingInRef.current = true;
    setSessionKickoutNotice(null);
    let signedInUser: User | null = null;
    try {
      const res = await signInWithEmailPassword(email, password);
      signedInUser = res.user;
      if (res.needsVerification) {
        return { needsVerification: true };
      }
      await completeAdminOrVerifiedSignIn(res.user);
      return { needsVerification: false };
    } catch (err) {
      if (signedInUser && signedInUser.emailVerified) {
        verifiedSessionUidRef.current = null;
        lastSyncedUidRef.current = null;
        setFirebaseUser(null);
        setIsAdmin(false);
        clearStoredActiveSession();
        await signOutFirebase().catch(() => {});
      }
      throw err;
    } finally {
      signingInRef.current = false;
    }
  };

  const handleSendAdminPasswordReset = async (email: string): Promise<void> => {
    await sendPasswordRecoveryEmail(email);
  };

  const handleResendAdminVerification = async (): Promise<void> => {
    await resendCurrentVerificationEmail();
  };

  const handleCheckAdminVerification = async (): Promise<boolean> => {
    signingInRef.current = true;
    try {
      const refreshed = await reloadCurrentAuthUser();
      if (!refreshed || !refreshed.emailVerified) {
        return false;
      }
      await completeAdminOrVerifiedSignIn(refreshed);
      return true;
    } finally {
      signingInRef.current = false;
    }
  };

  const handleSignOut = async () => {
    const uid = firebaseUser?.uid;
    const wasAdmin = isAdmin;
    verifiedSessionUidRef.current = null;
    lastSyncedUidRef.current = null;
    pendingCloudSyncRef.current = false;
    if (uid && !wasAdmin) {
      await releaseSingleDeviceSession(uid).catch(() => {});
    } else {
      clearStoredActiveSession();
    }
    await signOutFirebase();
    setFirebaseUser(null);
    setIsAdmin(false);
    setCheckingAdmin(false);
    setSessionKickoutNotice(null);
  };

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) html.classList.add('dark');
    else html.classList.remove('dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, soundEnabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }, [soundEnabled]);

  useEffect(() => {
    try {
      localStorage.setItem(FAMILY_STORAGE_KEY, JSON.stringify(familyState));
    } catch {
      // Ignore storage errors
    }
  }, [familyState]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseHashToRoute(window.location.hash, progress, activePrimaryGrade);
      setSheetOpen(false);
      setCustomSheet(null);
      setRoute(next);
      if ('landId' in next) {
        setActiveLandId(next.landId);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activePrimaryGrade, progress]);

  const navigateTo = useCallback((nextRoute: ScreenRoute) => {
    setSheetOpen(false);
    setCustomSheet(null);
    setRoute(nextRoute);
    const targetHash = routeToHash(nextRoute);
    if (nextRoute.name !== 'level-complete' && window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const updateActiveChild = useCallback(
    (updater: (child: ChildProfile) => ChildProfile) => {
      let updatedChild: ChildProfile | null = null;
      setFamilyState((prev) => {
        const nextChildren = prev.children.map((c) => {
          if (c.id !== prev.activeChildId) return c;
          updatedChild = updater(c);
          return updatedChild;
        });
        return { ...prev, children: nextChildren };
      });
      if (updatedChild) {
        void persistChildToCloud(updatedChild);
      }
    },
    [persistChildToCloud]
  );

  const handleSelectMode = (mode: AgeGroup, grade?: PrimaryGrade) => {
    const nextGrade = grade ?? activePrimaryGrade;
    updateActiveChild((c) => ({
      ...c,
      ageGroup: mode,
      primaryGrade: nextGrade,
    }));
    if (mode === 'primary' && grade) {
      const nextLand = getLandsForPrimaryGrade(grade).find(
        (land) =>
          isLandUnlocked(land.id, progress) &&
          (getCompletedLevelsCountForGrade(land, progress.levelStars, grade) < 5 ||
            !progress.examPassed[getExamKey(land.id, grade)])
      );
      setActiveLandId(nextLand?.id ?? 'number');
    }
  };

  const handleAddChild = (
    name: string,
    ageGroup: AgeGroup,
    primaryGrade: PrimaryGrade,
    avatarColor: string
  ) => {
    const newChild: ChildProfile = {
      id: makeLocalId(),
      name,
      ageGroup,
      primaryGrade,
      avatarColor,
      progress: createFreshLearnerProgress(),
    };
    setFamilyState((prev) => ({
      ...prev,
      children: [...prev.children, newChild],
      activeChildId: newChild.id,
    }));
    setActiveLandId('number');
    void persistChildToCloud(newChild);
    navigateTo({ name: 'home' });
  };

  const handleUpdateChildMode = (
    childId: string,
    ageGroup: AgeGroup,
    primaryGrade: PrimaryGrade
  ) => {
    let target: ChildProfile | null = null;
    setFamilyState((prev) => ({
      ...prev,
      children: prev.children.map((c) => {
        if (c.id !== childId) return c;
        target = { ...c, ageGroup, primaryGrade };
        return target;
      }),
    }));
    if (target) {
      void persistChildToCloud(target);
    }
  };

  const handleRenameChild = (childId: string, newName: string) => {
    const cleanName = newName.trim().slice(0, 40);
    if (!cleanName) return;
    let target: ChildProfile | null = null;
    setFamilyState((prev) => ({
      ...prev,
      children: prev.children.map((c) => {
        if (c.id !== childId) return c;
        target = { ...c, name: cleanName };
        return target;
      }),
    }));
    if (target) {
      void persistChildToCloud(target);
    }
  };

  const handleDeleteChild = (childId: string) => {
    if (familyState.children.length <= 1) return;
    setFamilyState((prev) => {
      const remaining = prev.children.filter((c) => c.id !== childId);
      const nextActiveId =
        prev.activeChildId === childId ? remaining[0].id : prev.activeChildId;
      return { ...prev, children: remaining, activeChildId: nextActiveId };
    });
    if (firebaseUser && verifiedSessionUidRef.current === firebaseUser.uid) {
      void deleteFirebaseChild(firebaseUser.uid, childId).catch(() => {});
    }
  };

  const promptUnlockForLand = (landId: LandId) => {
    const land = getLandForPrimaryGrade(landId, activePrimaryGrade);
    navigateTo({
      name: 'plans',
      preselectedLandId: landId !== 'number' ? (landId as PaidLandId) : undefined,
    });
    setCustomSheet({
      title: `Unlock ${land.name} & All 10 Lands!`,
      message: `Unlock ${land.name} and all 10 Maths Lands forever with a single one-time ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')} Full Quest Pass!`,
    });
    setSheetOpen(true);
  };

  const handleSelectLand = (landId: LandId, gradeOverride?: PrimaryGrade) => {
    if (gradeOverride) {
      updateActiveChild((c) => ({
        ...c,
        ageGroup: 'primary',
        primaryGrade: gradeOverride,
      }));
    }
    if (!isLandUnlocked(landId, progress)) {
      promptUnlockForLand(landId);
      return;
    }
    setActiveLandId(landId);
    navigateTo({ name: 'land-levels', landId });
  };

  const handlePlayLevel = (landId: LandId, levelNumber: number) => {
    if (!isLandUnlocked(landId, progress)) {
      promptUnlockForLand(landId);
      return;
    }
    setActiveLandId(landId);
    navigateTo({ name: 'question-play', landId, levelNumber });
  };

  const handleStartExam = (landId: LandId) => {
    if (!isLandUnlocked(landId, progress)) {
      promptUnlockForLand(landId);
      return;
    }
    const land = getLandForPrimaryGrade(landId, activePrimaryGrade);
    const completed = getCompletedLevelsCountForGrade(
      land,
      progress.levelStars,
      activePrimaryGrade
    );
    if (completed < 5) {
      setActiveLandId(landId);
      navigateTo({ name: 'land-levels', landId });
      setCustomSheet({
        title: 'Finish All 5 Levels First!',
        message: `You have finished ${completed} of 5 ${PRIMARY_GRADE_META[activePrimaryGrade].label} levels in ${land.name}. Complete all 5 levels to unlock the ${land.name} Land Exam!`,
      });
      setSheetOpen(true);
      return;
    }
    setActiveLandId(landId);
    navigateTo({ name: 'land-exam', landId });
  };

  const handleCompleteSession = (
    landId: LandId,
    isExam: boolean,
    starsEarned: number,
    accuracy: SessionAccuracyReport,
    levelNumber?: number
  ) => {
    const grade = activePrimaryGrade;
    const land = getLandForPrimaryGrade(landId, grade);
    const examKey = getExamKey(landId, grade);
    const statsKey = getStatsKey(landId, grade);
    const levelKey = levelNumber ? getLevelKey(landId, levelNumber, grade) : '';

    const brickAwarded = isExam
      ? !Boolean(progress.examPassed[examKey]) &&
        progress.collectedBricks.length < TOTAL_ALL_GRADES_BRICKS
      : Boolean(levelNumber) &&
        (progress.levelStars[levelKey] ?? 0) === 0 &&
        progress.collectedBricks.length < TOTAL_ALL_GRADES_BRICKS;

    const newBrick: BrickItem = isExam
      ? { colorClass: 'bg-light-gold dark:bg-dark-gold', isGoldenExam: true }
      : { colorClass: land.brickColorClass };

    updateActiveChild((child) => {
      const prev = child.progress;
      const prevStat = prev.landStats[statsKey] ?? {
        questionsAnswered: 0,
        firstTryCorrect: 0,
        wrongAttempts: 0,
        sessionsCompleted: 0,
      };
      const nextLandStats = {
        ...prev.landStats,
        [statsKey]: {
          questionsAnswered: prevStat.questionsAnswered + accuracy.questionsAnswered,
          firstTryCorrect: prevStat.firstTryCorrect + accuracy.firstTryCorrect,
          wrongAttempts: prevStat.wrongAttempts + accuracy.wrongAttempts,
          sessionsCompleted: prevStat.sessionsCompleted + 1,
          lastPracticedAt: new Date().toISOString(),
        },
      };

      if (isExam) {
        const alreadyPassed = Boolean(prev.examPassed[examKey]);
        return {
          ...child,
          progress: {
            ...prev,
            examPassed: { ...prev.examPassed, [examKey]: true },
            collectedBricks:
              !alreadyPassed && prev.collectedBricks.length < TOTAL_ALL_GRADES_BRICKS
                ? [...prev.collectedBricks, newBrick]
                : prev.collectedBricks,
            landStats: nextLandStats,
          },
        };
      }

      if (levelNumber) {
        const prevStars = prev.levelStars[levelKey] ?? 0;
        return {
          ...child,
          progress: {
            ...prev,
            levelStars: {
              ...prev.levelStars,
              [levelKey]: Math.max(prevStars, starsEarned),
            },
            collectedBricks:
              prevStars === 0 && prev.collectedBricks.length < TOTAL_ALL_GRADES_BRICKS
                ? [...prev.collectedBricks, newBrick]
                : prev.collectedBricks,
            landStats: nextLandStats,
          },
        };
      }

      return child;
    });

    playLevelCompleteSound(soundEnabled);

    navigateTo({
      name: 'level-complete',
      landId,
      levelNumber,
      isExam,
      starsEarned,
      brickAwarded,
    });
  };

  const handleCompleteNursery = (playgroundId: NurseryPlaygroundId, starsEarned: number) => {
    updateActiveChild((child) => {
      const prevStars = child.progress.nurseryStars[playgroundId] ?? 0;
      return {
        ...child,
        progress: {
          ...child.progress,
          nurseryStars: {
            ...child.progress.nurseryStars,
            [playgroundId]: Math.max(prevStars, starsEarned),
          },
        },
      };
    });
  };

  const handlePaymentVerified = useCallback(
    (receipt: PaymentReceipt) => {
      let nextEnt: FamilyEntitlements | null = null;
      let renamedChild: ChildProfile | null = null;
      const receiptLearnerName = receipt.learnerName?.trim().slice(0, 40) ?? '';

      setFamilyState((prev) => {
        const ent = prev.entitlements;
        const hasReceipt = ent.paymentReceipts.some((r) => r.reference === receipt.reference);
        const paymentReceipts = hasReceipt
          ? ent.paymentReceipts
          : [...ent.paymentReceipts, receipt];

        const unlockedLandIds =
          receipt.passType === 'single_land' && receipt.targetLandId
            ? Array.from(new Set<LandId>([...ent.unlockedLandIds, receipt.targetLandId]))
            : ent.unlockedLandIds;

        const hasFullQuestPass = ent.hasFullQuestPass || receipt.passType === 'full_quest';
        const fullQuestExpiresAt =
          receipt.passType === 'full_quest' ? null : (ent.fullQuestExpiresAt ?? null);

        nextEnt = {
          unlockedLandIds,
          hasFullQuestPass,
          fullQuestExpiresAt,
          paymentReceipts,
        };

        const nextChildren =
          receiptLearnerName && !isDefaultLearnerName(receiptLearnerName)
            ? prev.children.map((c) => {
                if (c.id === prev.activeChildId && isDefaultLearnerName(c.name)) {
                  renamedChild = { ...c, name: receiptLearnerName };
                  return renamedChild;
                }
                return c;
              })
            : prev.children;

        return { ...prev, children: nextChildren, entitlements: nextEnt };
      });

      if (nextEnt) {
        void persistEntitlementsToCloud(nextEnt);
      }
      if (renamedChild) {
        void persistChildToCloud(renamedChild);
      }

      if (receipt.passType === 'single_land' && receipt.targetLandId) {
        setActiveLandId(receipt.targetLandId);
      }

      playLevelCompleteSound(soundEnabled);
    },
    [persistChildToCloud, persistEntitlementsToCloud, soundEnabled]
  );

  const handleResetProgress = () => {
    const paidLandIds = familyState.entitlements.paymentReceipts
      .filter((r) => r.passType === 'single_land' && r.targetLandId)
      .map((r) => r.targetLandId!);

    const nextEntitlements: FamilyEntitlements = {
      ...familyState.entitlements,
      unlockedLandIds: Array.from(new Set<LandId>(['number', ...paidLandIds])),
    };

    updateActiveChild((child) => ({
      ...child,
      progress: {
        levelStars: { ...FRESH_PROGRESS.levelStars },
        examPassed: { ...FRESH_PROGRESS.examPassed },
        collectedBricks: [...FRESH_PROGRESS.collectedBricks],
        landStats: {},
        nurseryStars: {},
      },
    }));

    setFamilyState((prev) => ({ ...prev, entitlements: nextEntitlements }));
    void persistEntitlementsToCloud(nextEntitlements);
    setActiveLandId('number');
  };

  const getDefaultMimiSheet = (): { title: string; message: string } => {
    switch (route.name) {
      case 'home':
        return {
          title: "Mimi's Tip",
          message:
            activeChild.ageGroup === 'nursery'
              ? 'Tap any bright Elementary Playground to count fruits, spot shapes, and hear every question read aloud!'
              : 'Pick any unlocked land to see its 5 levels. Earn stars in a level to win a new brick for your Brick Castle, and pass the Land Exam for a golden brick!',
        };
      case 'land-levels': {
        const land = getLandForPrimaryGrade(route.landId, activePrimaryGrade);
        const nextLvl = getHighestUnlockedLevelForGrade(
          land,
          progress.levelStars,
          activePrimaryGrade
        );
        return {
          title: "Mimi's Tip",
          message: `Tap Play Level ${nextLvl} in ${PRIMARY_GRADE_META[activePrimaryGrade].label} to begin! You can also replay completed levels any time for extra practice.`,
        };
      }
      case 'question-play':
        return {
          title: "Mimi's Hint",
          message:
            'Tap Ask Mimi for a Hint right below the answer buttons whenever you want a clue—and you can narrow choices to 50/50 if you need extra help!',
        };
      case 'land-exam':
        return {
          title: "Mimi's Exam Hint",
          message:
            'Tap Ask Mimi for a Hint below the answer grid whenever you want a clue for this exam sum!',
        };
      case 'nursery-play':
        return {
          title: "Mimi's Age 3–5 Tip",
          message:
            'Tap the yellow Listen button anytime to hear Mimi read the question again, then tap one of the 3 big colourful answer buttons!',
        };
      case 'report':
        return {
          title: 'Grown-Up Corner',
          message:
            'Here you can see topic accuracy across Grade 3, Grade 4, and Grade 5, switch between siblings, and download or print golden Land Exam certificates!',
        };
      case 'level-complete': {
        const land = getLandForPrimaryGrade(route.landId, activePrimaryGrade);
        if (!route.isExam && route.levelNumber && route.levelNumber < 5) {
          return {
            title: "Mimi's Tip",
            message: `Awesome work! Tap Play Level ${route.levelNumber + 1} when you are ready for the next step in ${land.name}.`,
          };
        }
        return {
          title: "Mimi's Tip",
          message: `You are doing amazingly well! Head back to ${land.name} or explore another land on the map.`,
        };
      }
      case 'plans':
        return {
          title: 'Ask a Grown-Up!',
          message:
            `Ask Mum or Dad to unlock all 10 Maths Lands forever with a single one-time ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')} Full Quest Pass!`,
        };
      case 'admin':
        return {
          title: 'Admin Support Console',
          message:
            'Review family accounts, unlock or adjust Maths Land passes, inspect receipts, and release single-device sign-in locks.',
        };
    }
  };

  const nurseryStarsCount = Object.values(activeChild.progress.nurseryStars).reduce(
    (a, b) => a + b,
    0
  );
  const totalStars = getTotalStars(progress) + nurseryStarsCount;
  const totalBricks = progress.collectedBricks.length;
  const activeSheetContent = customSheet ?? getDefaultMimiSheet();

  const homepageGreetingName = useMemo(() => {
    if (!isDefaultLearnerName(activeChild.name)) {
      return activeChild.name.trim();
    }
    const receiptWithName = [...familyState.entitlements.paymentReceipts]
      .reverse()
      .find((r) => r.learnerName && !isDefaultLearnerName(r.learnerName));
    if (receiptWithName?.learnerName) {
      return receiptWithName.learnerName.trim();
    }
    return 'Friend';
  }, [activeChild.name, familyState.entitlements.paymentReceipts]);

  const handleRefreshHome = () => {
    navigateTo({ name: 'home' });
    window.location.hash = '#/';
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        learnerName={homepageGreetingName}
        learnerAvatarColor={activeChild.avatarColor}
        totalStars={totalStars}
        totalBricks={totalBricks}
        isDark={isDark}
        soundEnabled={soundEnabled}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenFamilyModal={() => setFamilyModalOpen(true)}
        onGoHome={handleRefreshHome}
        isAdmin={isAdmin}
        onOpenAdmin={() => navigateTo({ name: 'admin' })}
      />

      {sessionKickoutNotice && (
        <div
          role="alert"
          className="relative z-20 w-full max-w-4xl mx-auto px-gutter-md pt-3"
        >
          <div className="p-3.5 rounded-xl bg-light-gold-container/95 dark:bg-dark-gold-container/95 border-2 border-light-gold dark:border-dark-gold text-light-on-surface dark:text-dark-on-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
            <div className="flex items-start gap-2.5 min-w-0">
              <span
                className="material-symbols-outlined text-[22px] text-amber-700 dark:text-dark-gold shrink-0 mt-0.5"
                aria-hidden="true"
              >
                devices
              </span>
              <p className="text-sm font-body leading-snug">{sessionKickoutNotice}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={() => {
                  setSessionKickoutNotice(null);
                  setFamilyModalOpen(true);
                }}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs"
              >
                Login Again
              </button>
              <button
                type="button"
                onClick={() => setSessionKickoutNotice(null)}
                aria-label="Dismiss sign-out notice"
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline font-label text-xs"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {route.name === 'home' && (
        <HomeLandsMap
          learnerName={homepageGreetingName}
          ageGroup={activeChild.ageGroup}
          primaryGrade={activePrimaryGrade}
          progress={progress}
          activeLandId={activeLandId}
          onSelectMode={handleSelectMode}
          onSelectLand={handleSelectLand}
          onPlayLevel={handlePlayLevel}
          onStartExam={handleStartExam}
          onPlayNursery={(playgroundId) => navigateTo({ name: 'nursery-play', playgroundId })}
          onOpenReport={() => navigateTo({ name: 'report' })}
          onOpenPlans={() => navigateTo({ name: 'plans' })}
        />
      )}

      {route.name === 'nursery-play' && (
        <NurseryPlayScreen
          key={`nursery-${route.playgroundId}`}
          playground={getNurseryPlaygroundById(route.playgroundId)}
          learnerName={homepageGreetingName}
          soundEnabled={soundEnabled}
          onBack={() => navigateTo({ name: 'home' })}
          onComplete={(stars) => handleCompleteNursery(route.playgroundId, stars)}
        />
      )}

      {route.name === 'report' && (
        <ParentReportScreen
          childrenProfiles={familyState.children}
          activeChildId={activeChild.id}
          progress={progress}
          onSelectChild={(childId) =>
            setFamilyState((prev) => ({ ...prev, activeChildId: childId }))
          }
          onBackHome={() => navigateTo({ name: 'home' })}
          onOpenLand={(landId, grade) => handleSelectLand(landId, grade)}
        />
      )}

      {route.name === 'land-levels' && (
        <LandLevelsScreen
          land={getLandForPrimaryGrade(route.landId, activePrimaryGrade)}
          primaryGrade={activePrimaryGrade}
          progress={progress}
          onBackToLands={() => navigateTo({ name: 'home' })}
          onPlayLevel={(lvl) => handlePlayLevel(route.landId, lvl)}
          onStartExam={() => handleStartExam(route.landId)}
        />
      )}

      {route.name === 'question-play' && (() => {
        const land = getLandForPrimaryGrade(route.landId, activePrimaryGrade);
        const level =
          land.levels.find((l) => l.levelNumber === route.levelNumber) ?? land.levels[0];
        return (
          <QuestionPlayScreen
            key={`play-p${activePrimaryGrade}-${land.id}-${level.levelNumber}`}
            land={land}
            primaryGrade={activePrimaryGrade}
            levelNumber={level.levelNumber}
            isExam={false}
            questions={level.questions}
            soundEnabled={soundEnabled}
            onBack={() => navigateTo({ name: 'land-levels', landId: land.id })}
            onAskMimiHint={(hintText) => {
              setCustomSheet({ title: "Mimi's Hint", message: hintText });
              setSheetOpen(true);
            }}
            onComplete={(stars, accuracy) =>
              handleCompleteSession(land.id, false, stars, accuracy, level.levelNumber)
            }
          />
        );
      })()}

      {route.name === 'land-exam' && (() => {
        const land = getLandForPrimaryGrade(route.landId, activePrimaryGrade);
        return (
          <QuestionPlayScreen
            key={`exam-p${activePrimaryGrade}-${land.id}`}
            land={land}
            primaryGrade={activePrimaryGrade}
            isExam
            questions={land.examQuestions}
            soundEnabled={soundEnabled}
            onBack={() => navigateTo({ name: 'land-levels', landId: land.id })}
            onAskMimiHint={(hintText) => {
              setCustomSheet({ title: "Mimi's Exam Hint", message: hintText });
              setSheetOpen(true);
            }}
            onComplete={(stars, accuracy) =>
              handleCompleteSession(land.id, true, stars, accuracy)
            }
          />
        );
      })()}

      {route.name === 'level-complete' && (() => {
        const land = getLandForPrimaryGrade(route.landId, activePrimaryGrade);
        return (
          <LevelCompleteScreen
            learnerName={homepageGreetingName}
            primaryGrade={activePrimaryGrade}
            land={land}
            levelNumber={route.levelNumber}
            isExam={route.isExam}
            starsEarned={route.starsEarned}
            brickAwarded={route.brickAwarded}
            progress={progress}
            onPrimaryAction={() => {
              if (route.isExam) {
                const nextLand = activeGradeLands.find((l) => l.order === land.order + 1);
                if (nextLand && isLandUnlocked(nextLand.id, progress)) {
                  setActiveLandId(nextLand.id);
                }
                navigateTo({ name: 'home' });
              } else if (route.levelNumber && route.levelNumber < 5) {
                handlePlayLevel(land.id, route.levelNumber + 1);
              } else {
                handleStartExam(land.id);
              }
            }}
            onBackToLand={() => navigateTo({ name: 'land-levels', landId: land.id })}
          />
        );
      })()}

      {route.name === 'plans' && (
        <SubscriptionPlansScreen
          learnerName={homepageGreetingName}
          progress={progress}
          preselectedLandId={route.preselectedLandId}
          onPlayStarterLand={() => handleSelectLand('number')}
          onPaymentVerified={handlePaymentVerified}
          onResetProgress={handleResetProgress}
          onBackToLands={() => navigateTo({ name: 'home' })}
        />
      )}

      {route.name === 'admin' && (
        <AdminDashboardScreen
          currentUserUid={firebaseUser?.uid ?? null}
          adminEmail={firebaseUser?.email ?? null}
          isSignedIn={Boolean(firebaseUser)}
          isAdmin={isAdmin}
          checkingAdmin={checkingAdmin}
          onBackHome={() => navigateTo({ name: 'home' })}
          onGoogleSignIn={handleGoogleSignIn}
          onEmailSignIn={handleEmailSignIn}
          onSendPasswordReset={handleSendAdminPasswordReset}
          onResendVerification={handleResendAdminVerification}
          onCheckVerification={handleCheckAdminVerification}
          onSignOut={handleSignOut}
          onCurrentFamilyEntitlementsUpdated={(uid, unlockedLandIds, hasFullQuestPass) => {
            if (firebaseUser?.uid !== uid) return;
            setFamilyState((prev) => ({
              ...prev,
              entitlements: {
                ...prev.entitlements,
                unlockedLandIds,
                hasFullQuestPass,
                fullQuestExpiresAt: null,
              },
            }));
          }}
        />
      )}

      <FamilyAccountModal
        isOpen={familyModalOpen}
        onClose={() => setFamilyModalOpen(false)}
        childrenProfiles={familyState.children}
        activeChildId={activeChild.id}
        onSelectChild={(childId) => {
          const target = familyState.children.find((c) => c.id === childId);
          setFamilyState((prev) => ({ ...prev, activeChildId: childId }));
          if (target) {
            const targetGrade = sanitizePrimaryGrade(target.primaryGrade);
            const combined = combineProgress(target, familyState.entitlements);
            const nextLand = getLandsForPrimaryGrade(targetGrade).find(
              (land) =>
                isLandUnlocked(land.id, combined) &&
                (getCompletedLevelsCountForGrade(land, combined.levelStars, targetGrade) < 5 ||
                  !combined.examPassed[getExamKey(land.id, targetGrade)])
            );
            setActiveLandId(nextLand?.id ?? 'number');
            if (firebaseUser && verifiedSessionUidRef.current === firebaseUser.uid) {
              void ensureFirebaseUserAccount(
                firebaseUser,
                childId,
                familyState.entitlements
              ).catch(() => {});
            }
          }
          navigateTo({ name: 'home' });
        }}
        onRenameChild={handleRenameChild}
        onAddChild={handleAddChild}
        onUpdateChildMode={handleUpdateChildMode}
        onDeleteChild={handleDeleteChild}
      />

      <MimiFabAndSheet
        isOpen={sheetOpen}
        title={activeSheetContent.title}
        message={activeSheetContent.message}
        onOpen={() => {
          setCustomSheet(null);
          setSheetOpen(true);
        }}
        onClose={() => setSheetOpen(false)}
      />

      <OfflineIndicator />
    </div>
  );
}
