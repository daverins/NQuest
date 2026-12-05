import React from 'react';
import { PRIMARY_GRADE_META, TOTAL_ALL_GRADES_BRICKS } from '../data/primaryGradesCurriculum';
import type { MathsLand, PrimaryGrade, QuestProgress } from '../types/quest';
import { BrickCastleVisual } from './BrickCastleVisual';
import { MimiButterfly } from './MimiButterfly';
import { NeemaAvatar } from './NeemaAvatar';

interface LevelCompleteScreenProps {
  learnerName?: string;
  primaryGrade?: PrimaryGrade;
  land: MathsLand;
  levelNumber?: number;
  isExam: boolean;
  starsEarned: number;
  brickAwarded: boolean;
  progress: QuestProgress;
  onPrimaryAction: () => void;
  onBackToLand: () => void;
}

export const LevelCompleteScreen: React.FC<LevelCompleteScreenProps> = ({
  learnerName = 'Neema',
  primaryGrade = 3,
  land,
  levelNumber,
  isExam,
  starsEarned,
  brickAwarded,
  progress,
  onPrimaryAction,
  onBackToLand,
}) => {
  const gradeLabel = PRIMARY_GRADE_META[primaryGrade].label;
  const totalBricks = progress.collectedBricks.length;

  const primaryLabel = isExam
    ? 'Back to Lands Map'
    : levelNumber && levelNumber < 5
    ? `Play Level ${levelNumber + 1}`
    : `Take ${land.name} Exam`;

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-lg items-center">
      {/* Celebration Card */}
      <section
        aria-label={isExam ? `${land.name} Exam complete` : `Level ${levelNumber} complete`}
        className="w-full max-w-2xl p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col items-center text-center gap-gutter-md"
      >
        <NeemaAvatar className="w-24 h-24 rounded-full object-cover border-[3px] border-light-gold dark:border-dark-gold shrink-0" />

        {/* 3-Star Reward Row */}
        <div
          className="flex items-center justify-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold"
          aria-label={`${starsEarned} of 3 stars earned`}
        >
          {[1, 2, 3].map((s) => {
            const filled = s <= starsEarned;
            const sizeClass = s === 2 ? 'text-[36px]' : 'text-[32px]';
            return (
              <span
                key={s}
                className={`material-symbols-outlined ${sizeClass} ${
                  filled
                    ? 'text-light-gold dark:text-dark-gold'
                    : 'text-light-outline dark:text-dark-outline'
                }`}
                style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                star
              </span>
            );
          })}
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Well done, {learnerName}!
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {isExam
              ? `You passed the ${land.name} ${gradeLabel} Exam!`
              : `You finished ${gradeLabel} Level ${levelNumber} in ${land.name}.`}
          </p>
        </div>

        {/* Speech Bubble */}
        <div className="w-full flex items-start gap-gutter-sm text-left">
          <div className="w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0">
            <MimiButterfly className="w-7 h-7" />
          </div>
          <div className="p-gutter-md rounded-xl rounded-tl-sm bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex-1">
            <p className="text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              {brickAwarded
                ? isExam
                  ? 'Spot on! You won the golden bonus brick for your castle.'
                  : 'Spot on! You won a new brick for your castle.'
                : 'Great practice! Your Brick Castle is looking strong.'}
            </p>
          </div>
        </div>
      </section>

      {/* Brick Castle Reward Card */}
      <section
        aria-label="Brick castle reward"
        className="w-full max-w-2xl p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex items-center justify-between gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-sm">
          <div className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container border border-success w-fit">
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              {brickAwarded ? 'add_circle' : 'check_circle'}
            </span>
            <span className="font-label text-label-md">
              {brickAwarded
                ? isExam
                  ? '+1 Golden Brick'
                  : '+1 New Brick'
                : isExam
                ? 'Exam Complete'
                : 'Level Complete'}
            </span>
          </div>
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Brick Castle
          </h2>
          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {totalBricks} of {TOTAL_ALL_GRADES_BRICKS} bricks built
          </p>
        </div>

        {/* Visual progressive castle with newest brick highlighted */}
        <BrickCastleVisual
          bricks={progress.collectedBricks}
          highlightNewest={brickAwarded}
          className="w-32 h-28 sm:w-36 sm:h-32 shrink-0"
        />
      </section>

      {/* Action Buttons */}
      <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-gutter-sm">
        <button
          type="button"
          onClick={onPrimaryAction}
          className="flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            {isExam ? 'map' : levelNumber && levelNumber < 5 ? 'play_arrow' : 'emoji_events'}
          </span>
          <span>{primaryLabel}</span>
        </button>

        <button
          type="button"
          onClick={onBackToLand}
          className="flex-1 inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to {land.name}</span>
        </button>
      </div>
    </main>
  );
};
