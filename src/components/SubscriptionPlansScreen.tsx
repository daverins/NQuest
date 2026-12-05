import React, { useEffect, useMemo, useState } from 'react';
import {
  FULL_QUEST_PRICE_NAIRA,
  MATHS_LANDS,
  getLockedLands,
  isFullQuestActive,
} from '../data/curriculum';
import type { PaidLandId, PassType, PaymentReceipt, QuestProgress } from '../types/quest';
import {
  fetchPaystackConfig,
  type PaystackConfigResponse,
  restorePaystackPurchases,
  verifyPaystackTransaction,
} from '../utils/paystack';
import { MimiButterfly } from './MimiButterfly';
import { PaystackCheckoutModal } from './PaystackCheckoutModal';

interface SubscriptionPlansScreenProps {
  learnerName?: string;
  progress: QuestProgress;
  preselectedLandId?: PaidLandId;
  onPlayStarterLand?: () => void;
  onPaymentVerified: (receipt: PaymentReceipt) => void;
  onResetProgress?: () => void;
  onBackToLands: () => void;
}

interface ActiveCheckoutState {
  passType: PassType;
  amountNaira: number;
  creditNaira: number;
}

export const SubscriptionPlansScreen: React.FC<SubscriptionPlansScreenProps> = ({
  learnerName = 'Friend',
  progress,
  preselectedLandId,
  onPaymentVerified,
  onBackToLands,
}) => {
  const lockedLands = useMemo(() => getLockedLands(progress), [progress]);
  const unlockedCount = MATHS_LANDS.length - lockedLands.length;
  const fullQuestActive = useMemo(() => isFullQuestActive(progress), [progress]);
  const allLandsUnlocked = fullQuestActive || lockedLands.length === 0;

  const preselectedLand = useMemo(
    () =>
      preselectedLandId
        ? MATHS_LANDS.find((land) => land.id === preselectedLandId)
        : undefined,
    [preselectedLandId]
  );

  const latestEmail =
    progress.paymentReceipts[progress.paymentReceipts.length - 1]?.email ?? '';

  const [statusBanner, setStatusBanner] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);
  const [activeCheckout, setActiveCheckout] = useState<ActiveCheckoutState | null>(null);
  const [paystackConfig, setPaystackConfig] = useState<PaystackConfigResponse | null>(null);
  const [verifyingRedirect, setVerifyingRedirect] = useState(false);

  const [restoreInput, setRestoreInput] = useState(latestEmail);
  const [restoringPurchase, setRestoringPurchase] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchPaystackConfig()
      .then((cfg) => {
        if (!cancelled) setPaystackConfig(cfg);
      })
      .catch(() => {
        // Handled gracefully inside modal if backend is unreachable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Automatically verify if Paystack redirected back with ?reference=... or ?trxref=...
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('reference') || params.get('trxref');
    if (!ref) return;

    const cleanUrl = `${window.location.pathname}${window.location.hash || '#/plans'}`;
    window.history.replaceState(null, '', cleanUrl);

    if (progress.paymentReceipts.some((r) => r.reference === ref)) return;

    let cancelled = false;
    setVerifyingRedirect(true);
    verifyPaystackTransaction(ref)
      .then((receipt) => {
        if (cancelled) return;
        onPaymentVerified(receipt);
        setStatusBanner({
          tone: 'success',
          text: `${receipt.passName} unlocked forever! Paystack payment ${receipt.reference} confirmed.`,
        });
      })
      .catch((err) => {
        if (cancelled) return;
        setStatusBanner({
          tone: 'error',
          text:
            err instanceof Error
              ? err.message
              : 'Could not verify your Paystack redirect reference.',
        });
      })
      .finally(() => {
        if (!cancelled) setVerifyingRedirect(false);
      });

    return () => {
      cancelled = true;
    };
  }, [onPaymentVerified, progress.paymentReceipts]);

  const handleVerifiedFromModal = (receipt: PaymentReceipt) => {
    setActiveCheckout(null);
    onPaymentVerified(receipt);
    setStatusBanner({
      tone: 'success',
      text: `${receipt.passName} unlocked forever! Paystack payment verified (Ref: ${receipt.reference}).`,
    });
  };

  const handleOpenFullQuestCheckout = () => {
    if (allLandsUnlocked) return;
    setActiveCheckout({
      passType: 'full_quest',
      amountNaira: FULL_QUEST_PRICE_NAIRA,
      creditNaira: 0,
    });
  };

  const handleRestorePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = restoreInput.trim();
    if (!cleaned) {
      setStatusBanner({
        tone: 'error',
        text: 'Please enter the email address or Paystack receipt reference used when you paid.',
      });
      return;
    }

    setRestoringPurchase(true);
    setStatusBanner(null);
    try {
      const result = await restorePaystackPurchases(cleaned);
      for (const receipt of result.receipts) {
        onPaymentVerified({
          ...receipt,
          learnerName: receipt.learnerName || result.learnerName,
        });
      }
      const names = result.receipts.map((r) => r.passName).join(', ');
      setStatusBanner({
        tone: 'success',
        text: `Restored ${result.receipts.length} Paystack ${
          result.receipts.length === 1 ? 'pass' : 'passes'
        } (${names})! Ready to play immediately.`,
      });
    } catch (err) {
      setStatusBanner({
        tone: 'error',
        text:
          err instanceof Error
            ? err.message
            : 'Could not restore passes for that email or receipt reference.',
      });
    } finally {
      setRestoringPurchase(false);
    }
  };

  return (
    <main className="flex-1 w-full max-w-3xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-lg">
      {/* Contextual Back Row */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onBackToLands}
          className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-2.5 rounded-md bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Lands</span>
        </button>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
            <span
              className="material-symbols-outlined text-[18px] text-success"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              lock_open
            </span>
            <span>{unlockedCount} / 10 lands unlocked</span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span
              className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              verified_user
            </span>
            <span>Secured by Paystack</span>
          </div>
        </div>
      </div>

      {/* Page Header + Mimi Greeting */}
      <section aria-label="Payment plan header" className="flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <div className="w-14 h-14 rounded-full bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-on-surface dark:border-dark-outline flex items-center justify-center shrink-0">
            <MimiButterfly className="w-9 h-9" withAntennae />
          </div>
          <div>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              Unlock All 10 Maths Lands
            </h1>
            <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              One simple one-time payment unlocks every Maths Land, level, and exam forever!
            </p>
          </div>
        </div>

        {verifyingRedirect && (
          <div
            role="status"
            aria-live="polite"
            className="p-gutter-md rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[24px] animate-spin shrink-0" aria-hidden="true">
              progress_activity
            </span>
            <span className="text-body-md font-bold">Verifying your Paystack payment...</span>
          </div>
        )}

        {statusBanner && (
          <div
            role="status"
            aria-live="polite"
            className={`p-gutter-md rounded-xl border-2 flex items-center justify-between gap-gutter-md ${
              statusBanner.tone === 'success'
                ? 'bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container border-success'
                : 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container border-error'
            }`}
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-[24px] shrink-0"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                {statusBanner.tone === 'success' ? 'check_circle' : 'error'}
              </span>
              <span className="text-body-md font-bold">
                {statusBanner.text}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Single Payment Plan Card — Full Quest Pass (₦30,000 for all 10 lands) */}
      <section aria-label="Full Quest Pass single payment plan">
        <article
          className={`p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 flex flex-col justify-between gap-gutter-lg ${
            allLandsUnlocked
              ? 'border-success ring-2 ring-success/25'
              : 'border-light-primary dark:border-dark-primary ring-2 ring-light-primary/20 dark:ring-dark-primary/20'
          }`}
        >
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex flex-col gap-1">
                <p className="font-label text-label-md text-light-primary dark:text-dark-primary">
                  Single Payment Plan · One-Time Unlock
                </p>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  Full Quest Pass (All 10 Maths Lands)
                </h2>
              </div>
              <span className="px-3 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container border border-light-primary dark:border-dark-primary font-label text-xs text-light-on-primary-container dark:text-dark-on-primary-container">
                Forever Access
              </span>
            </div>

            <div className="flex items-baseline gap-gutter-xs">
              <span className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                ₦{FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')}
              </span>
              <span className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                once · all 10 lands forever
              </span>
            </div>

            <div className="p-gutter-sm rounded-lg bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-outline dark:border-dark-outline flex items-center gap-gutter-sm">
              <MimiButterfly className="w-8 h-8 shrink-0" />
              <span className="text-body-md font-bold text-light-on-primary-container dark:text-dark-on-primary-container">
                {allLandsUnlocked
                  ? 'All 10 Maths Lands are unlocked forever on this device!'
                  : preselectedLand
                  ? `Unlock ${preselectedLand.name} and all other 9 Maths Lands together with one ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')} payment!`
                  : `Pay ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')} once to unlock all 10 Maths Lands forever!`}
              </span>
            </div>

            <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t-2 border-light-surface-container dark:border-dark-surface-container">
              <li className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-success shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                  All 10 Maths Lands &amp; 50 levels across Age 5–7, Age 7–8 &amp; Age 8–9
                </span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-success shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                  All 5 Age 3–5 early-years playgrounds + all 30 Land Exams &amp; 180 castle bricks
                </span>
              </li>
              <li className="flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[22px] text-success shrink-0"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="text-body-md text-light-on-surface dark:text-dark-on-surface">
                  One-time payment via Paystack — no login or recurring subscription needed
                </span>
              </li>
            </ul>
          </div>

          <button
            type="button"
            disabled={allLandsUnlocked}
            onClick={handleOpenFullQuestCheckout}
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {allLandsUnlocked ? 'check_circle' : 'payments'}
            </span>
            <span>
              {allLandsUnlocked
                ? 'All 10 Maths Lands Unlocked'
                : `Unlock All 10 Maths Lands — ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')}`}
            </span>
          </button>
        </article>
      </section>

      {/* Restore Paid Access Without Login */}
      <section
        aria-labelledby="restore-access-heading"
        className="p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-gutter-sm"
      >
        <div className="flex items-start gap-gutter-sm">
          <div className="w-10 h-10 rounded-lg bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary"
              aria-hidden="true"
            >
              restore
            </span>
          </div>
          <div>
            <h2
              id="restore-access-heading"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Already Paid? Restore Access (No Login Needed)
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Enter the email address or Paystack receipt reference (e.g.{' '}
              <code className="font-mono text-xs">NMQ_...</code>) used during payment to unlock your
              passes on this device immediately.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => void handleRestorePurchase(e)}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm pt-1"
        >
          <input
            type="text"
            value={restoreInput}
            disabled={restoringPurchase}
            onChange={(e) => setRestoreInput(e.target.value)}
            placeholder="Parent email (parent@example.com) or Paystack Ref (NMQ_...)"
            aria-label="Payment email or Paystack receipt reference"
            className="flex-1 min-h-[48px] px-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-body-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold"
          />
          <button
            type="submit"
            disabled={restoringPurchase}
            className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-md transition-transform active:translate-y-0.5 active:border-b-2 disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              {restoringPurchase ? 'progress_activity' : 'lock_open'}
            </span>
            <span>{restoringPurchase ? 'Checking Paystack...' : 'Restore My Access'}</span>
          </button>
        </form>
      </section>

      {/* Paystack Checkout Modal */}
      {activeCheckout && (
        <PaystackCheckoutModal
          passType="full_quest"
          amountNaira={activeCheckout.amountNaira}
          creditNaira={0}
          priorReferences={[]}
          paystackConfigured={paystackConfig?.configured ?? false}
          initialEmail={latestEmail}
          defaultLearnerName={learnerName}
          onClose={() => setActiveCheckout(null)}
          onPaymentVerified={handleVerifiedFromModal}
        />
      )}
    </main>
  );
};
