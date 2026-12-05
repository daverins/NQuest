import React, { useEffect, useRef, useState } from 'react';
import type { MathsLand, PaidLandId, PassType, PaymentReceipt } from '../types/quest';
import {
  initializePaystackTransaction,
  loadPaystackInline,
  verifyPaystackTransaction,
} from '../utils/paystack';

interface PaystackCheckoutModalProps {
  passType: PassType;
  targetLand?: MathsLand;
  amountNaira: number;
  creditNaira?: number;
  priorReferences: string[];
  paystackConfigured: boolean;
  initialEmail?: string;
  defaultLearnerName?: string;
  onClose: () => void;
  onPaymentVerified: (receipt: PaymentReceipt) => void;
}

type CheckoutStep = 'form' | 'initializing' | 'checkout_open' | 'verifying' | 'error';

export const PaystackCheckoutModal: React.FC<PaystackCheckoutModalProps> = ({
  passType,
  targetLand,
  amountNaira,
  creditNaira = 0,
  priorReferences,
  paystackConfigured,
  initialEmail = '',
  defaultLearnerName = 'Neema',
  onClose,
  onPaymentVerified,
}) => {
  const [email, setEmail] = useState(initialEmail);
  const [learnerName, setLearnerName] = useState(defaultLearnerName);
  const [step, setStep] = useState<CheckoutStep>('form');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingReference, setPendingReference] = useState<string | null>(null);
  const [needsKeyConfig, setNeedsKeyConfig] = useState(!paystackConfigured);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const isSingleLand = passType === 'single_land';
  const passTitle =
    isSingleLand && targetLand
      ? `Land Pass: ${targetLand.name}`
      : 'Full Quest Pass (All 10 Lands)';
  const passBillingLine = isSingleLand
    ? 'One-time payment • Keep this land forever'
    : 'One-time payment • Keep all 10 lands forever';
  const passSummary =
    isSingleLand && targetLand
      ? `Unlock ${targetLand.name} forever — 5 levels, Land Exam, 6 castle bricks & Mimi hints.`
      : 'Unlock all 10 Maths Lands forever — 50 levels, 10 Land Exams & 60 castle bricks with no recurring fees.';
  const formattedPrice = `₦${amountNaira.toLocaleString('en-NG')}`;
  const originalPrice = amountNaira + creditNaira;
  const isBusy = step === 'initializing' || step === 'verifying';

  useEffect(() => {
    setNeedsKeyConfig(!paystackConfigured);
  }, [paystackConfigured]);

  useEffect(() => {
    emailInputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isBusy) {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            e.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isBusy, onClose]);

  const runVerification = async (reference: string) => {
    setStep('verifying');
    setErrorMessage(null);
    setPendingReference(reference);
    try {
      const receipt = await verifyPaystackTransaction(reference);
      onPaymentVerified(receipt);
    } catch (err) {
      setStep('error');
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Could not verify your Paystack payment. Please retry verification.'
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedEmail = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanedEmail)) {
      setErrorMessage('Please enter a valid parent or guardian email address for your receipt.');
      return;
    }

    if (isSingleLand && (!targetLand || targetLand.id === 'number')) {
      setErrorMessage('Please pick a locked Maths Land to unlock.');
      return;
    }

    setStep('initializing');
    setErrorMessage(null);
    setNeedsKeyConfig(false);

    try {
      const targetLandId: PaidLandId | undefined =
        isSingleLand && targetLand && targetLand.id !== 'number' ? targetLand.id : undefined;

      const init = await initializePaystackTransaction({
        passType,
        targetLandId,
        email: cleanedEmail,
        learnerName: learnerName.trim() || 'Neema',
        priorReferences: passType === 'full_quest' ? priorReferences : undefined,
      });

      setPendingReference(init.reference);
      const PaystackPop = await loadPaystackInline();

      setStep('checkout_open');
      const popup = new PaystackPop();
      popup.resumeTransaction(init.accessCode, {
        onSuccess: (transaction) => {
          const ref = transaction?.reference || transaction?.trxref || init.reference;
          void runVerification(ref);
        },
        onCancel: () => {
          setStep('form');
          setErrorMessage('Checkout was closed before payment completed. No charge was made.');
        },
        onError: (err) => {
          setStep('error');
          setErrorMessage(
            err?.message || 'Paystack checkout encountered an error. Please try again.'
          );
        },
      });
    } catch (err) {
      const typedErr = err as Error & { code?: string };
      if (typedErr.code === 'PAYSTACK_NOT_CONFIGURED') {
        setNeedsKeyConfig(true);
      }
      setStep('form');
      setErrorMessage(
        typedErr.message || 'Unable to start Paystack checkout right now. Please try again.'
      );
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget && !isBusy) onClose();
      }}
      className="fixed inset-0 z-50 bg-light-on-surface/55 dark:bg-black/65 flex items-center justify-center p-gutter-md overflow-y-auto"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="paystack-modal-title"
        className="w-full max-w-lg max-h-[90dvh] overflow-y-auto p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md my-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <div className="w-11 h-11 rounded-lg bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-[24px] text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                payments
              </span>
            </div>
            <div>
              <h2
                id="paystack-modal-title"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                Paystack Checkout
              </h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Ask Mum or Dad to complete payment
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isBusy}
            onClick={onClose}
            aria-label="Close Paystack checkout"
            className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center disabled:opacity-50 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Pass Summary Box */}
        <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-col gap-1.5">
          <div className="flex items-baseline justify-between gap-gutter-sm">
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {passTitle}
            </span>
            <div className="flex items-baseline gap-2 shrink-0">
              {creditNaira > 0 && (
                <span className="text-body-md line-through text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  ₦{originalPrice.toLocaleString('en-NG')}
                </span>
              )}
              <span className="font-display text-headline-lg text-light-primary dark:text-dark-primary tabular-nums">
                {formattedPrice}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm text-label-md font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
            <span>{passBillingLine}</span>
          </div>

          {creditNaira > 0 && (
            <div className="text-label-md font-label text-success tabular-nums">
              Smart Upgrade Credit: -₦{creditNaira.toLocaleString('en-NG')} applied from previous Land Passes
            </div>
          )}

          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-1">
            {passSummary}
          </p>
        </div>

        {/* Setup Notice if PAYSTACK_SECRET_KEY is not set */}
        {needsKeyConfig && (
          <div className="p-gutter-md rounded-lg bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-[22px] shrink-0 mt-0.5" aria-hidden="true">
              info
            </span>
            <div className="text-body-md">
              <p className="font-bold">Connect your Paystack key to accept payments</p>
              <p className="mt-0.5">
                Add <code className="font-mono text-sm">PAYSTACK_SECRET_KEY</code> (test{' '}
                <code className="font-mono text-sm">sk_test_...</code> or live{' '}
                <code className="font-mono text-sm">sk_live_...</code>) in Settings &rarr; Secrets
                and restart the preview.
              </p>
            </div>
          </div>
        )}

        {/* Verifying State */}
        {step === 'verifying' ? (
          <div className="py-gutter-lg flex flex-col items-center text-center gap-gutter-sm">
            <span
              className="material-symbols-outlined text-[40px] text-light-primary dark:text-dark-primary animate-spin"
              aria-hidden="true"
            >
              progress_activity
            </span>
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Verifying payment with Paystack...
            </p>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Please wait a moment while we confirm your one-time Naira payment securely.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="paystack-email"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Parent / Guardian Email
              </label>
              <input
                ref={emailInputRef}
                id="paystack-email"
                type="email"
                required
                autoComplete="email"
                disabled={isBusy}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="parent@example.com"
                className="w-full min-h-[48px] px-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-body-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              />
              <span className="text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Paystack will send your payment receipt to this email.
              </span>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="paystack-learner"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Learner Name
              </label>
              <input
                id="paystack-learner"
                type="text"
                maxLength={60}
                disabled={isBusy}
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="Neema"
                className="w-full min-h-[48px] px-gutter-md rounded-md bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface text-body-md focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              />
            </div>

            {/* Supported Nigerian Payment Channels */}
            <div className="flex flex-wrap items-center gap-gutter-sm text-label-md font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  credit_card
                </span>
                Card
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  account_balance
                </span>
                Bank Transfer
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  dialpad
                </span>
                USSD
              </span>
              <span aria-hidden="true">•</span>
              <span className="inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  smartphone
                </span>
                Mobile Money
              </span>
            </div>

            {/* Error Notice */}
            {errorMessage && (
              <div
                role="alert"
                className="p-gutter-sm rounded-lg bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container border-2 border-error flex items-start gap-gutter-sm text-body-md font-bold"
              >
                <span className="material-symbols-outlined text-[20px] shrink-0 mt-0.5" aria-hidden="true">
                  error
                </span>
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-gutter-sm pt-1">
              <button
                type="submit"
                disabled={isBusy}
                className="flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press active:translate-y-0.5 active:border-b-2 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  lock
                </span>
                <span>
                  {step === 'initializing'
                    ? 'Starting Paystack...'
                    : `Pay ${formattedPrice} with Paystack`}
                </span>
              </button>

              {step === 'error' && pendingReference && (
                <button
                  type="button"
                  onClick={() => void runVerification(pendingReference)}
                  className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md py-3 rounded-md bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold border-2 border-gold-edge border-b-4 font-label text-label-md transition-transform duration-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-primary"
                >
                  <span>Verify Payment</span>
                </button>
              )}
            </div>

            <p className="text-center text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Secured by Paystack • One-time NGN unlock verified on server
            </p>
          </form>
        )}
      </div>
    </div>
  );
};
