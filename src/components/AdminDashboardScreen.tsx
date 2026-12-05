import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { MATHS_LANDS } from '../data/curriculum';
import {
  ROOT_ADMIN_EMAIL,
  adminAddLearnerProfile,
  adminAssignDevice,
  adminCreateFamilyUser,
  adminDeleteLearnerProfile,
  adminListFamilies,
  adminReleaseDeviceLock,
  adminUpdateFamilyPasses,
  adminUpdateLearnerProfile,
  getDeviceLabel,
  getOrCreateDeviceId,
  type AdminFamilyRecord,
} from '../lib/firebase';
import type { AgeGroup, ChildProfile, LandId, PaidLandId, PrimaryGrade } from '../types/quest';
import { fetchPaystackConfig, type PaystackConfigResponse } from '../utils/paystack';

interface AdminDashboardScreenProps {
  currentUserUid: string | null;
  adminEmail: string | null;
  isSignedIn: boolean;
  isAdmin: boolean;
  checkingAdmin?: boolean;
  onBackHome: () => void;
  onGoogleSignIn: (options?: { forceTakeover?: boolean }) => Promise<void>;
  onEmailSignIn: (
    email: string,
    password: string,
    options?: { forceTakeover?: boolean }
  ) => Promise<{ needsVerification: boolean }>;
  onSendPasswordReset: (email: string) => Promise<void>;
  onResendVerification: () => Promise<void>;
  onCheckVerification: () => Promise<boolean>;
  onSignOut: () => Promise<void>;
  onCurrentFamilyEntitlementsUpdated?: (
    uid: string,
    unlockedLandIds: LandId[],
    hasFullQuestPass: boolean
  ) => void;
}

type FamilyFilter = 'all' | 'full_pass' | 'free' | 'device_locked';

const PAID_LANDS = MATHS_LANDS.filter((land) => land.id !== 'number');

const LEARNER_AVATAR_COLORS = [
  { label: 'Violet', cls: 'bg-land-number' },
  { label: 'Ocean', cls: 'bg-land-plus' },
  { label: 'Forest', cls: 'bg-land-times' },
  { label: 'Coral', cls: 'bg-[#FF6B6B]' },
  { label: 'Gold', cls: 'bg-[#F59E0B]' },
  { label: 'Berry', cls: 'bg-[#EC4899]' },
];

function generateRandomDeviceId(): string {
  const chars = 'abcdefghjkmnpqrstuvwxyz23456789';
  let token = '';
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint32Array(12);
    crypto.getRandomValues(bytes);
    for (let i = 0; i < bytes.length; i++) {
      token += chars[bytes[i] % chars.length];
    }
  } else {
    for (let i = 0; i < 12; i++) {
      token += chars[Math.floor(Math.random() * chars.length)];
    }
  }
  return `dev-${token}`;
}

function formatShortDate(iso: string | null): string {
  if (!iso) return '—';
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return '—';
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(parsed));
}

function getFriendlyAdminError(err: unknown, fallback: string): string {
  if (!(err instanceof Error)) return fallback;
  try {
    const parsed = JSON.parse(err.message) as { error?: string };
    if (parsed?.error) {
      if (parsed.error.toLowerCase().includes('permission')) {
        return 'Permission denied by Firestore rules. Ensure your verified admin account has up-to-date permissions.';
      }
      return parsed.error;
    }
  } catch {
    // Not serialized JSON
  }
  return err.message || fallback;
}

