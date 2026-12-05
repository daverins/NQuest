import React, { useState } from 'react';
import {
  FULL_QUEST_PRICE_NAIRA,
  LAND_COLOR_THEMES,
  getLockedLands,
  isLandUnlocked,
} from '../data/curriculum';
import { NURSERY_PLAYGROUNDS } from '../data/nurseryCurriculum';
import {
  PRIMARY_GRADE_META,
  TOTAL_ALL_GRADES_BRICKS,
  getCompletedLevelsCountForGrade,
  getExamKey,
  getHighestUnlockedLevelForGrade,
  getLandStarsForGrade,
  getLandsForPrimaryGrade,
  isGradeAllLandsMastered,
} from '../data/primaryGradesCurriculum';
import type {
  AgeGroup,
  LandId,
  NurseryPlaygroundId,
  PrimaryGrade,
  QuestProgress,
} from '../types/quest';
import { BrickCastleVisual, getCastleStageLabel } from './BrickCastleVisual';
import { LandCardArtwork } from './LandCardArtwork';
import { MimiButterfly } from './MimiButterfly';
import { NeemaAvatar } from './NeemaAvatar';

interface HomeLandsMapProps {
  learnerName: string;
  ageGroup: AgeGroup;
  primaryGrade: PrimaryGrade;
  progress: QuestProgress;
  activeLandId: LandId;
  onSelectMode: (mode: AgeGroup, grade?: PrimaryGrade) => void;
  onSelectLand: (landId: LandId) => void;
  onPlayLevel: (landId: LandId, levelNumber: number) => void;
  onStartExam: (landId: LandId) => void;
  onPlayNursery: (playgroundId: NurseryPlaygroundId) => void;
  onOpenReport: () => void;
  onOpenPlans: () => void;
}

