import React, { useEffect, useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, isInIframe, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  useEffect(() => {
    if (!showGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showGuide]);

  if (isInstalled) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Install Neema's Maths Quest app for offline play"
        title="Install app to home screen or desktop"
        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-2.5 sm:px-3.5 py-1.5 rounded-full border-2 font-label text-xs sm:text-label-md transition-transform active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold ${
          isInstallable
            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge'
            : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-light-primary dark:border-dark-primary'
        }`}
      >
        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
          {isIOS ? 'ios_share' : 'install_mobile'}
        </span>
        <span className="hidden sm:inline">Install App</span>
      </button>

      {showGuide && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuide(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 overflow-y-auto"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-install-title"
            className="w-full max-w-sm max-h-[90dvh] overflow-y-auto my-auto rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline p-5 sm:p-6 shadow-xl flex flex-col gap-3"
          >
            <h3
              id="pwa-install-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {isIOS
                ? 'Install on iPhone or iPad'
                : isInIframe
                ? 'Install Neema’s Maths Quest'
                : 'Install for Offline Play'}
            </h3>

            {isIOS ? (
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                1. Tap the <strong>Share</strong> button in your Safari toolbar.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
                <br />
                3. Tap <strong>Add</strong> to play Ages 3–9 maths offline anytime!
              </p>
            ) : isInIframe ? (
              <>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Browser security blocks app installation inside a preview frame. Open the app in its own browser tab, then tap <strong>Install App</strong> or the install icon in your address bar.
                </p>
                <a
                  href={typeof window !== 'undefined' ? window.location.href : '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setShowGuide(false)}
                  className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge font-label text-label-md inline-flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    open_in_new
                  </span>
                  <span>Open in New Tab to Install</span>
                </a>
              </>
            ) : (
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                1. Look for the <strong>Install</strong> icon in your browser&apos;s address bar (or open your browser menu <strong>⋮</strong>).
                <br />
                2. Choose <strong>Install Neema&apos;s Maths Quest</strong> or <strong>Add to Home Screen</strong> to launch like a native app and play offline!
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full min-h-[44px] rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-md"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
};