export const AdminDashboardScreen: React.FC<AdminDashboardScreenProps> = ({
  currentUserUid,
  adminEmail,
  isSignedIn,
  isAdmin,
  checkingAdmin = false,
  onBackHome,
  onGoogleSignIn,
  onEmailSignIn,
  onSendPasswordReset,
  onResendVerification,
  onCheckVerification,
  onSignOut,
  onCurrentFamilyEntitlementsUpdated,
}) => {
  const [families, setFamilies] = useState<AdminFamilyRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [paystackConfig, setPaystackConfig] = useState<PaystackConfigResponse | null>(null);

  const [adminLoginEmail, setAdminLoginEmail] = useState(ROOT_ADMIN_EMAIL);
  const [adminLoginPassword, setAdminLoginPassword] = useState('');
  const [adminLoginBusy, setAdminLoginBusy] = useState(false);
  const [adminLoginError, setAdminLoginError] = useState<string | null>(null);
  const [adminLoginInfo, setAdminLoginInfo] = useState<string | null>(null);
  const [adminNeedsVerification, setAdminNeedsVerification] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<FamilyFilter>('all');
  const [selectedUid, setSelectedUid] = useState<string | null>(null);

  const [draftFullPass, setDraftFullPass] = useState(false);
  const [draftLandIds, setDraftLandIds] = useState<LandId[]>(['number']);
  const [savingPasses, setSavingPasses] = useState(false);
  const [releasingDevice, setReleasingDevice] = useState(false);

  const [draftDeviceLabel, setDraftDeviceLabel] = useState('');
  const [draftDeviceId, setDraftDeviceId] = useState('');
  const [assigningDevice, setAssigningDevice] = useState(false);

  const [editingChildId, setEditingChildId] = useState<string | null>(null);
  const [draftChildName, setDraftChildName] = useState('');
  const [draftChildAgeGroup, setDraftChildAgeGroup] = useState<AgeGroup>('primary');
  const [draftChildPrimaryGrade, setDraftChildPrimaryGrade] = useState<PrimaryGrade>(3);
  const [draftChildAvatarColor, setDraftChildAvatarColor] = useState('bg-land-number');
  const [draftChildSetActive, setDraftChildSetActive] = useState(false);
  const [draftChildResetProgress, setDraftChildResetProgress] = useState(false);
  const [savingLearner, setSavingLearner] = useState(false);
  const [deletingLearnerId, setDeletingLearnerId] = useState<string | null>(null);

  const [addUserOpen, setAddUserOpen] = useState(false);
  const [newEmail, setNewEmail] = useState('');
  const [newDisplayName, setNewDisplayName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [newChildName, setNewChildName] = useState('Neema');
  const [newAgeGroup, setNewAgeGroup] = useState<AgeGroup>('primary');
  const [newPrimaryGrade, setNewPrimaryGrade] = useState<PrimaryGrade>(3);
  const [newFullPass, setNewFullPass] = useState(false);
  const [newLandIds, setNewLandIds] = useState<LandId[]>(['number']);
  const [newDeviceLabel, setNewDeviceLabel] = useState('');
  const [newDeviceId, setNewDeviceId] = useState('');
  const [newSendVerification, setNewSendVerification] = useState(true);
  const [creatingUser, setCreatingUser] = useState(false);
  const [createUserError, setCreateUserError] = useState<string | null>(null);

  const loadDashboardData = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const [configRes, familyRows] = await Promise.all([
        fetchPaystackConfig().catch(() => null),
        isAdmin ? adminListFamilies() : Promise.resolve([]),
      ]);
      setPaystackConfig(configRes);
      setFamilies(familyRows);
      setSelectedUid((prev) => {
        if (prev && familyRows.some((f) => f.uid === prev)) return prev;
        return familyRows[0]?.uid ?? null;
      });
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not load family accounts right now.'));
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!isSignedIn || !isAdmin) return;
    void loadDashboardData();
  }, [isSignedIn, isAdmin, loadDashboardData]);

  const selectedFamily = useMemo(
    () => families.find((f) => f.uid === selectedUid) ?? null,
    [families, selectedUid]
  );

  const startEditLearner = useCallback(
    (child: ChildProfile, activeChildId?: string) => {
      setEditingChildId(child.id);
      setDraftChildName(child.name);
      setDraftChildAgeGroup(child.ageGroup);
      setDraftChildPrimaryGrade(child.primaryGrade ?? 3);
      setDraftChildAvatarColor(child.avatarColor || 'bg-land-number');
      setDraftChildSetActive(
        child.id === (activeChildId ?? selectedFamily?.activeChildId ?? '')
      );
      setDraftChildResetProgress(false);
    },
    [selectedFamily?.activeChildId]
  );

  const startAddLearner = useCallback(() => {
    setEditingChildId('__new__');
    setDraftChildName('');
    setDraftChildAgeGroup('primary');
    setDraftChildPrimaryGrade(1);
    setDraftChildAvatarColor(LEARNER_AVATAR_COLORS[1].cls);
    setDraftChildSetActive(false);
    setDraftChildResetProgress(false);
  }, []);

  useEffect(() => {
    if (!selectedFamily) {
      setEditingChildId(null);
      return;
    }
    setDraftFullPass(selectedFamily.hasFullQuestPass);
    setDraftLandIds(Array.from(new Set<LandId>(['number', ...selectedFamily.unlockedLandIds])));
    setDraftDeviceLabel(selectedFamily.activeDeviceLabel || '');
    setDraftDeviceId(selectedFamily.activeDeviceId || '');

    const defaultChild =
      selectedFamily.children.find((c) => c.id === selectedFamily.activeChildId) ??
      selectedFamily.children[0] ??
      null;
    if (defaultChild) {
      setEditingChildId(defaultChild.id);
      setDraftChildName(defaultChild.name);
      setDraftChildAgeGroup(defaultChild.ageGroup);
      setDraftChildPrimaryGrade(defaultChild.primaryGrade ?? 3);
      setDraftChildAvatarColor(defaultChild.avatarColor || 'bg-land-number');
      setDraftChildSetActive(defaultChild.id === selectedFamily.activeChildId);
      setDraftChildResetProgress(false);
    } else {
      setEditingChildId(null);
    }
  }, [selectedFamily?.uid]);

  const kpis = useMemo(() => {
    let totalLearners = 0;
    let fullPassCount = 0;
    let lockedDevicesCount = 0;
    for (const fam of families) {
      totalLearners += fam.children.length;
      if (fam.hasFullQuestPass) fullPassCount += 1;
      if (fam.activeDeviceId) lockedDevicesCount += 1;
    }
    return {
      familyCount: families.length,
      totalLearners,
      fullPassCount,
      lockedDevicesCount,
    };
  }, [families]);

  const filteredFamilies = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return families.filter((fam) => {
      if (filter === 'full_pass' && !fam.hasFullQuestPass) return false;
      if (
        filter === 'free' &&
        (fam.hasFullQuestPass || fam.unlockedLandIds.filter((id) => id !== 'number').length > 0)
      ) {
        return false;
      }
      if (filter === 'device_locked' && !fam.activeDeviceId) return false;

      if (!q) return true;
      const matchesParent =
        fam.email.toLowerCase().includes(q) ||
        fam.displayName.toLowerCase().includes(q) ||
        fam.uid.toLowerCase().includes(q) ||
        fam.activeDeviceId.toLowerCase().includes(q) ||
        fam.activeDeviceLabel.toLowerCase().includes(q);
      const matchesChild = fam.children.some((c) => c.name.toLowerCase().includes(q));
      return matchesParent || matchesChild;
    });
  }, [families, filter, searchQuery]);

  const toggleDraftLand = (landId: PaidLandId) => {
    setDraftLandIds((prev) => {
      if (prev.includes(landId)) {
        return prev.filter((id) => id !== landId);
      }
      return Array.from(new Set<LandId>(['number', ...prev, landId]));
    });
  };

  const handleSavePasses = async () => {
    if (!selectedFamily || savingPasses) return;
    setSavingPasses(true);
    setError(null);
    setStatusNotice(null);
    const cleanedLandIds = Array.from(new Set<LandId>(['number', ...draftLandIds]));
    try {
      await adminUpdateFamilyPasses(selectedFamily.uid, cleanedLandIds, draftFullPass);
      setFamilies((prev) =>
        prev.map((f) =>
          f.uid === selectedFamily.uid
            ? {
                ...f,
                unlockedLandIds: cleanedLandIds,
                hasFullQuestPass: draftFullPass,
                updatedAtIso: new Date().toISOString(),
              }
            : f
        )
      );
      if (currentUserUid && selectedFamily.uid === currentUserUid) {
        onCurrentFamilyEntitlementsUpdated?.(
          selectedFamily.uid,
          cleanedLandIds,
          draftFullPass
        );
      }
      setStatusNotice(
        `Saved passes for ${selectedFamily.email || selectedFamily.displayName || selectedFamily.uid}.`
      );
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not save pass changes.'));
    } finally {
      setSavingPasses(false);
    }
  };

  const handleAssignDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFamily || assigningDevice) return;
    setAssigningDevice(true);
    setError(null);
    setStatusNotice(null);
    try {
      const assigned = await adminAssignDevice(
        selectedFamily.uid,
        draftDeviceId,
        draftDeviceLabel
      );
      setFamilies((prev) =>
        prev.map((f) =>
          f.uid === selectedFamily.uid
            ? {
                ...f,
                activeDeviceId: assigned.activeDeviceId,
                activeDeviceLabel: assigned.activeDeviceLabel,
                updatedAtIso: new Date().toISOString(),
              }
            : f
        )
      );
      setDraftDeviceId(assigned.activeDeviceId);
      setDraftDeviceLabel(assigned.activeDeviceLabel);
      setStatusNotice(
        `Added device "${assigned.activeDeviceLabel}" (${assigned.activeDeviceId}) to ${
          selectedFamily.email || selectedFamily.uid
        }.`
      );
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not add or assign device.'));
    } finally {
      setAssigningDevice(false);
    }
  };

  const handleReleaseLock = async (targetFamily?: AdminFamilyRecord) => {
    const familyToUnlock = targetFamily ?? selectedFamily;
    if (!familyToUnlock || releasingDevice) return;
    setReleasingDevice(true);
    setError(null);
    setStatusNotice(null);
    try {
      await adminReleaseDeviceLock(familyToUnlock.uid);
      setFamilies((prev) =>
        prev.map((f) =>
          f.uid === familyToUnlock.uid
            ? {
                ...f,
                activeDeviceId: '',
                activeDeviceLabel: '',
                updatedAtIso: new Date().toISOString(),
              }
            : f
        )
      );
      if (selectedFamily?.uid === familyToUnlock.uid) {
        setDraftDeviceId('');
        setDraftDeviceLabel('');
      }
      setStatusNotice(
        `Unlocked device for ${familyToUnlock.email || familyToUnlock.uid}. They can now sign in on any device.`
      );
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not unlock device.'));
    } finally {
      setReleasingDevice(false);
    }
  };

  const handleSaveLearnerProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFamily || !editingChildId || savingLearner) return;
    setSavingLearner(true);
    setError(null);
    setStatusNotice(null);

    try {
      if (editingChildId === '__new__') {
        const createdChild = await adminAddLearnerProfile(selectedFamily.uid, {
          name: draftChildName,
          ageGroup: draftChildAgeGroup,
          primaryGrade: draftChildPrimaryGrade,
          avatarColor: draftChildAvatarColor,
          setAsActive: draftChildSetActive || selectedFamily.children.length === 0,
        });
        const nextActiveId =
          draftChildSetActive || selectedFamily.children.length === 0
            ? createdChild.id
            : selectedFamily.activeChildId;

        setFamilies((prev) =>
          prev.map((fam) =>
            fam.uid === selectedFamily.uid
              ? {
                  ...fam,
                  activeChildId: nextActiveId,
                  children: [...fam.children, createdChild],
                  updatedAtIso: new Date().toISOString(),
                }
              : fam
          )
        );
        startEditLearner(createdChild, nextActiveId);
        setStatusNotice(
          `Added learner profile "${createdChild.name}" for ${
            selectedFamily.email || selectedFamily.uid
          }.`
        );
      } else {
        const updated = await adminUpdateLearnerProfile(
          selectedFamily.uid,
          editingChildId,
          {
            name: draftChildName,
            ageGroup: draftChildAgeGroup,
            primaryGrade: draftChildPrimaryGrade,
            avatarColor: draftChildAvatarColor,
            setAsActive: draftChildSetActive,
            resetProgress: draftChildResetProgress,
          }
        );

        setFamilies((prev) =>
          prev.map((fam) => {
            if (fam.uid !== selectedFamily.uid) return fam;
            const nextChildren = fam.children.map((child) => {
              if (child.id !== editingChildId) return child;
              return {
                ...child,
                name: updated.name,
                ageGroup: updated.ageGroup,
                primaryGrade: updated.primaryGrade,
                avatarColor: updated.avatarColor,
                progress: updated.resetProgress
                  ? {
                      levelStars: {},
                      examPassed: {},
                      collectedBricks: [],
                      landStats: {},
                      nurseryStars: {},
                    }
                  : child.progress,
              };
            });

            let totalStars = 0;
            let totalBricks = 0;
            for (const c of nextChildren) {
              totalStars +=
                Object.values(c.progress.levelStars).reduce((a, b) => a + b, 0) +
                Object.values(c.progress.nurseryStars).reduce((a, b) => a + b, 0);
              totalBricks += c.progress.collectedBricks.length;
            }

            return {
              ...fam,
              activeChildId: updated.setAsActive ? editingChildId : fam.activeChildId,
              children: nextChildren,
              totalStars,
              totalBricks,
              updatedAtIso: new Date().toISOString(),
            };
          })
        );
        setDraftChildResetProgress(false);
        setStatusNotice(
          `Updated learner profile "${updated.name}"${
            updated.resetProgress ? ' and reset their stars & castle bricks' : ''
          }.`
        );
      }
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not save learner profile changes.'));
    } finally {
      setSavingLearner(false);
    }
  };

  const handleDeleteLearnerProfile = async (child: ChildProfile) => {
    if (!selectedFamily || deletingLearnerId || selectedFamily.children.length <= 1) return;
    setDeletingLearnerId(child.id);
    setError(null);
    setStatusNotice(null);

    try {
      const remaining = selectedFamily.children.filter((c) => c.id !== child.id);
      const nextActiveId =
        selectedFamily.activeChildId === child.id
          ? remaining[0]?.id
          : undefined;

      await adminDeleteLearnerProfile(selectedFamily.uid, child.id, nextActiveId);

      setFamilies((prev) =>
        prev.map((fam) => {
          if (fam.uid !== selectedFamily.uid) return fam;
          let totalStars = 0;
          let totalBricks = 0;
          for (const c of remaining) {
            totalStars +=
              Object.values(c.progress.levelStars).reduce((a, b) => a + b, 0) +
              Object.values(c.progress.nurseryStars).reduce((a, b) => a + b, 0);
            totalBricks += c.progress.collectedBricks.length;
          }
          return {
            ...fam,
            activeChildId: nextActiveId ?? fam.activeChildId,
            children: remaining,
            totalStars,
            totalBricks,
            updatedAtIso: new Date().toISOString(),
          };
        })
      );

      if (remaining[0]) {
        startEditLearner(remaining[0], nextActiveId ?? selectedFamily.activeChildId);
      } else {
        setEditingChildId(null);
      }
      setStatusNotice(`Removed learner profile "${child.name}".`);
    } catch (err) {
      setError(getFriendlyAdminError(err, 'Could not remove learner profile.'));
    } finally {
      setDeletingLearnerId(null);
    }
  };

  useEffect(() => {
    if (!addUserOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !creatingUser) {
        setAddUserOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [addUserOpen, creatingUser]);

  const toggleNewUserLand = (landId: PaidLandId) => {
    setNewLandIds((prev) => {
      if (prev.includes(landId)) {
        return prev.filter((id) => id !== landId);
      }
      return Array.from(new Set<LandId>(['number', ...prev, landId]));
    });
  };

  const generateTempPassword = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let pwd = '';
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      const bytes = new Uint32Array(12);
      crypto.getRandomValues(bytes);
      for (let i = 0; i < bytes.length; i++) {
        pwd += chars[bytes[i] % chars.length];
      }
    } else {
      for (let i = 0; i < 12; i++) {
        pwd += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    setNewPassword(pwd);
    setShowNewPassword(true);
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creatingUser) return;
    setCreateUserError(null);
    setCreatingUser(true);
    try {
      const created = await adminCreateFamilyUser({
        email: newEmail,
        displayName: newDisplayName,
        password: newPassword,
        childName: newChildName,
        ageGroup: newAgeGroup,
        primaryGrade: newPrimaryGrade,
        unlockedLandIds: newFullPass ? MATHS_LANDS.map((l) => l.id) : newLandIds,
        hasFullQuestPass: newFullPass,
        sendVerification: newSendVerification,
        initialDeviceId: newDeviceId,
        initialDeviceLabel: newDeviceLabel,
      });

      setFamilies((prev) => [created, ...prev.filter((f) => f.uid !== created.uid)]);
      setSelectedUid(created.uid);
      setAddUserOpen(false);
      setNewEmail('');
      setNewDisplayName('');
      setNewPassword('');
      setShowNewPassword(false);
      setNewChildName('Neema');
      setNewAgeGroup('primary');
      setNewPrimaryGrade(3);
      setNewFullPass(false);
      setNewLandIds(['number']);
      setNewDeviceLabel('');
      setNewDeviceId('');
      setNewSendVerification(true);
      setStatusNotice(
        `Created account for ${created.email}${
          created.activeDeviceId
            ? ` with registered device "${created.activeDeviceLabel || created.activeDeviceId}"`
            : ''
        }${
          newSendVerification
            ? ' and sent a verification email so they can sign in.'
            : '.'
        }`
      );
    } catch (err) {
      setCreateUserError(getFriendlyAdminError(err, 'Could not create user right now.'));
    } finally {
      setCreatingUser(false);
    }
  };

  const handleAdminGoogleSignIn = async () => {
    setAdminLoginError(null);
    setAdminLoginInfo(null);
    setAdminNeedsVerification(false);
    setAdminLoginBusy(true);
    try {
      await onGoogleSignIn({ forceTakeover: true });
    } catch (err) {
      setAdminLoginError(getFriendlyAdminError(err, 'Could not sign in with Google.'));
    } finally {
      setAdminLoginBusy(false);
    }
  };

  const handleAdminEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminLoginError(null);
    setAdminLoginInfo(null);
    setAdminNeedsVerification(false);
    setAdminLoginBusy(true);
    try {
      const res = await onEmailSignIn(adminLoginEmail.trim(), adminLoginPassword, {
        forceTakeover: true,
      });
      if (res.needsVerification) {
        setAdminNeedsVerification(true);
        setAdminLoginInfo(
          `Please verify ${adminLoginEmail.trim()} by clicking the verification link in your inbox, then click "I've Verified — Continue".`
        );
      } else {
        setAdminLoginPassword('');
      }
    } catch (err) {
      setAdminLoginError(getFriendlyAdminError(err, 'Could not sign in with email and password.'));
    } finally {
      setAdminLoginBusy(false);
    }
  };

  const handleAdminPasswordReset = async () => {
    setAdminLoginError(null);
    setAdminLoginInfo(null);
    setAdminLoginBusy(true);
    try {
      const targetEmail = adminLoginEmail.trim() || ROOT_ADMIN_EMAIL;
      await onSendPasswordReset(targetEmail);
      setAdminLoginInfo(
        `Password reset email sent to ${targetEmail}. Check your inbox (and spam folder) to set a new password, or use "Sign In with Google" above.`
      );
    } catch (err) {
      setAdminLoginError(getFriendlyAdminError(err, 'Could not send password reset email.'));
    } finally {
      setAdminLoginBusy(false);
    }
  };

  const handleAdminResendVerification = async () => {
    setAdminLoginError(null);
    setAdminLoginInfo(null);
    setAdminLoginBusy(true);
    try {
      await onResendVerification();
      setAdminLoginInfo('Verification email sent! Please check your inbox and click the link.');
    } catch (err) {
      setAdminLoginError(getFriendlyAdminError(err, 'Could not resend verification email.'));
    } finally {
      setAdminLoginBusy(false);
    }
  };

  const handleAdminCheckVerification = async () => {
    setAdminLoginError(null);
    setAdminLoginInfo(null);
    setAdminLoginBusy(true);
    try {
      const ok = await onCheckVerification();
      if (!ok) {
        setAdminLoginError(
          'Your email is still not verified yet. Click the link in your inbox first, or use "Sign In with Google" above.'
        );
      } else {
        setAdminNeedsVerification(false);
        setAdminLoginPassword('');
      }
    } catch (err) {
      setAdminLoginError(getFriendlyAdminError(err, 'Could not verify account status.'));
    } finally {
      setAdminLoginBusy(false);
    }
  };

  if (checkingAdmin) {
    return (
      <main className="flex-1 w-full max-w-xl mx-auto px-3 sm:px-gutter-md py-gutter-lg pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <div className="p-8 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col items-center justify-center gap-3 text-center">
          <span
            className="material-symbols-outlined text-[36px] text-light-primary dark:text-dark-primary animate-spin"
            aria-hidden="true"
          >
            progress_activity
          </span>
          <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Verifying Administrator Access...
          </p>
        </div>
      </main>
    );
  }

  if (!isSignedIn || !isAdmin) {
    return (
      <main className="flex-1 w-full max-w-xl mx-auto px-3 sm:px-gutter-md py-gutter-lg pb-[calc(6rem+env(safe-area-inset-bottom))]">
        <div className="p-6 sm:p-8 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-light-secondary-container dark:bg-dark-secondary-container border-2 border-light-secondary dark:border-dark-secondary flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[24px] text-light-on-secondary-container dark:text-dark-on-secondary-container"
                  aria-hidden="true"
                >
                  admin_panel_settings
                </span>
              </div>
              <div>
                <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  Admin Console
                </h1>
                <p className="text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Administrator sign-in for Neema&apos;s Maths Quest.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-1.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline font-label text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Back to Lands</span>
            </button>
          </div>

          {isSignedIn && !isAdmin ? (
            <div className="p-4 rounded-xl bg-error-container dark:bg-dark-error-container border-2 border-error text-on-error-container dark:text-dark-on-error-container text-sm font-body flex flex-col gap-3">
              <p>
                Signed in as <strong>{adminEmail || 'current user'}</strong>, which does not have
                administrator privileges ({ROOT_ADMIN_EMAIL}).
              </p>
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="w-fit inline-flex items-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline font-label text-xs"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  logout
                </span>
                <span>Sign Out &amp; Switch Account</span>
              </button>
            </div>
          ) : (
            <>
              <div className="p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-xs sm:text-sm font-body text-light-on-surface dark:text-dark-on-surface">
                Sign in with your administrator account (<strong>{ROOT_ADMIN_EMAIL}</strong>) to
                manage learner profiles, passes, devices, and payment receipts.
              </div>

              {adminLoginError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-error-container dark:bg-dark-error-container border-2 border-error text-on-error-container dark:text-dark-on-error-container text-xs sm:text-sm font-body"
                >
                  {adminLoginError}
                </div>
              )}

              {adminLoginInfo && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-primary-container text-xs sm:text-sm font-body flex flex-col gap-2"
                >
                  <p>{adminLoginInfo}</p>
                  {adminNeedsVerification && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <button
                        type="button"
                        disabled={adminLoginBusy}
                        onClick={() => void handleAdminCheckVerification()}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-xs"
                      >
                        I&apos;ve Verified — Continue
                      </button>
                      <button
                        type="button"
                        disabled={adminLoginBusy}
                        onClick={() => void handleAdminResendVerification()}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-xs"
                      >
                        Resend Verification Email
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button
                type="button"
                disabled={adminLoginBusy}
                onClick={() => void handleAdminGoogleSignIn()}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-sm disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  login
                </span>
                <span>
                  {adminLoginBusy ? 'Signing in...' : `Sign In with Google (${ROOT_ADMIN_EMAIL})`}
                </span>
              </button>

              <form
                onSubmit={(e) => void handleAdminEmailSignIn(e)}
                className="pt-3 border-t border-light-outline dark:border-dark-outline flex flex-col gap-3"
              >
                <span className="font-label text-xs text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Or sign in with Admin Email &amp; Password
                </span>
                <input
                  type="email"
                  required
                  disabled={adminLoginBusy}
                  value={adminLoginEmail}
                  onChange={(e) => setAdminLoginEmail(e.target.value)}
                  placeholder={ROOT_ADMIN_EMAIL}
                  aria-label="Admin email"
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                />
                <input
                  type="password"
                  required
                  disabled={adminLoginBusy}
                  value={adminLoginPassword}
                  onChange={(e) => setAdminLoginPassword(e.target.value)}
                  placeholder="Admin password"
                  aria-label="Admin password"
                  className="w-full min-h-[44px] px-3.5 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                />
                <button
                  type="submit"
                  disabled={adminLoginBusy}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline font-label text-sm text-light-on-surface dark:text-dark-on-surface disabled:opacity-60"
                >
                  <span>Sign In with Email</span>
                </button>
                <button
                  type="button"
                  disabled={adminLoginBusy}
                  onClick={() => void handleAdminPasswordReset()}
                  className="self-start text-xs font-label text-light-primary dark:text-dark-primary hover:underline disabled:opacity-60"
                >
                  Forgot password? Send reset link
                </button>
              </form>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-5">
      {/* Header Row */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline font-label text-sm text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              arrow_back
            </span>
            <span>Back</span>
          </button>
          <div className="min-w-0">
            <h1 className="font-headline text-xl sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface truncate">
              Admin Console
            </h1>
            <p className="text-xs sm:text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              Signed in as {adminEmail}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {paystackConfig && (
            <span
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-md border text-xs font-label ${
                !paystackConfig.configured
                  ? 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  : paystackConfig.mode === 'live'
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500/50 text-emerald-800 dark:text-emerald-200'
                  : 'bg-light-gold-container dark:bg-dark-gold-container border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                payments
              </span>
              <span>
                Paystack:{' '}
                {!paystackConfig.configured
                  ? 'Unconfigured'
                  : paystackConfig.mode === 'live'
                  ? 'Live'
                  : 'Test Mode'}
              </span>
            </span>
          )}

          <button
            type="button"
            onClick={() => {
              setCreateUserError(null);
              setAddUserOpen(true);
            }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              person_add
            </span>
            <span>Add User</span>
          </button>

          <button
            type="button"
            onClick={() => void loadDashboardData()}
            disabled={loading}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-sm disabled:opacity-60"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              refresh
            </span>
            <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
          </button>

          <button
            type="button"
            onClick={() => void onSignOut()}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-xs sm:text-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3" aria-label="Account summary metrics">
        <div className="p-4 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Family Accounts</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              group
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {kpis.familyCount}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Learners</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              school
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {kpis.totalLearners}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Full Quest Passes</span>
            <span className="material-symbols-outlined text-[18px] text-light-gold dark:text-dark-gold" aria-hidden="true">
              workspace_premium
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {kpis.fullPassCount}
          </span>
        </div>

        <div className="p-4 rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-1">
          <div className="flex items-center justify-between text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>Active Device Locks</span>
            <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              devices
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {kpis.lockedDevicesCount}
          </span>
        </div>
      </section>

      {error && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border-2 border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100 text-sm font-body flex items-start gap-2.5"
        >
          <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
            warning
          </span>
          <span>{error}</span>
        </div>
      )}

      {statusNotice && (
        <div
          role="status"
          className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border-2 border-emerald-400 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100 text-sm font-body flex items-start justify-between gap-2.5"
        >
          <div className="flex items-start gap-2">
            <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
              check_circle
            </span>
            <span>{statusNotice}</span>
          </div>
          <button
            type="button"
            onClick={() => setStatusNotice(null)}
            className="text-xs font-label underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Column: Family Accounts Box + Learner Profile Box + Payment Receipt Box */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Left Box 1: Search, Filter & Family Accounts List */}
          <section
            aria-label="Family Accounts"
            className="p-4 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                  aria-hidden="true"
                >
                  group
                </span>
                <h2 className="font-headline text-base text-light-on-surface dark:text-dark-on-surface">
                  Family Accounts ({filteredFamilies.length})
                </h2>
              </div>
            </div>

            <div className="relative">
              <span
                className="material-symbols-outlined text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search email, parent, or learner..."
                aria-label="Search family accounts"
                className="w-full min-h-[44px] pl-10 pr-3 py-2 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface focus:outline-none focus:border-light-primary dark:focus:border-dark-primary"
              />
            </div>

            <div
              className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1.5"
              role="tablist"
              aria-label="Filter families"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'full_pass', label: 'Full Pass' },
                  { id: 'free', label: 'Free Starter' },
                  { id: 'device_locked', label: 'Device Locked' },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[40px] px-2.5 py-1.5 rounded-lg border text-xs font-label transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge'
                        : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-2 max-h-[320px] overflow-y-auto pr-0.5">
              {loading && families.length === 0 ? (
                <p className="py-8 text-center text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Loading family accounts...
                </p>
              ) : filteredFamilies.length === 0 ? (
                <p className="py-8 text-center text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  No family accounts match that search or filter.
                </p>
              ) : (
                filteredFamilies.map((fam) => {
                  const isSelected = fam.uid === selectedFamily?.uid;
                  const extraLandsCount = fam.unlockedLandIds.filter(
                    (id) => id !== 'number'
                  ).length;
                  return (
                    <button
                      key={fam.uid}
                      type="button"
                      onClick={() => {
                        setSelectedUid(fam.uid);
                        setStatusNotice(null);
                      }}
                      className={`w-full text-left p-3 rounded-xl border-2 transition-colors flex flex-col gap-1.5 min-h-[44px] ${
                        isSelected
                          ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                          : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline hover:border-light-primary/60 dark:hover:border-dark-primary/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-label text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                            {fam.email || fam.displayName || 'Unnamed Parent'}
                          </p>
                          {fam.displayName && fam.email && (
                            <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                              {fam.displayName}
                            </p>
                          )}
                        </div>
                        <span
                          className={`shrink-0 px-2 py-0.5 rounded-md text-[11px] font-label border ${
                            fam.hasFullQuestPass
                              ? 'bg-light-gold-container dark:bg-dark-gold-container border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container'
                              : extraLandsCount > 0
                              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-500/40 text-emerald-800 dark:text-emerald-200'
                              : 'bg-light-surface-card dark:bg-dark-surface-card border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                        >
                          {fam.hasFullQuestPass
                            ? 'Full Pass'
                            : extraLandsCount > 0
                            ? `${extraLandsCount + 1}/10 Lands`
                            : 'Free Starter'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        <span>
                          {fam.children.length} learner{fam.children.length === 1 ? '' : 's'} ·{' '}
                          {fam.totalStars} stars · {fam.totalBricks} bricks
                        </span>
                        {fam.activeDeviceId && (
                          <span className="inline-flex items-center gap-1 text-light-primary dark:text-dark-primary font-label">
                            <span
                              className="material-symbols-outlined text-[14px]"
                              aria-hidden="true"
                            >
                              lock
                            </span>
                            <span className="truncate max-w-[140px]">
                              {fam.activeDeviceLabel || 'Locked'}
                            </span>
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </section>

          {/* Left Box 2: Learner Profile Box (View, Add & Edit Learner Profiles) */}
          <section
            aria-label="Learner Profile Box"
            className="p-4 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  school
                </span>
                <div className="min-w-0">
                  <h2 className="font-headline text-base text-light-on-surface dark:text-dark-on-surface truncate">
                    Learner Profile{selectedFamily && selectedFamily.children.length !== 1 ? 's' : ''}{' '}
                    {selectedFamily ? `(${selectedFamily.children.length})` : ''}
                  </h2>
                  {selectedFamily && (
                    <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {selectedFamily.email || selectedFamily.displayName || selectedFamily.uid}
                    </p>
                  )}
                </div>
              </div>

              {selectedFamily && (
                <button
                  type="button"
                  onClick={startAddLearner}
                  className="inline-flex items-center gap-1 min-h-[38px] px-3 py-1.5 rounded-lg bg-light-primary-container dark:bg-dark-primary-container border border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-primary-container font-label text-xs shrink-0"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    person_add
                  </span>
                  <span>Add Learner</span>
                </button>
              )}
            </div>

            {!selectedFamily ? (
              <p className="py-4 text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Select a family account above to view or edit their learner profiles.
              </p>
            ) : (
              <>
                {selectedFamily.children.length === 0 ? (
                  <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    No learner profiles saved yet. Click &ldquo;Add Learner&rdquo; to create one.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2">
                    {selectedFamily.children.map((child) => {
                      const childStars =
                        Object.values(child.progress.levelStars).reduce((a, b) => a + b, 0) +
                        Object.values(child.progress.nurseryStars).reduce((a, b) => a + b, 0);
                      const isActiveChild = child.id === selectedFamily.activeChildId;
                      const isEditingThis = editingChildId === child.id;
                      return (
                        <div
                          key={child.id}
                          className={`p-3 rounded-xl border-2 flex items-center justify-between gap-2.5 transition-colors ${
                            isEditingThis
                              ? 'bg-light-primary-container/70 dark:bg-dark-primary-container/70 border-light-primary dark:border-dark-primary'
                              : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-full ${
                                child.avatarColor || 'bg-land-number'
                              } text-white font-headline text-sm flex items-center justify-center shrink-0 border border-white/40`}
                              aria-hidden="true"
                            >
                              {child.name.slice(0, 1).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <p className="font-label text-sm text-light-on-surface dark:text-dark-on-surface truncate">
                                  {child.name}
                                </p>
                                {isActiveChild && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-label bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 border border-emerald-500/40">
                                    Active
                                  </span>
                                )}
                              </div>
                              <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                                {child.ageGroup === 'nursery'
                                  ? 'Age 3–5'
                                  : child.primaryGrade === 1
                                  ? 'Age 5–7'
                                  : child.primaryGrade === 2
                                  ? 'Age 7–8'
                                  : 'Age 8–9'}{' '}
                                · {childStars} stars · {child.progress.collectedBricks.length}{' '}
                                bricks
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => startEditLearner(child)}
                            className={`inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-lg border font-label text-xs shrink-0 ${
                              isEditingThis
                                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge'
                                : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline'
                            }`}
                          >
                            <span
                              className="material-symbols-outlined text-[15px]"
                              aria-hidden="true"
                            >
                              edit
                            </span>
                            <span>{isEditingThis ? 'Editing' : 'Edit'}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Inline Learner Profile Editor Form */}
                {editingChildId && (
                  <form
                    onSubmit={(e) => void handleSaveLearnerProfile(e)}
                    className="p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-col gap-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-headline text-sm text-light-on-surface dark:text-dark-on-surface">
                        {editingChildId === '__new__'
                          ? 'Add New Learner Profile'
                          : 'Edit Learner Profile'}
                      </h3>
                      <button
                        type="button"
                        onClick={() => setEditingChildId(null)}
                        className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant underline"
                      >
                        Close
                      </button>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label
                        htmlFor="admin-edit-learner-name"
                        className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                      >
                        Learner Name
                      </label>
                      <input
                        id="admin-edit-learner-name"
                        type="text"
                        required
                        maxLength={40}
                        disabled={savingLearner}
                        value={draftChildName}
                        onChange={(e) => setDraftChildName(e.target.value)}
                        placeholder="e.g. Neema"
                        className="w-full min-h-[42px] px-3 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="admin-edit-learner-mode"
                          className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                        >
                          Age Group
                        </label>
                        <select
                          id="admin-edit-learner-mode"
                          disabled={savingLearner}
                          value={draftChildAgeGroup}
                          onChange={(e) =>
                            setDraftChildAgeGroup(
                              e.target.value === 'nursery' ? 'nursery' : 'primary'
                            )
                          }
                          className="w-full min-h-[42px] px-2.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-xs sm:text-sm font-label text-light-on-surface dark:text-dark-on-surface"
                        >
                          <option value="primary">Age 5–9</option>
                          <option value="nursery">Age 3–5</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label
                          htmlFor="admin-edit-learner-grade"
                          className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                        >
                          Age Level
                        </label>
                        <select
                          id="admin-edit-learner-grade"
                          disabled={savingLearner || draftChildAgeGroup === 'nursery'}
                          value={draftChildPrimaryGrade}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setDraftChildPrimaryGrade(val === 1 || val === 2 ? val : 3);
                          }}
                          className="w-full min-h-[42px] px-2.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-xs sm:text-sm font-label text-light-on-surface dark:text-dark-on-surface disabled:opacity-50"
                        >
                          <option value={1}>Age 5–7</option>
                          <option value={2}>Age 7–8</option>
                          <option value={3}>Age 8–9</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <span className="font-label text-xs text-light-on-surface dark:text-dark-on-surface">
                        Avatar Badge Color
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {LEARNER_AVATAR_COLORS.map((c) => {
                          const selected = draftChildAvatarColor === c.cls;
                          return (
                            <button
                              key={c.cls}
                              type="button"
                              disabled={savingLearner}
                              onClick={() => setDraftChildAvatarColor(c.cls)}
                              aria-label={`Select ${c.label} badge color`}
                              className={`inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 rounded-lg border text-xs font-label ${
                                selected
                                  ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary text-light-on-surface dark:text-dark-on-surface'
                                  : 'bg-light-surface-card dark:bg-dark-surface-card border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant'
                              }`}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-full ${c.cls} border border-black/20`}
                                aria-hidden="true"
                              />
                              <span>{c.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 pt-1">
                      <label className="flex items-center gap-2 text-xs font-body text-light-on-surface dark:text-dark-on-surface cursor-pointer">
                        <input
                          type="checkbox"
                          disabled={savingLearner}
                          checked={draftChildSetActive}
                          onChange={(e) => setDraftChildSetActive(e.target.checked)}
                          className="w-4 h-4 accent-light-primary dark:accent-dark-primary shrink-0"
                        />
                        <span>Set as active learner for this family account</span>
                      </label>

                      {editingChildId !== '__new__' && (
                        <label className="flex items-center gap-2 text-xs font-body text-rose-700 dark:text-rose-300 cursor-pointer">
                          <input
                            type="checkbox"
                            disabled={savingLearner}
                            checked={draftChildResetProgress}
                            onChange={(e) => setDraftChildResetProgress(e.target.checked)}
                            className="w-4 h-4 accent-rose-600 shrink-0"
                          />
                          <span>Reset this learner&apos;s stars, exams, and castle bricks</span>
                        </label>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      {editingChildId !== '__new__' && selectedFamily.children.length > 1 ? (
                        <button
                          type="button"
                          disabled={
                            savingLearner || deletingLearnerId === editingChildId
                          }
                          onClick={() => {
                            const target = selectedFamily.children.find(
                              (c) => c.id === editingChildId
                            );
                            if (target) void handleDeleteLearnerProfile(target);
                          }}
                          className="inline-flex items-center gap-1 min-h-[40px] px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-400 dark:border-rose-700 text-rose-800 dark:text-rose-200 font-label text-xs disabled:opacity-50"
                        >
                          <span
                            className="material-symbols-outlined text-[16px]"
                            aria-hidden="true"
                          >
                            delete
                          </span>
                          <span>
                            {deletingLearnerId === editingChildId
                              ? 'Removing...'
                              : 'Remove Learner'}
                          </span>
                        </button>
                      ) : (
                        <span />
                      )}

                      <button
                        type="submit"
                        disabled={savingLearner || !draftChildName.trim()}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-1.5 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-xs sm:text-sm disabled:opacity-60"
                      >
                        <span
                          className="material-symbols-outlined text-[16px]"
                          aria-hidden="true"
                        >
                          save
                        </span>
                        <span>
                          {savingLearner
                            ? 'Saving...'
                            : editingChildId === '__new__'
                            ? 'Create Learner'
                            : 'Save Learner Profile'}
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </section>

          {/* Left Box 3: Payment Receipt Box */}
          <section
            aria-label="Payment Receipt Box"
            className="p-4 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary shrink-0"
                  aria-hidden="true"
                >
                  receipt_long
                </span>
                <div className="min-w-0">
                  <h2 className="font-headline text-base text-light-on-surface dark:text-dark-on-surface truncate">
                    Payment Receipts{' '}
                    {selectedFamily ? `(${selectedFamily.receipts.length})` : ''}
                  </h2>
                  {selectedFamily && (
                    <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      {selectedFamily.email || selectedFamily.displayName || selectedFamily.uid}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {!selectedFamily ? (
              <p className="py-4 text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Select a family account above to inspect their payment receipts.
              </p>
            ) : selectedFamily.receipts.length === 0 ? (
              <p className="py-3 text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No Paystack receipts recorded for this family yet.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-light-outline dark:border-dark-outline">
                <table className="w-full text-left text-xs font-body">
                  <thead className="bg-light-surface-container dark:bg-dark-surface-container font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <tr>
                      <th className="px-3 py-2">Pass</th>
                      <th className="px-3 py-2">Amount</th>
                      <th className="px-3 py-2">Channel</th>
                      <th className="px-3 py-2">Mode</th>
                      <th className="px-3 py-2">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline dark:divide-dark-outline">
                    {selectedFamily.receipts.map((receipt) => (
                      <tr key={receipt.reference}>
                        <td className="px-3 py-2 font-label text-light-on-surface dark:text-dark-on-surface">
                          {receipt.passName}
                        </td>
                        <td className="px-3 py-2 tabular-nums">
                          ₦{receipt.amountNaira.toLocaleString('en-NG')}
                        </td>
                        <td className="px-3 py-2 capitalize">{receipt.channel}</td>
                        <td className="px-3 py-2 uppercase">{receipt.mode}</td>
                        <td className="px-3 py-2 font-mono text-[11px]">{receipt.reference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {/* Right: Selected Family Inspector (Account Header, Device Access, Pass Entitlements) */}
        <section className="lg:col-span-7 p-4 sm:p-5 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-5">
          {!selectedFamily ? (
            <div className="py-12 text-center text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Select a family account on the left to inspect learners, manage unlocked passes, add a
              device, or unlock a device.
            </div>
          ) : (
            <>
              {/* Account Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b border-light-outline dark:border-dark-outline">
                <div className="min-w-0 flex flex-col gap-1">
                  <h2 className="font-headline text-lg sm:text-headline-md text-light-on-surface dark:text-dark-on-surface break-words">
                    {selectedFamily.email || selectedFamily.displayName || selectedFamily.uid}
                  </h2>
                  <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    UID: <span className="font-mono">{selectedFamily.uid}</span> · Updated:{' '}
                    {formatShortDate(selectedFamily.updatedAtIso)}
                  </p>
                </div>

                {selectedFamily.activeDeviceId ? (
                  <button
                    type="button"
                    onClick={() => void handleReleaseLock()}
                    disabled={releasingDevice}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container font-label text-xs sm:text-sm shrink-0 disabled:opacity-60"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      lock_open
                    </span>
                    <span>
                      {releasingDevice
                        ? 'Unlocking...'
                        : `Unlock Device (${selectedFamily.activeDeviceLabel || 'Device'})`}
                    </span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      lock_open
                    </span>
                    <span>Device Unlocked</span>
                  </span>
                )}
              </div>

              {/* Device Management: Add Device & Unlock Device */}
              <div className="p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary"
                      aria-hidden="true"
                    >
                      devices
                    </span>
                    <div>
                      <h3 className="font-headline text-base text-light-on-surface dark:text-dark-on-surface">
                        Device Access (Add or Unlock Device)
                      </h3>
                      <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {selectedFamily.activeDeviceId ? (
                          <>
                            Currently locked to{' '}
                            <strong className="text-light-on-surface dark:text-dark-on-surface">
                              {selectedFamily.activeDeviceLabel || 'Registered Device'}
                            </strong>{' '}
                            (<span className="font-mono">{selectedFamily.activeDeviceId}</span>)
                          </>
                        ) : (
                          'Unlocked — the next device to sign in will claim the active session, or you can pre-assign a device below.'
                        )}
                      </p>
                    </div>
                  </div>

                  {selectedFamily.activeDeviceId && (
                    <button
                      type="button"
                      onClick={() => void handleReleaseLock()}
                      disabled={releasingDevice}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface font-label text-xs shrink-0 disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        phonelink_erase
                      </span>
                      <span>{releasingDevice ? 'Unlocking...' : 'Unlock Device'}</span>
                    </button>
                  )}
                </div>

                <form
                  onSubmit={(e) => void handleAssignDevice(e)}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end pt-1"
                >
                  <div className="sm:col-span-5 flex flex-col gap-1">
                    <label
                      htmlFor="admin-device-label"
                      className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                    >
                      Device Name / Label
                    </label>
                    <input
                      id="admin-device-label"
                      type="text"
                      maxLength={64}
                      disabled={assigningDevice}
                      value={draftDeviceLabel}
                      onChange={(e) => setDraftDeviceLabel(e.target.value)}
                      placeholder="e.g. Living Room iPad"
                      className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                    />
                  </div>

                  <div className="sm:col-span-4 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-1">
                      <label
                        htmlFor="admin-device-id"
                        className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                      >
                        Device ID
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={assigningDevice}
                          onClick={() => {
                            setDraftDeviceId(generateRandomDeviceId());
                            if (!draftDeviceLabel.trim()) {
                              setDraftDeviceLabel('Family Tablet');
                            }
                          }}
                          className="text-[11px] font-label text-light-primary dark:text-dark-primary underline"
                        >
                          Generate ID
                        </button>
                        <button
                          type="button"
                          disabled={assigningDevice}
                          onClick={() => {
                            setDraftDeviceId(getOrCreateDeviceId());
                            setDraftDeviceLabel(getDeviceLabel());
                          }}
                          className="text-[11px] font-label text-light-primary dark:text-dark-primary underline"
                        >
                          This Browser
                        </button>
                      </div>
                    </div>
                    <input
                      id="admin-device-id"
                      type="text"
                      required
                      maxLength={64}
                      disabled={assigningDevice}
                      value={draftDeviceId}
                      onChange={(e) => setDraftDeviceId(e.target.value)}
                      placeholder="e.g. dev-a1b2c3d4"
                      className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-sm font-mono text-light-on-surface dark:text-dark-on-surface"
                    />
                  </div>

                  <div className="sm:col-span-3">
                    <button
                      type="submit"
                      disabled={assigningDevice || !draftDeviceId.trim()}
                      className="w-full inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-xs sm:text-sm disabled:opacity-60"
                    >
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        add_to_home_screen
                      </span>
                      <span>
                        {assigningDevice
                          ? 'Saving...'
                          : selectedFamily.activeDeviceId
                          ? 'Update Device'
                          : 'Add Device'}
                      </span>
                    </button>
                  </div>
                </form>
              </div>

              {/* Pass Entitlements Editor */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-headline text-base text-light-on-surface dark:text-dark-on-surface">
                    Pass Entitlements
                  </h3>
                  <span className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Number Village is always unlocked free
                  </span>
                </div>

                <label className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline cursor-pointer min-h-[52px]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className="material-symbols-outlined text-[22px] text-light-gold dark:text-dark-gold shrink-0"
                      aria-hidden="true"
                    >
                      workspace_premium
                    </span>
                    <div className="min-w-0">
                      <p className="font-label text-sm text-light-on-surface dark:text-dark-on-surface">
                        Full Quest Pass (All 10 Lands Forever)
                      </p>
                      <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        Unlocks every Age 5–9 land and exam permanently
                      </p>
                    </div>
                  </div>
                  <input
                    type="checkbox"
                    checked={draftFullPass}
                    onChange={(e) => setDraftFullPass(e.target.checked)}
                    className="w-5 h-5 accent-light-primary dark:accent-dark-primary shrink-0"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {PAID_LANDS.map((land) => {
                    const checked = draftFullPass || draftLandIds.includes(land.id);
                    return (
                      <label
                        key={land.id}
                        className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border text-xs font-label min-h-[44px] ${
                          draftFullPass
                            ? 'opacity-70 bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline'
                            : checked
                            ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary cursor-pointer'
                            : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline cursor-pointer'
                        }`}
                      >
                        <span className="truncate text-light-on-surface dark:text-dark-on-surface">
                          {land.name}
                        </span>
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={draftFullPass}
                          onChange={() => toggleDraftLand(land.id as PaidLandId)}
                          className="w-4 h-4 accent-light-primary dark:accent-dark-primary shrink-0"
                        />
                      </label>
                    );
                  })}
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => void handleSavePasses()}
                    disabled={savingPasses}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-sm disabled:opacity-60"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      lock_open
                    </span>
                    <span>{savingPasses ? 'Saving Changes...' : 'Save Pass Changes'}</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </div>

      {/* Add User Modal */}
      {addUserOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && !creatingUser) setAddUserOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-add-user-title"
            className="w-full max-w-lg max-h-[90dvh] overflow-y-auto my-auto p-5 sm:p-6 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="admin-add-user-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Add Family User
                </h2>
                <p className="text-xs sm:text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Create a verified login account, first learner profile, and starting land passes.
                </p>
              </div>
              <button
                type="button"
                disabled={creatingUser}
                onClick={() => setAddUserOpen(false)}
                aria-label="Close Add Family User dialog"
                className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center shrink-0 disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={(e) => void handleCreateUser(e)} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-name"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Parent / Guardian Name
                  </label>
                  <input
                    id="admin-new-name"
                    type="text"
                    required
                    maxLength={80}
                    disabled={creatingUser}
                    value={newDisplayName}
                    onChange={(e) => setNewDisplayName(e.target.value)}
                    placeholder="e.g. Mrs. Adeyemi"
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-email"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Parent Email
                  </label>
                  <input
                    id="admin-new-email"
                    type="email"
                    required
                    maxLength={160}
                    disabled={creatingUser}
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="parent@example.com"
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="admin-new-password"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Temporary Password (min 6 characters)
                  </label>
                  <button
                    type="button"
                    disabled={creatingUser}
                    onClick={generateTempPassword}
                    className="text-xs font-label text-light-primary dark:text-dark-primary underline"
                  >
                    Generate Password
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    id="admin-new-password"
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    disabled={creatingUser}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="flex-1 min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                  />
                  <button
                    type="button"
                    disabled={creatingUser}
                    onClick={() => setShowNewPassword((prev) => !prev)}
                    aria-label={showNewPassword ? 'Hide password' : 'Show password'}
                    className="min-h-[44px] min-w-[44px] rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface"
                  >
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {showNewPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-light-outline dark:border-dark-outline">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-child"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    First Learner Name
                  </label>
                  <input
                    id="admin-new-child"
                    type="text"
                    required
                    maxLength={40}
                    disabled={creatingUser}
                    value={newChildName}
                    onChange={(e) => setNewChildName(e.target.value)}
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-mode"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Age Group
                  </label>
                  <select
                    id="admin-new-mode"
                    disabled={creatingUser}
                    value={newAgeGroup}
                    onChange={(e) =>
                      setNewAgeGroup(e.target.value === 'nursery' ? 'nursery' : 'primary')
                    }
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-label text-light-on-surface dark:text-dark-on-surface"
                  >
                    <option value="primary">Age 5–9</option>
                    <option value="nursery">Age 3–5</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-grade"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Age Level
                  </label>
                  <select
                    id="admin-new-grade"
                    disabled={creatingUser || newAgeGroup === 'nursery'}
                    value={newPrimaryGrade}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setNewPrimaryGrade(val === 1 || val === 2 ? val : 3);
                    }}
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-label text-light-on-surface dark:text-dark-on-surface disabled:opacity-50"
                  >
                    <option value={1}>Age 5–7</option>
                    <option value={2}>Age 7–8</option>
                    <option value={3}>Age 8–9</option>
                  </select>
                </div>
              </div>

              {/* Optional Device Assignment on User Creation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-light-outline dark:border-dark-outline">
                <div className="flex flex-col gap-1">
                  <label
                    htmlFor="admin-new-device-label"
                    className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                  >
                    Register Device Name (Optional)
                  </label>
                  <input
                    id="admin-new-device-label"
                    type="text"
                    maxLength={64}
                    disabled={creatingUser}
                    value={newDeviceLabel}
                    onChange={(e) => setNewDeviceLabel(e.target.value)}
                    placeholder="e.g. Home Tablet"
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-body text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="admin-new-device-id"
                      className="font-label text-xs text-light-on-surface dark:text-dark-on-surface"
                    >
                      Register Device ID (Optional)
                    </label>
                    <button
                      type="button"
                      disabled={creatingUser}
                      onClick={() => {
                        setNewDeviceId(generateRandomDeviceId());
                        if (!newDeviceLabel.trim()) {
                          setNewDeviceLabel('Home Tablet');
                        }
                      }}
                      className="text-xs font-label text-light-primary dark:text-dark-primary underline"
                    >
                      Generate ID
                    </button>
                  </div>
                  <input
                    id="admin-new-device-id"
                    type="text"
                    maxLength={64}
                    disabled={creatingUser}
                    value={newDeviceId}
                    onChange={(e) => setNewDeviceId(e.target.value)}
                    placeholder="Leave blank to unlock for first login"
                    className="w-full min-h-[44px] px-3 rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-sm font-mono text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
              </div>

              {/* Initial Passes */}
              <div className="flex flex-col gap-2 pt-1 border-t border-light-outline dark:border-dark-outline">
                <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline cursor-pointer min-h-[44px]">
                  <span className="font-label text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface">
                    Grant Full Quest Pass (All 10 Lands Forever)
                  </span>
                  <input
                    type="checkbox"
                    disabled={creatingUser}
                    checked={newFullPass}
                    onChange={(e) => setNewFullPass(e.target.checked)}
                    className="w-4 h-4 accent-light-primary dark:accent-dark-primary shrink-0"
                  />
                </label>

                {!newFullPass && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                    {PAID_LANDS.map((land) => {
                      const checked = newLandIds.includes(land.id);
                      return (
                        <label
                          key={land.id}
                          className={`flex items-center justify-between gap-1.5 p-2 rounded-lg border text-xs font-label cursor-pointer min-h-[40px] ${
                            checked
                              ? 'bg-light-primary-container dark:bg-dark-primary-container border-light-primary dark:border-dark-primary'
                              : 'bg-light-surface-container dark:bg-dark-surface-container border-light-outline dark:border-dark-outline'
                          }`}
                        >
                          <span className="truncate text-light-on-surface dark:text-dark-on-surface">
                            {land.name}
                          </span>
                          <input
                            type="checkbox"
                            disabled={creatingUser}
                            checked={checked}
                            onChange={() => toggleNewUserLand(land.id as PaidLandId)}
                            className="w-4 h-4 accent-light-primary dark:accent-dark-primary shrink-0"
                          />
                        </label>
                      );
                    })}
                  </div>
                )}

                <label className="flex items-center gap-2.5 text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    disabled={creatingUser}
                    checked={newSendVerification}
                    onChange={(e) => setNewSendVerification(e.target.checked)}
                    className="w-4 h-4 accent-light-primary dark:accent-dark-primary shrink-0"
                  />
                  <span>Send email verification link to parent</span>
                </label>
              </div>

              {createUserError && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-400 dark:border-rose-700 text-rose-900 dark:text-rose-100 text-xs sm:text-sm font-body"
                >
                  {createUserError}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  disabled={creatingUser}
                  onClick={() => setAddUserOpen(false)}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline font-label text-sm text-light-on-surface dark:text-dark-on-surface disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creatingUser}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-sm disabled:opacity-60"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    person_add
                  </span>
                  <span>{creatingUser ? 'Creating User...' : 'Create User'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
