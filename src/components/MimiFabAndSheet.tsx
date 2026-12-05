import React, { useEffect, useRef } from 'react';
import { MimiButterfly } from './MimiButterfly';

interface MimiFabAndSheetProps {
  isOpen: boolean;
  title: string;
  message: string;
  onOpen: () => void;
  onClose: () => void;
}

export const MimiFabAndSheet: React.FC<MimiFabAndSheetProps> = ({
  isOpen,
  title,
  message,
  onOpen,
  onClose,
}) => {
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && sheetRef.current) {
        const focusable = sheetRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first || !sheetRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last || !sheetRef.current.contains(document.activeElement)) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 print:hidden">
        <button
          id="mimi-fab"
          type="button"
          aria-haspopup="dialog"
          aria-controls="mimi-sheet"
          aria-expanded={isOpen}
          onClick={onOpen}
          className="inline-flex items-center gap-gutter-sm min-h-[48px] px-gutter-md py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold shadow-md"
        >
          <MimiButterfly
            className="w-8 h-8 shrink-0 drop-shadow-[0_0_2px_rgba(255,255,255,0.85)]"
            withAntennae
            flap
          />
          <span>Ask Mimi</span>
        </button>
      </div>

      {isOpen && (
        <div
          id="mimi-sheet-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-black/60 flex items-end justify-center p-gutter-sm pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <div
            ref={sheetRef}
            id="mimi-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            className="w-full max-w-lg max-h-[85dvh] overflow-y-auto p-gutter-lg rounded-t-xl rounded-b-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md"
          >
            <div className="w-12 h-1.5 rounded-full bg-light-outline dark:bg-dark-outline mx-auto" aria-hidden="true" />
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-[24px] text-light-primary dark:text-dark-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  lightbulb
                </span>
                <h2
                  id="sheet-title"
                  className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
                >
                  {title}
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                id="close-sheet"
                type="button"
                onClick={onClose}
                aria-label="Close Mimi's tip"
                className="w-12 h-12 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface flex items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              >
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p
              className="text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty"
            >
              {message}
            </p>
            <button
              id="sheet-ok"
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
            >
              <span>Got it!</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
