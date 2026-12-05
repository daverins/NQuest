import React from 'react';
import { LAND_COLOR_THEMES } from '../data/curriculum';
import {
  PRIMARY_GRADE_META,
  getCompletedLevelsCountForGrade,
  getExamKey,
  getHighestUnlockedLevelForGrade,
  getLandStarsForGrade,
  getLevelKey,
} from '../data/primaryGradesCurriculum';
import type { MathsLand, PrimaryGrade, QuestProgress } from '../types/quest';
import { LandCardArtwork } from './LandCardArtwork';
import { MimiButterfly } from './MimiButterfly';

interface LandLevelsScreenProps {
  land: MathsLand;
  primaryGrade: PrimaryGrade;
  progress: QuestProgress;
  onBackToLands: () => void;
  onPlayLevel: (levelNumber: number) => void;
  onStartExam: () => void;
}

export const LandLevelsScreen: React.FC<LandLevelsScreenProps> = ({
  land,
  primaryGrade,
  progress,
  onBackToLands,
  onPlayLevel,
  onStartExam,
}) => {
  const gradeMeta = PRIMARY_GRADE_META[primaryGrade];
  const completedCount = getCompletedLevelsCountForGrade(land, progress.levelStars, primaryGrade);
  const landStars = getLandStarsForGrade(land, progress.levelStars, primaryGrade);
  const highestUnlocked = getHighestUnlockedLevelForGrade(
    land,
    progress.levelStars,
    primaryGrade
  );
  const examUnlocked = completedCount === 5;
  const examPassed = Boolean(progress.examPassed[getExamKey(land.id, primaryGrade)]);
  const theme = LAND_COLOR_THEMES[land.id] ?? LAND_COLOR_THEMES.number;

  const mimiBubbleText = examPassed
    ? `Amazing! You finished all 5 ${gradeMeta.label} levels and passed the ${land.name} Exam. Replay any level anytime!`
    : examUnlocked
    ? `All 5 ${gradeMeta.label} levels are done! Tap Start Land Exam below to win the golden bonus brick!`
    : completedCount === 0
    ? `Welcome to ${gradeMeta.label} ${land.name}! Start with Level 1 to earn your first stars and a new brick.`
    : `You are doing great! Finish ${
        highestUnlocked < 4
          ? `Levels ${highestUnlocked} to 5`
          : highestUnlocked === 4
          ? 'Level 4 and Level 5'
          : 'Level 5'
      } to unlock the Land Exam.`;

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-lg">
      {/* Contextual Back Row */}
      <div className="flex items-center justify-between gap-gutter-sm">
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
      </div>

      {/* Land Hero Header Card */}
      <section
        aria-label={`${land.name} overview`}
        className={`relative overflow-hidden p-gutter-lg rounded-xl border-2 flex flex-col gap-gutter-md ${theme.cardBgClass} ${theme.cardBorderClass}`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <LandCardArtwork landId={land.id} />
          <div className={`absolute inset-0 ${theme.scrimClass}`} />
        </div>

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="relative shrink-0">
              <div
                className={`w-14 h-14 rounded-xl ${land.bgColorClass} text-white flex items-center justify-center`}
              >
                <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                  {land.icon}
                </span>
              </div>
              <span
                className={`absolute -top-2 -left-2 min-w-[24px] h-6 px-1.5 rounded-md ${land.bgColorClass} text-white border-2 border-white dark:border-dark-surface-card font-display text-xs flex items-center justify-center tabular-nums`}
              >
                {land.order}
              </span>
            </div>
            <div>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md ${land.bgColorClass} text-white font-label text-xs tracking-wide mb-1`}
              >
                {gradeMeta.label} • Land {land.order} of 10
              </span>
              <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
                {land.name}
              </h1>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {land.subtitle}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 rounded-full bg-light-surface-container/95 dark:bg-dark-surface-container/95 border-2 border-light-outline dark:border-dark-outline">
            <span
              className="material-symbols-outlined text-[20px] text-light-gold dark:text-dark-gold"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {landStars} / 15 stars
            </span>
          </div>
        </div>

        {/* Speech Bubble */}
        <div className="relative z-10 flex items-start gap-gutter-sm">
          <div className="w-11 h-11 rounded-full bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary flex items-center justify-center shrink-0">
            <MimiButterfly className="w-7 h-7" />
          </div>
          <div className="p-gutter-md rounded-xl rounded-tl-sm bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex-1">
            <p className="text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              {mimiBubbleText}
            </p>
          </div>
        </div>
      </section>

      {/* 5 Levels List */}
      <section aria-labelledby="levels-heading" className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2
            id="levels-heading"
            className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
          >
            5 Levels
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {completedCount} of 5 done
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
          {land.levels.map((level) => {
            const stars =
              progress.levelStars[getLevelKey(land.id, level.levelNumber, primaryGrade)] ?? 0;
            const isDone = stars > 0;
            const isActive = !isDone && level.levelNumber === highestUnlocked;
            const isFullWidthLast = level.levelNumber === 5;

            if (isDone) {
              return (
                <button
                  key={level.levelNumber}
                  type="button"
                  onClick={() => onPlayLevel(level.levelNumber)}
                  className={`${
                    isFullWidthLast ? 'md:col-span-2' : ''
                  } h-full flex items-center justify-between gap-2.5 sm:gap-gutter-md p-gutter-md min-h-[80px] rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline border-b-4 text-left hover:border-light-primary dark:hover:border-dark-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold transition-transform duration-button-press active:translate-y-0.5`}
                >
                  <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-success text-on-success flex items-center justify-center font-headline text-headline-md tabular-nums shrink-0">
                      {level.levelNumber}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {level.title}
                      </h3>
                      <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {level.subtitle}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 sm:gap-1 shrink-0" aria-label={`${stars} of 3 stars`}>
                    {[1, 2, 3].map((s) => (
                      <span
                        key={s}
                        className={`material-symbols-outlined text-[20px] sm:text-[24px] ${
                          s <= stars
                            ? 'text-light-gold dark:text-dark-gold'
                            : 'text-light-outline dark:text-dark-outline'
                        }`}
                        style={s <= stars ? { fontVariationSettings: "'FILL' 1" } : undefined}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                </button>
              );
            }

            if (isActive) {
              return (
                <div
                  key={level.levelNumber}
                  className={`${
                    isFullWidthLast ? 'md:col-span-2' : ''
                  } h-full flex flex-col justify-between gap-gutter-md p-gutter-md rounded-xl bg-light-primary-container dark:bg-dark-primary-container border-2 border-light-primary dark:border-dark-primary border-b-4`}
                >
                    <div className="flex items-center justify-between gap-2.5 sm:gap-gutter-md">
                    <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center font-headline text-headline-md tabular-nums shrink-0">
                        {level.levelNumber}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                          {level.title}
                        </h3>
                        <p className="text-body-md text-light-on-primary-container dark:text-dark-on-primary-container">
                          {level.subtitle}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 sm:gap-1 shrink-0" aria-label="0 of 3 stars">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className="material-symbols-outlined text-[20px] sm:text-[24px] text-light-outline dark:text-dark-outline"
                          aria-hidden="true"
                        >
                          star
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onPlayLevel(level.levelNumber)}
                    className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
                  >
                    <span
                      className="material-symbols-outlined text-[22px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      play_arrow
                    </span>
                    <span>Play Level {level.levelNumber}</span>
                  </button>
                </div>
              );
            }

            return (
              <div
                key={level.levelNumber}
                aria-disabled="true"
                className={`${
                  isFullWidthLast ? 'md:col-span-2' : ''
                  } flex items-center justify-between gap-2.5 sm:gap-gutter-md p-gutter-md min-h-[80px] rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline`}
              >
                <div className="flex items-center gap-gutter-sm sm:gap-gutter-md min-w-0">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-md bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      lock
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {level.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Finish Level {level.levelNumber - 1} to unlock
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 sm:gap-1 shrink-0" aria-label="0 of 3 stars">
                  {[1, 2, 3].map((s) => (
                    <span
                      key={s}
                      className="material-symbols-outlined text-[20px] sm:text-[24px] text-light-outline dark:text-dark-outline"
                      aria-hidden="true"
                    >
                      star
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Land Exam Reward Card */}
      <section
        aria-label="Land Exam"
        className="p-gutter-lg rounded-xl bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
      >
        <div className="flex items-center gap-gutter-md">
          <div className="w-12 h-12 rounded-lg bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold flex items-center justify-center shrink-0">
            <span
              className="material-symbols-outlined text-[28px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              emoji_events
            </span>
          </div>
          <div>
            <h2 className="font-headline text-headline-md text-light-on-gold-container dark:text-dark-on-gold-container">
              {land.name} Exam
            </h2>
            <p className="text-body-md text-light-on-gold-container dark:text-dark-on-gold-container">
              {examPassed
                ? 'Passed! Golden bonus brick added to your tower.'
                : examUnlocked
                ? 'All 5 levels done! Take the exam to win the bonus brick.'
                : 'Finish all 5 levels to win the bonus brick!'}
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!examUnlocked}
          onClick={onStartExam}
          className={`inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold border-2 border-gold-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary whitespace-nowrap shrink-0 ${
            examUnlocked
              ? 'active:translate-y-0.5 active:border-b-2'
              : 'opacity-70 cursor-not-allowed'
          }`}
        >
          <span
            className="material-symbols-outlined text-[22px]"
            style={examUnlocked ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            {examUnlocked ? 'emoji_events' : 'lock'}
          </span>
          <span>
            {!examUnlocked ? 'Locked' : examPassed ? 'Replay Exam' : 'Start Exam'}
          </span>
        </button>
      </section>
    </main>
  );
};