export const HomeLandsMap: React.FC<HomeLandsMapProps> = ({
  learnerName,
  ageGroup,
  primaryGrade,
  progress,
  activeLandId,
  onSelectMode,
  onSelectLand,
  onPlayLevel,
  onStartExam,
  onPlayNursery,
  onOpenReport,
  onOpenPlans,
}) => {
  const [bgImgError, setBgImgError] = useState(false);

  const gradeLands = getLandsForPrimaryGrade(primaryGrade);
  const gradeMeta = PRIMARY_GRADE_META[primaryGrade];
  const lockedLands = getLockedLands(progress);
  const requestedLand =
    gradeLands.find((l) => l.id === activeLandId) ?? gradeLands[0];
  const activeLand = isLandUnlocked(requestedLand.id, progress)
    ? requestedLand
    : gradeLands.find(
        (l) =>
          isLandUnlocked(l.id, progress) &&
          (getCompletedLevelsCountForGrade(l, progress.levelStars, primaryGrade) < 5 ||
            !progress.examPassed[getExamKey(l.id, primaryGrade)])
      ) ?? gradeLands[0];

  const nextLevel = getHighestUnlockedLevelForGrade(activeLand, progress.levelStars, primaryGrade);
  const completedInActive = getCompletedLevelsCountForGrade(
    activeLand,
    progress.levelStars,
    primaryGrade
  );
  const activeExamUnlocked = completedInActive === 5;
  const activeExamPassed = Boolean(
    progress.examPassed[getExamKey(activeLand.id, primaryGrade)]
  );
  const previousLand = gradeLands.find((l) => l.order === activeLand.order - 1);
  const allMastered = isGradeAllLandsMastered(
    gradeLands,
    progress.levelStars,
    progress.examPassed,
    primaryGrade
  );

  const bricksCount = progress.collectedBricks.length;
  const gradeLevelsDone = gradeLands.reduce(
    (sum, land) => sum + getCompletedLevelsCountForGrade(land, progress.levelStars, primaryGrade),
    0
  );
  const gradeExamsPassed = gradeLands.filter((land) =>
    Boolean(progress.examPassed[getExamKey(land.id, primaryGrade)])
  ).length;
  const gradeTasksDone = gradeLevelsDone + gradeExamsPassed;
  const gradeLearningPct = Math.min(100, Math.round((gradeTasksDone / 60) * 100));
  const castleStageLabel = getCastleStageLabel(bricksCount);

  const nurseryStars = progress.nurseryStars ?? {};
  const nurseryDoneCount = NURSERY_PLAYGROUNDS.filter((p) => (nurseryStars[p.id] ?? 0) > 0).length;
  const nurseryTotalStars = Object.values(nurseryStars).reduce((a, b) => a + b, 0);

  const displayLearnerName = learnerName.trim() || 'Friend';

  const mimiGreeting =
    ageGroup === 'nursery'
      ? nurseryDoneCount === NURSERY_PLAYGROUNDS.length
        ? `Hooray, ${displayLearnerName}! You finished all 5 Elementary Playgrounds! Tap any playground to play again!`
        : `Hi ${displayLearnerName}! Pick any colourful playground below to count fruits, animals, shapes, and patterns with Mimi!`
      : allMastered
      ? `Incredible, ${displayLearnerName}! You mastered all 10 ${gradeMeta.label} Maths Lands and earned your Grand Champion award!`
      : completedInActive === 5 && activeExamPassed
      ? lockedLands.length > 0
        ? `You finished ${activeLand.name} in ${gradeMeta.label}! Unlock your next land anytime with a one-time Pass.`
        : `You finished ${activeLand.name} in ${gradeMeta.label}! Pick any new land below to keep building.`
      : completedInActive === 5
      ? `You finished all 5 ${gradeMeta.label} levels in ${activeLand.name}! Ready for the Land Exam?`
      : previousLand &&
        getCompletedLevelsCountForGrade(previousLand, progress.levelStars, primaryGrade) === 5
      ? `You finished ${previousLand.name}! Next up: ${gradeMeta.label} Level ${nextLevel} in ${activeLand.name}.`
      : `Next up: ${gradeMeta.label} Level ${nextLevel} in ${activeLand.name}. Let's win another brick!`;

  return (
    <div className="relative flex-1 w-full overflow-x-clip">
      {/* Fixed Colorful Storybook Nursery & Primary Kids Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#64CEF8] via-[#FFF6C8] to-[#9BE16F] dark:from-[#16103A] dark:via-[#211955] dark:to-[#17284A] print:hidden"
      >
        <div className="relative w-full h-full overflow-hidden">
          {!bgImgError && (
            <img
              src="/src/assets/images/homepage_storybook_bg_1796309513061.jpg"
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBgImgError(true)}
              className="w-full h-full object-cover object-center opacity-95 dark:opacity-20 dark:saturate-75"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-b from-[#55C7FA]/15 via-white/25 to-[#8ED95B]/25 dark:from-[#140F36]/75 dark:via-[#1E164E]/65 dark:to-[#142342]/80" />

          {/* Light Mode: Cheerful smiling golden sun + playful storybook maths clouds */}
          <div className="dark:hidden">
            <svg
              className="hidden sm:block absolute top-20 sm:top-24 left-6 w-24 h-24 md:w-28 md:h-28 animate-float-gentle drop-shadow-sm"
              viewBox="0 0 120 120"
              fill="none"
            >
              <g stroke="#FFB703" strokeWidth="6" strokeLinecap="round">
                <line x1="60" y1="8" x2="60" y2="20" />
                <line x1="60" y1="100" x2="60" y2="112" />
                <line x1="8" y1="60" x2="20" y2="60" />
                <line x1="100" y1="60" x2="112" y2="60" />
                <line x1="23" y1="23" x2="32" y2="32" />
                <line x1="88" y1="88" x2="97" y2="97" />
                <line x1="97" y1="23" x2="88" y2="32" />
                <line x1="32" y1="88" x2="23" y2="97" />
              </g>
              <circle cx="60" cy="60" r="32" fill="#FFD166" stroke="#F59E0B" strokeWidth="4" />
              <circle cx="46" cy="65" r="4.5" fill="#FF8FA3" opacity="0.75" />
              <circle cx="74" cy="65" r="4.5" fill="#FF8FA3" opacity="0.75" />
              <circle cx="50" cy="56" r="3.2" fill="#2E1A5E" />
              <circle cx="70" cy="56" r="3.2" fill="#2E1A5E" />
              <path
                d="M50 67 C54 73, 66 73, 70 67"
                stroke="#2E1A5E"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="hidden xl:flex absolute top-32 right-8 w-14 h-14 rounded-2xl bg-[#FF6B6B] text-white border-2 border-white shadow-md items-center justify-center font-display text-2xl rotate-12 animate-float-gentle-delayed">
              +
            </div>
            <div className="hidden xl:flex absolute top-[46%] left-7 w-14 h-14 rounded-2xl bg-[#FFCA3A] text-[#1D1A3F] border-2 border-white shadow-md items-center justify-center font-display text-2xl -rotate-12 animate-float-gentle">
              ×
            </div>
            <div className="hidden xl:flex absolute top-[58%] right-7 w-14 h-14 rounded-2xl bg-[#4CC9F0] text-[#1D1A3F] border-2 border-white shadow-md items-center justify-center font-display text-2xl rotate-6 animate-float-gentle">
              123
            </div>
            <div className="hidden xl:flex absolute bottom-28 left-10 w-12 h-12 rounded-2xl bg-[#8AC926] text-white border-2 border-white shadow-md items-center justify-center font-display text-2xl rotate-12 animate-float-gentle-delayed">
              ÷
            </div>
          </div>

          {/* Dark Mode: Magical starry night sky with crescent moon & twinkling stars */}
          <div className="hidden dark:block">
            <svg
              className="hidden sm:block absolute top-20 sm:top-24 left-8 w-20 h-20 animate-float-gentle"
              viewBox="0 0 96 96"
              fill="none"
            >
              <path
                d="M56 14C37.2 14 22 29.2 22 48C22 66.8 37.2 82 56 82C65.4 82 73.9 78.2 80 72C75.5 73.6 70.6 74.5 65.5 74.5C46.7 74.5 31.5 59.3 31.5 40.5C31.5 29.6 36.6 19.9 44.6 13.7C48.2 13.9 52 14 56 14Z"
                fill="#FFD166"
                stroke="#FFC83D"
                strokeWidth="3"
              />
            </svg>
            <svg
              className="absolute top-24 right-14 w-8 h-8 text-[#FFD166] animate-twinkle-gentle"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
            </svg>
            <svg
              className="absolute top-44 right-28 w-5 h-5 text-[#A78BFA] animate-twinkle-gentle"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
            </svg>
            <svg
              className="hidden lg:block absolute top-[45%] left-10 w-6 h-6 text-[#67E8F9] animate-twinkle-gentle"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
            </svg>
            <svg
              className="hidden lg:block absolute top-[62%] right-10 w-7 h-7 text-[#F9A8D4] animate-twinkle-gentle"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
            </svg>
          </div>

          {/* Small colorful butterfly flying gently around the homepage background */}
          <div className="absolute top-0 left-0 animate-butterfly-roam">
            <MimiButterfly className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-md" withAntennae flap />
          </div>
        </div>
      </div>

      {/* Main Content Layer */}
      <main className="relative z-10 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-md sm:gap-gutter-lg">
        {/* Mode Switcher + Grown-Up Quick Actions Strip */}
        <section
          aria-label="Age mode and parent tools"
          className="p-2.5 sm:p-3 rounded-2xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-sm border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-2.5"
        >
          <div
            role="tablist"
            aria-label="Choose Age Group"
            className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline/60 dark:border-dark-outline/60"
          >
            <button
              type="button"
              role="tab"
              aria-selected={ageGroup === 'nursery'}
              onClick={() => onSelectMode('nursery')}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg font-label text-xs sm:text-sm transition-all whitespace-nowrap ${
                ageGroup === 'nursery'
                  ? 'bg-[#FF6B6B] text-white shadow-xs'
                  : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-card/60'
              }`}
            >
              <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                child_care
              </span>
              <span>Elementary</span>
            </button>
            {([1, 2, 3] as PrimaryGrade[]).map((grade) => {
              const meta = PRIMARY_GRADE_META[grade];
              const isSelected = ageGroup === 'primary' && primaryGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectMode('primary', grade)}
                  className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-lg font-label text-xs sm:text-sm transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-xs'
                      : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-card/60'
                  }`}
                >
                  <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                    school
                  </span>
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={onOpenReport}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-xl bg-light-gold-container dark:bg-dark-gold-container text-light-on-gold-container dark:text-dark-on-gold-container border-2 border-light-gold dark:border-dark-gold font-label text-sm active:scale-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                assessment
              </span>
              <span>Parent Report</span>
            </button>
          </div>
        </section>

        {/* Full Mastery Banner */}
        {ageGroup === 'primary' && allMastered && (
          <section
            aria-label="All 10 Lands Mastered"
            className="p-gutter-md rounded-xl bg-light-gold-container/95 dark:bg-dark-gold-container/95 backdrop-blur-sm border-2 border-light-gold dark:border-dark-gold shadow-sm flex flex-wrap items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-md">
              <div className="w-12 h-12 rounded-lg bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-[28px]"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  workspace_premium
                </span>
              </div>
              <div>
                <h2 className="font-headline text-headline-md text-light-on-gold-container dark:text-dark-on-gold-container">
                  {gradeMeta.label} Grand Maths Champion!
                </h2>
                <p className="text-body-md text-light-on-gold-container dark:text-dark-on-gold-container">
                  Every {gradeMeta.label} level and Land Exam across all 10 lands is complete!
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenReport}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-md"
            >
              Download Certificate
            </button>
          </section>
        )}

        {/* Welcome + Brick Tower / Nursery Progress Row */}
        <section
          aria-label={`${learnerName}'s progress`}
          className="grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-stretch"
        >
          {/* Learner + Mimi Greeting Card */}
          <div className="md:col-span-7 p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-sm border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm sm:gap-gutter-md">
              <NeemaAvatar className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-[3px] border-light-primary dark:border-dark-primary shrink-0" />
              <div className="flex flex-col gap-1 min-w-0 flex-1">
                <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance break-words">
                  Hello, {displayLearnerName}!
                </h1>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {ageGroup === 'nursery'
                    ? 'Elementary Maths Playground'
                    : `${gradeMeta.label} Maths Adventure • ${gradeMeta.description}`}
                </p>
              </div>
            </div>

            {/* Greeting Message */}
            <div className="p-gutter-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline">
              <p className="text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                {mimiGreeting}
              </p>
            </div>

            {ageGroup === 'nursery' ? (
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => {
                    const nextPg =
                      NURSERY_PLAYGROUNDS.find((p) => (nurseryStars[p.id] ?? 0) === 0) ??
                      NURSERY_PLAYGROUNDS[0];
                    onPlayNursery(nextPg.id);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm min-h-[52px] px-gutter-lg py-3 rounded-xl bg-[#FF6B6B] text-white border-2 border-[#D94848] border-b-4 font-label text-label-lg transition-transform active:translate-y-0.5 active:border-b-2"
                >
                  <span
                    className="material-symbols-outlined text-[24px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                  <span>Start Elementary Play</span>
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onPlayLevel(activeLand.id, nextLevel)}
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                  <span>Play Level {nextLevel}</span>
                </button>

                <button
                  type="button"
                  disabled={!activeExamUnlocked}
                  title={
                    activeExamUnlocked
                      ? `Take the ${activeLand.name} Land Exam`
                      : `Finish all 5 levels in ${activeLand.name} (${completedInActive}/5 done) to unlock the Land Exam`
                  }
                  onClick={() => onStartExam(activeLand.id)}
                  className={`inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-3 rounded-md bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold border-2 border-gold-edge border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary whitespace-nowrap shrink-0 ${
                    activeExamUnlocked
                      ? 'active:translate-y-0.5 active:border-b-2'
                      : 'opacity-70 cursor-not-allowed'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[22px]"
                    style={activeExamUnlocked ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {activeExamUnlocked ? 'emoji_events' : 'lock'}
                  </span>
                  <span>
                    {activeExamUnlocked
                      ? activeExamPassed
                        ? 'Replay Exam'
                        : 'Land Exam'
                      : `Exam (${completedInActive}/5)`}
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Right Card: Nursery Star Jar OR Primary Brick Tower */}
          {ageGroup === 'nursery' ? (
            <div className="md:col-span-5 p-gutter-lg rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-sm border-2 border-light-gold dark:border-dark-gold shadow-sm flex flex-col justify-between gap-gutter-md">
              <div>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  Elementary Star Jar
                </h2>
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Big colourful buttons &amp; friendly voice read-aloud!
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-light-gold-container/70 dark:bg-dark-gold-container/60 border-2 border-light-gold dark:border-dark-gold">
                <div>
                  <p className="font-display text-3xl text-light-on-gold-container dark:text-dark-on-gold-container tabular-nums">
                    {nurseryTotalStars} / 15 ★
                  </p>
                  <p className="text-xs font-label text-light-on-gold-container dark:text-dark-on-gold-container">
                    {nurseryDoneCount} of 5 playgrounds played
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-[42px] text-light-gold dark:text-dark-gold"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  auto_awesome
                </span>
              </div>
            </div>
          ) : (
            <div className="md:col-span-5 p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-sm border-2 border-light-outline dark:border-dark-outline shadow-sm flex items-center justify-between gap-3 sm:gap-gutter-md">
              <div className="flex flex-col justify-between gap-2.5 h-full min-w-0 flex-1">
                <div>
                  <p className="font-label text-xs text-light-primary dark:text-dark-primary">
                    {castleStageLabel}
                  </p>
                  <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                    Brick Castle
                  </h2>
                  <p className="text-xs sm:text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5 tabular-nums">
                    {gradeMeta.label}: {gradeTasksDone} / 60 lessons &amp; exams
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div
                    className="w-full h-2.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline overflow-hidden"
                    role="progressbar"
                    aria-label={`${gradeMeta.label} castle learning progress`}
                    aria-valuenow={gradeLearningPct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-all duration-300"
                      style={{ width: `${gradeLearningPct}%` }}
                    />
                  </div>
                  <div className="inline-flex items-center gap-gutter-xs px-2.5 py-1.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline w-fit">
                    <span className="font-headline text-base sm:text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
                      {bricksCount} / {TOTAL_ALL_GRADES_BRICKS}
                    </span>
                    <span className="font-label text-xs sm:text-label-md text-light-on-surface dark:text-dark-on-surface">
                      bricks
                    </span>
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex items-center justify-center">
                <BrickCastleVisual
                  bricks={progress.collectedBricks}
                  className="w-28 h-24 min-[420px]:w-36 min-[420px]:h-32 md:w-32 md:h-28 lg:w-40 lg:h-36"
                />
              </div>
            </div>
          )}
        </section>

        {/* Nursery Playgrounds Grid OR Primary 1–3 10 Maths Lands Grid */}
        {ageGroup === 'nursery' ? (
          <section aria-labelledby="nursery-heading" className="flex flex-col gap-gutter-md">
            <div className="px-gutter-md py-3 rounded-xl bg-light-surface-card/90 dark:bg-dark-surface-card/90 backdrop-blur-sm border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2
                id="nursery-heading"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                5 Elementary Playgrounds
              </h2>
              <span className="font-label text-label-md text-success">
                All 5 Free • Voice Read-Aloud Included
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              {NURSERY_PLAYGROUNDS.map((pg) => {
                const earned = nurseryStars[pg.id] ?? 0;
                return (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => onPlayNursery(pg.id)}
                    className="text-left p-gutter-lg rounded-2xl bg-light-surface-card/95 dark:bg-dark-surface-card/95 backdrop-blur-sm border-2 border-b-4 border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary shadow-sm flex flex-col justify-between gap-4 transition-transform active:translate-y-0.5"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-14 h-14 rounded-2xl ${pg.bgColorClass} text-white flex items-center justify-center shrink-0 shadow-xs`}
                        >
                          <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                            {pg.icon}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                            {pg.order}. {pg.title}
                          </h3>
                          <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            {pg.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="material-symbols-outlined text-[26px] text-light-primary dark:text-dark-primary shrink-0">
                        play_circle
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t-2 border-light-surface-container dark:border-dark-surface-container">
                      <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {pg.badgeText}
                      </span>
                      <div className="flex items-center gap-1" aria-label={`${earned} of 3 stars`}>
                        {[1, 2, 3].map((s) => (
                          <span
                            key={s}
                            className={`material-symbols-outlined text-[22px] ${
                              s <= earned
                                ? 'text-light-gold dark:text-dark-gold'
                                : 'text-light-outline dark:text-dark-outline opacity-40'
                            }`}
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-hidden="true"
                          >
                            star
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        ) : (
          <section aria-labelledby="lands-heading" className="flex flex-col gap-gutter-md">
            <div className="px-gutter-md py-3 rounded-xl bg-light-surface-card/90 dark:bg-dark-surface-card/90 backdrop-blur-sm border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-wrap items-center justify-between gap-gutter-sm">
              <h2
                id="lands-heading"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                {gradeMeta.label}: 10 Maths Lands
              </h2>
              <div className="flex items-center gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  50 levels + 10 exams
                </span>
                <button
                  type="button"
                  onClick={onOpenPlans}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-gutter-md py-1.5 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-2 border-mimi-wing-light border-b-4 font-label text-label-md transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
                >
                  <span
                    className="material-symbols-outlined text-[18px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    workspace_premium
                  </span>
                  <span>Unlock Maths Lands</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch">
              {gradeLands.map((land) => {
                const doneLevels = getCompletedLevelsCountForGrade(
                  land,
                  progress.levelStars,
                  primaryGrade
                );
                const stars = getLandStarsForGrade(land, progress.levelStars, primaryGrade);
                const isCompleted = doneLevels === 5;
                const isLocked = !isLandUnlocked(land.id, progress);
                const isActive = land.id === activeLand.id && !isCompleted && !isLocked;
                const theme = LAND_COLOR_THEMES[land.id] ?? LAND_COLOR_THEMES.number;

                return (
                  <button
                    key={land.id}
                    type="button"
                    onClick={() => onSelectLand(land.id)}
                    className={`group relative overflow-hidden min-h-[168px] h-full text-left flex flex-col justify-between gap-gutter-md p-gutter-md sm:p-gutter-lg rounded-xl border-2 border-b-4 shadow-sm transition-transform duration-button-press active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold ${
                      theme.cardBgClass
                    } ${isActive ? theme.activeRingClass : theme.cardBorderClass}`}
                  >
                    {/* Themed Character Scene Background */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                      <div className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]">
                        <LandCardArtwork landId={land.id} />
                      </div>
                      <div className={`absolute inset-0 ${theme.scrimClass}`} />
                      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/85 via-white/45 to-transparent dark:from-[#15132C]/85 dark:via-[#15132C]/45" />
                    </div>

                    <div className="relative z-10 flex flex-col gap-3">
                      <div className={`h-1.5 w-24 rounded-full ${land.bgColorClass}`} aria-hidden="true" />
                      <div className="flex items-start justify-between gap-2 sm:gap-gutter-md">
                        <div className="flex items-start gap-3 sm:gap-gutter-md flex-1 min-w-0 max-w-[78%] sm:max-w-[70%]">
                          <div className="relative shrink-0">
                            <div
                              className={`w-12 h-12 rounded-xl ${land.bgColorClass} text-white flex items-center justify-center shadow-xs`}
                            >
                              <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
                                {land.icon}
                              </span>
                            </div>
                            <span
                              className={`absolute -top-2 -left-2 min-w-[24px] h-6 px-1.5 rounded-md ${land.bgColorClass} text-white border-2 border-white dark:border-dark-surface-card font-display text-xs flex items-center justify-center shadow-xs tabular-nums`}
                            >
                              {land.order}
                            </span>
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-0.5">
                              <span
                                className={`inline-flex items-center px-2 py-0.5 rounded-md ${land.bgColorClass} text-white font-label text-xs tracking-wide`}
                              >
                                Land {land.order}
                              </span>
                              {isActive && (
                                <span className={`font-label text-xs ${theme.accentTextClass}`}>
                                  • Playing Now
                                </span>
                              )}
                            </div>
                            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                              {land.name}
                            </h3>
                            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                              {land.subtitle}
                            </p>
                          </div>
                        </div>
                        {isLocked ? (
                          <span
                            className={`material-symbols-outlined text-[22px] shrink-0 w-9 h-9 rounded-full bg-white/85 dark:bg-dark-surface-card/85 flex items-center justify-center shadow-xs ${theme.accentTextClass}`}
                            aria-label="Locked — Unlock with Land Pass"
                          >
                            lock
                          </span>
                        ) : isCompleted ? (
                          <span
                            className="material-symbols-outlined text-[24px] text-success shrink-0 w-9 h-9 rounded-full bg-white/90 dark:bg-dark-surface-card/90 flex items-center justify-center shadow-xs"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-label="Completed"
                          >
                            check_circle
                          </span>
                        ) : (
                          <span
                            className={`material-symbols-outlined text-[24px] shrink-0 w-9 h-9 rounded-full bg-white/85 dark:bg-dark-surface-card/85 flex items-center justify-center shadow-xs ${theme.accentTextClass}`}
                            aria-hidden="true"
                          >
                            chevron_right
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className={`relative z-10 flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t-2 ${theme.dividerClass}`}
                    >
                      <span
                        className={`font-label text-label-md tabular-nums ${
                          isCompleted
                            ? 'text-success'
                            : theme.accentTextClass
                        }`}
                      >
                        {isLocked
                          ? `Unlock all 10 lands • ₦${FULL_QUEST_PRICE_NAIRA.toLocaleString('en-NG')}`
                          : `${doneLevels} of 5 levels`}
                      </span>
                      <span className="font-label text-label-md tabular-nums px-2 py-0.5 rounded-md bg-white/80 dark:bg-dark-surface-card/80 text-light-on-surface dark:text-dark-on-surface">
                        {stars} / 15 stars
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
