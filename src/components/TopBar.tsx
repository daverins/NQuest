import React from 'react';
import { MimiButterfly } from './MimiButterfly';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  learnerName: string;
  learnerAvatarColor?: string;
  totalStars: number;
  totalBricks: number;
  isDark: boolean;
  soundEnabled: boolean;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenFamilyModal: () => void;
  onGoHome: () => void;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  learnerName,
  learnerAvatarColor = 'bg-land-number',
  totalStars,
  totalBricks,
  isDark,
  soundEnabled,
  onToggleTheme,
  onToggleSound,
  onOpenFamilyModal,
  onGoHome,
  isAdmin = false,
  onOpenAdmin,
}) => {
  const trimmedName = learnerName.trim();
  const isDefaultName =
    !trimmedName ||
    ['friend', 'neema', 'learner', 'user', 'add learner', 'david', 'daverins'].includes(
      trimmedName.toLowerCase()
    );
  const ctaLabel = isDefaultName ? 'Add Learner' : trimmedName;
  const learnerInitial = ctaLabel.slice(0, 1).toUpperCase();

  return (
    <header className="sticky top-0 z-30 pt-[env(safe-area-inset-top)] bg-light-surface-card dark:bg-dark-surface-card border-b-2 border-light-outline dark:border-dark-outline print:hidden">
      <div className="max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-gutter-sm">
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2 sm:gap-gutter-sm min-w-0 flex-1 sm:flex-initial text-left rounded-md min-h-[44px] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-center shrink-0 shadow-xs">
            <MimiButterfly className="w-8 h-8 sm:w-9 sm:h-9" withAntennae flap />
          </div>
          <span className="font-headline text-base sm:text-headline-md text-light-on-surface dark:text-dark-on-surface truncate">
            Neema&apos;s Quest
          </span>
        </button>

        <div className="flex items-center gap-1.5 sm:gap-gutter-sm shrink-0">
          <PWAInstallButton />

          {isAdmin && onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              aria-label="Open Admin Dashboard"
              title="Admin Dashboard"
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 py-1 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container border-2 border-light-secondary dark:border-dark-secondary text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-xs hover:opacity-95 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                admin_panel_settings
              </span>
              <span className="hidden sm:inline">Admin</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenFamilyModal}
            aria-label={`Learner profiles (${ctaLabel})`}
            title="Switch or edit learner profile"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface hover:border-light-primary dark:hover:border-dark-primary transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold whitespace-nowrap shrink-0"
          >
            <span
              className={`w-6 h-6 rounded-full ${learnerAvatarColor} text-white text-xs font-display flex items-center justify-center shrink-0 border border-white/80`}
              aria-hidden="true"
            >
              {learnerInitial}
            </span>
            <span className="font-label text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface max-w-[128px] truncate">
              {ctaLabel}
            </span>
            <span
              className="material-symbols-outlined text-[16px] text-light-on-surface-variant dark:text-dark-on-surface-variant"
              aria-hidden="true"
            >
              edit
            </span>
          </button>

          <div
            className="inline-flex items-center gap-1 min-h-[44px] px-2.5 sm:px-3 py-1 rounded-full bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container"
            aria-label={`${totalStars} stars earned`}
          >
            <span
              className="material-symbols-outlined text-[18px] sm:text-[20px] text-light-gold dark:text-dark-gold"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
            <span className="font-label text-sm sm:text-label-md tabular-nums">
              {totalStars}
            </span>
          </div>

          <div
            className="hidden md:inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary text-light-on-primary-container dark:text-dark-on-primary-container"
            aria-label={`${totalBricks} bricks collected`}
          >
            <span
              className="material-symbols-outlined text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              view_module
            </span>
            <span className="font-label text-label-md tabular-nums">
              {totalBricks}
            </span>
          </div>

          <button
            id="sound-toggle"
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Sound on' : 'Sound muted'}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface flex items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold transition-transform duration-button-press ease-button-press active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]" aria-hidden="true">
              {soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>

          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label="Switch light or dark theme"
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface flex items-center justify-center focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold transition-transform duration-button-press ease-button-press active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px] sm:text-[22px]" aria-hidden="true">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
