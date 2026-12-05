import React, { useEffect, useMemo, useState } from 'react';
import { NURSERY_PLAYGROUNDS } from '../data/nurseryCurriculum';
import {
  PRIMARY_GRADE_META,
  TOTAL_ALL_GRADES_BRICKS,
  getCompletedLevelsCountForGrade,
  getExamKey,
  getLandStarsForGrade,
  getLandsForPrimaryGrade,
  getStatsKey,
  isGradeAllLandsMastered,
} from '../data/primaryGradesCurriculum';
import type { ChildProfile, LandId, PrimaryGrade, QuestProgress } from '../types/quest';
import {
  downloadCertificatePng,
  renderCertificateDataUrl,
  type CertificatePayload,
} from '../utils/certificate';

interface ParentReportScreenProps {
  childrenProfiles: ChildProfile[];
  activeChildId: string;
  progress: QuestProgress;
  onSelectChild: (childId: string) => void;
  onBackHome: () => void;
  onOpenLand: (landId: LandId, grade?: PrimaryGrade) => void;
}

interface EarnedCertificate {
  id: string;
  badgeIcon: string;
  payload: CertificatePayload;
}

export const ParentReportScreen: React.FC<ParentReportScreenProps> = ({
  childrenProfiles,
  activeChildId,
  progress,
  onSelectChild,
  onBackHome,
  onOpenLand,
}) => {
  const activeChild =
    childrenProfiles.find((c) => c.id === activeChildId) ?? childrenProfiles[0];
  const learnerName = activeChild?.name ?? 'Neema';
  const childPrimaryGrade: PrimaryGrade = activeChild?.primaryGrade ?? 3;

  const [reportGrade, setReportGrade] = useState<PrimaryGrade>(childPrimaryGrade);
  const [previewCert, setPreviewCert] = useState<EarnedCertificate | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  useEffect(() => {
    setReportGrade(childPrimaryGrade);
  }, [activeChild?.id, childPrimaryGrade]);

  const landStats = progress.landStats ?? {};
  const nurseryStars = progress.nurseryStars ?? {};

  const primaryStarsTotal = Object.values(progress.levelStars).reduce((a, b) => a + b, 0);
  const nurseryStarsTotal = Object.values(nurseryStars).reduce((a, b) => a + b, 0);

  const examsPassedAllGrades = ([1, 2, 3] as PrimaryGrade[]).reduce((acc, g) => {
    const lands = getLandsForPrimaryGrade(g);
    return acc + lands.filter((l) => Boolean(progress.examPassed[getExamKey(l.id, g)])).length;
  }, 0);

  const nurseryDoneCount = NURSERY_PLAYGROUNDS.filter((p) => (nurseryStars[p.id] ?? 0) > 0).length;

  const selectedGradeLands = useMemo(
    () => getLandsForPrimaryGrade(reportGrade),
    [reportGrade]
  );

  const accuracySummary = useMemo(() => {
    let totalQuestions = 0;
    let totalFirstTry = 0;
    for (const stat of Object.values(landStats)) {
      totalQuestions += stat.questionsAnswered;
      totalFirstTry += stat.firstTryCorrect;
    }
    const overallPct =
      totalQuestions > 0 ? Math.round((totalFirstTry / totalQuestions) * 100) : null;

    const perLand = selectedGradeLands.map((land) => {
      const doneLevels = getCompletedLevelsCountForGrade(land, progress.levelStars, reportGrade);
      const stars = getLandStarsForGrade(land, progress.levelStars, reportGrade);
      const examPassed = Boolean(progress.examPassed[getExamKey(land.id, reportGrade)]);
      const stat = landStats[getStatsKey(land.id, reportGrade)];
      const accPct =
        stat && stat.questionsAnswered > 0
          ? Math.round((stat.firstTryCorrect / stat.questionsAnswered) * 100)
          : null;
      return {
        land,
        doneLevels,
        stars,
        examPassed,
        accPct,
        sessions: stat?.sessionsCompleted ?? 0,
      };
    });

    const practiced = perLand.filter((x) => x.stars > 0 || x.sessions > 0);
    const strongest = [...practiced].sort((a, b) => {
      const scoreA = (a.accPct ?? 85) + a.stars * 2 + (a.examPassed ? 20 : 0);
      const scoreB = (b.accPct ?? 85) + b.stars * 2 + (b.examPassed ? 20 : 0);
      return scoreB - scoreA;
    })[0];

    const needsPractice =
      perLand
        .filter((x) => x.accPct !== null && x.accPct < 80)
        .sort((a, b) => (a.accPct ?? 100) - (b.accPct ?? 100))[0] ??
      perLand.find((x) => x.doneLevels > 0 && x.doneLevels < 5) ??
      perLand.find((x) => !x.examPassed);

    return { overallPct, totalQuestions, perLand, strongest, needsPractice };
  }, [landStats, progress.examPassed, progress.levelStars, reportGrade, selectedGradeLands]);

  const earnedCertificates = useMemo<EarnedCertificate[]>(() => {
    const today = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const list: EarnedCertificate[] = [];

    for (const grade of [1, 2, 3] as PrimaryGrade[]) {
      const gradeLands = getLandsForPrimaryGrade(grade);
      const meta = PRIMARY_GRADE_META[grade];
      const gradeStars = gradeLands.reduce(
        (sum, l) => sum + getLandStarsForGrade(l, progress.levelStars, grade),
        0
      );

      if (isGradeAllLandsMastered(gradeLands, progress.levelStars, progress.examPassed, grade)) {
        list.push({
          id: `grand-champion-p${grade}`,
          badgeIcon: 'workspace_premium',
          payload: {
            learnerName,
            awardTitle: `Grand ${meta.label} Maths Champion`,
            subtitle: `Mastered all 10 ${meta.label} Lands, 50 Levels & 10 Land Exams`,
            starsLabel: `${gradeStars} ${meta.shortLabel} Stars • ${progress.collectedBricks.length} Castle Bricks`,
            dateLabel: today,
            accentHex: '#D97706',
          },
        });
      }

      for (const land of gradeLands) {
        if (progress.examPassed[getExamKey(land.id, grade)]) {
          const stars = getLandStarsForGrade(land, progress.levelStars, grade);
          list.push({
            id: `exam-p${grade}-${land.id}`,
            badgeIcon: 'emoji_events',
            payload: {
              learnerName,
              awardTitle: `${meta.label} • ${land.name} Exam`,
              subtitle: `${meta.label} Maths • ${land.subtitle}`,
              starsLabel: `${stars} / 15 Land Stars • Golden Brick Earned`,
              dateLabel: today,
              accentHex: '#6D35D8',
            },
          });
        }
      }
    }

    if (nurseryDoneCount === NURSERY_PLAYGROUNDS.length) {
      list.push({
        id: 'nursery-explorer',
        badgeIcon: 'star',
        payload: {
          learnerName,
          awardTitle: 'Age 3–5 Maths Star Explorer',
          subtitle: 'Completed all 5 Early-Years Counting, Shapes & Patterns Playgrounds',
          starsLabel: `${nurseryStarsTotal} / 15 Age 3–5 Stars`,
          dateLabel: today,
          accentHex: '#10B981',
        },
      });
    }

    return list;
  }, [
    learnerName,
    nurseryDoneCount,
    nurseryStarsTotal,
    progress.collectedBricks.length,
    progress.examPassed,
    progress.levelStars,
  ]);

  const openPreview = (cert: EarnedCertificate) => {
    const dataUrl = renderCertificateDataUrl(cert.payload);
    setPreviewCert(cert);
    setPreviewUrl(dataUrl);
  };

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-lg">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-2.5 rounded-md bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg active:translate-y-0.5"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Map</span>
        </button>

        {childrenProfiles.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            {childrenProfiles.map((child) => (
              <button
                key={child.id}
                type="button"
                onClick={() => onSelectChild(child.id)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-full border-2 font-label text-label-md ${
                  child.id === activeChildId
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge'
                    : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline'
                }`}
              >
                {child.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Title Card */}
      <section className="p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
              Grown-Up Progress Report
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface">
              {learnerName}&apos;s Learning Summary
            </h1>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
            <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              school
            </span>
            <span>
              {activeChild?.ageGroup === 'nursery'
                ? 'Age 3–5'
                : PRIMARY_GRADE_META[childPrimaryGrade].label}
            </span>
          </span>
        </div>

        {/* 4 Summary KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
          <div className="p-3 sm:p-4 rounded-xl bg-light-gold-container/70 dark:bg-dark-gold-container/70 border-2 border-light-gold dark:border-dark-gold">
            <p className="text-xs font-label text-light-on-gold-container dark:text-dark-on-gold-container">
              Total Stars
            </p>
            <p className="font-display text-2xl sm:text-3xl text-light-on-gold-container dark:text-dark-on-gold-container tabular-nums">
              {primaryStarsTotal + nurseryStarsTotal}
            </p>
            <p className="text-xs font-body text-light-on-gold-container/80 dark:text-dark-on-gold-container/80">
              {primaryStarsTotal} Age 5–9 • {nurseryStarsTotal} Age 3–5
            </p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-light-primary-container/70 dark:bg-dark-primary-container/70 border-2 border-light-primary dark:border-dark-primary">
            <p className="text-xs font-label text-light-on-primary-container dark:text-dark-on-primary-container">
              Brick Castle
            </p>
            <p className="font-display text-2xl sm:text-3xl text-light-on-primary-container dark:text-dark-on-primary-container tabular-nums">
              {progress.collectedBricks.length} / {TOTAL_ALL_GRADES_BRICKS}
            </p>
            <p className="text-xs font-body text-light-on-primary-container/80 dark:text-dark-on-primary-container/80">
              {examsPassedAllGrades} / 30 Land Exams passed
            </p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-success-container/70 dark:bg-dark-success-container/70 border-2 border-success">
            <p className="text-xs font-label text-on-success-container dark:text-dark-on-success-container">
              First-Try Accuracy
            </p>
            <p className="font-display text-2xl sm:text-3xl text-on-success-container dark:text-dark-on-success-container tabular-nums">
              {accuracySummary.overallPct !== null ? `${accuracySummary.overallPct}%` : '—'}
            </p>
            <p className="text-xs font-body text-on-success-container/80 dark:text-dark-on-success-container/80">
              {accuracySummary.totalQuestions > 0
                ? `${accuracySummary.totalQuestions} sums tracked`
                : 'Play a round to track'}
            </p>
          </div>

          <div className="p-3 sm:p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline">
            <p className="text-xs font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Certificates Ready
            </p>
            <p className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface tabular-nums">
              {earnedCertificates.length}
            </p>
            <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Printable PNG awards
            </p>
          </div>
        </div>

        {/* Strengths & Practice Next */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
          <div className="p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-start gap-3">
            <span
              className="material-symbols-outlined text-[26px] text-success shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              thumb_up
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Strongest Topic ({PRIMARY_GRADE_META[reportGrade].label})
              </h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {accuracySummary.strongest
                  ? `${accuracySummary.strongest.land.name} (${accuracySummary.strongest.stars}/15 stars${
                      accuracySummary.strongest.accPct !== null
                        ? ` • ${accuracySummary.strongest.accPct}% accuracy`
                        : ''
                    })`
                  : `Complete a ${PRIMARY_GRADE_META[reportGrade].label} level to discover the strongest maths topic!`}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-start gap-3">
            <span
              className="material-symbols-outlined text-[26px] text-light-primary dark:text-dark-primary shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              trending_up
            </span>
            <div>
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Recommended Next ({PRIMARY_GRADE_META[reportGrade].label})
              </h2>
              <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {accuracySummary.needsPractice
                  ? `Practice ${accuracySummary.needsPractice.land.name} (${accuracySummary.needsPractice.land.subtitle})`
                  : `Every ${PRIMARY_GRADE_META[reportGrade].label} Land is mastered! Try another age group or replay Land Exams.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Printable Certificates Gallery */}
      <section className="p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-gold dark:border-dark-gold shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[26px] text-light-gold dark:text-dark-gold"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <span>Printable Certificates</span>
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Pass any Land Exam (or finish all 5 Age 3–5 Playgrounds) to unlock a printable keepsake certificate!
            </p>
          </div>
        </div>

        {earnedCertificates.length === 0 ? (
          <div className="p-gutter-md rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-dashed border-light-outline dark:border-dark-outline text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            No certificates earned yet for {learnerName}. Complete all 5 levels in Number Village and pass its Land Exam to unlock your first golden certificate!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
            {earnedCertificates.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-xl bg-light-gold-container/50 dark:bg-dark-gold-container/40 border-2 border-light-gold dark:border-dark-gold flex flex-col justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-xl bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold flex items-center justify-center shrink-0">
                    <span
                      className="material-symbols-outlined text-[26px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                      aria-hidden="true"
                    >
                      {cert.badgeIcon}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {cert.payload.awardTitle}
                    </h3>
                    <p className="text-sm font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Awarded to {cert.payload.learnerName} • {cert.payload.starsLabel}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openPreview(cert)}
                    className="flex-1 min-h-[42px] px-4 py-2 rounded-lg bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-md"
                  >
                    Preview &amp; Print
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadCertificatePng(cert.payload, `${learnerName}-${cert.id}`)
                    }
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-md"
                  >
                    Download PNG
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Primary 1–3 Per-Land Breakdown */}
      <section className="p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {PRIMARY_GRADE_META[reportGrade].label} Mastery by Land
          </h2>

          <div
            role="tablist"
            aria-label="Select Age Group report"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline/60 dark:border-dark-outline/60"
          >
            {([1, 2, 3] as PrimaryGrade[]).map((grade) => {
              const meta = PRIMARY_GRADE_META[grade];
              const isSelected = reportGrade === grade;
              return (
                <button
                  key={grade}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setReportGrade(grade)}
                  className={`min-h-[44px] px-3 py-1.5 rounded-lg font-label text-xs sm:text-sm transition-all whitespace-nowrap ${
                    isSelected
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-xs'
                      : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-card/60'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {accuracySummary.perLand.map(({ land, doneLevels, stars, examPassed, accPct }) => {
            const pct = Math.round((doneLevels / 5) * 100);
            return (
              <div
                key={land.id}
                className="p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div
                    className={`w-10 h-10 rounded-lg ${land.bgColorClass} text-white flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {land.icon}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {land.order}. {land.name}
                      </span>
                      {examPassed && (
                        <span className="text-xs font-label px-2 py-0.5 rounded-full bg-light-gold-container dark:bg-dark-gold-container text-light-on-gold-container dark:text-dark-on-gold-container border border-light-gold">
                          Exam Passed
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {land.subtitle}
                    </p>
                    <div className="mt-1.5 w-full h-2.5 rounded-full bg-light-surface-card dark:bg-dark-surface-card overflow-hidden border border-light-outline/40">
                      <div
                        className={`h-full rounded-full ${land.bgColorClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                  <div className="text-left sm:text-right">
                    <div className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      {doneLevels}/5 levels • {stars}/15★
                    </div>
                    <div className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {accPct !== null ? `${accPct}% first-try accuracy` : 'Not tracked yet'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLand(land.id, reportGrade)}
                    className="min-h-[44px] px-4 py-1.5 rounded-lg bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline font-label text-xs sm:text-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
                  >
                    Practice
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Age 3–5 Progress Overview */}
      <section className="p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-gutter-sm">
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Age 3–5 Playgrounds
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {NURSERY_PLAYGROUNDS.map((pg) => {
            const stars = nurseryStars[pg.id] ?? 0;
            return (
              <div
                key={pg.id}
                className="p-3.5 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-between gap-2"
              >
                <div>
                  <p className="font-headline text-base text-light-on-surface dark:text-dark-on-surface">
                    {pg.title}
                  </p>
                  <p className="text-xs font-body text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {pg.badgeText}
                  </p>
                </div>
                <span className="font-label text-label-md text-light-gold dark:text-dark-gold tabular-nums">
                  {stars}/3 ★
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Certificate Preview & Print Modal */}
      {previewCert && previewUrl && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewCert(null);
          }}
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-gutter-md overflow-y-auto"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Printable certificate preview"
            className="w-full max-w-3xl max-h-[90dvh] overflow-y-auto my-auto p-gutter-md sm:p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-gold dark:border-dark-gold shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between gap-3 print:hidden">
              <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {previewCert.payload.awardTitle} Certificate
              </h3>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                aria-label="Close certificate preview"
                className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex items-center justify-center shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <img
              src={previewUrl}
              alt={`${previewCert.payload.awardTitle} certificate for ${previewCert.payload.learnerName}`}
              className="w-full rounded-xl border-2 border-light-outline dark:border-dark-outline shadow-md"
            />

            <div className="flex flex-wrap items-center justify-end gap-3 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-md"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  print
                </span>
                <span>Print Certificate</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadCertificatePng(previewCert.payload, `${learnerName}-${previewCert.id}`)
                }
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-md"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  download
                </span>
                <span>Download PNG</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
