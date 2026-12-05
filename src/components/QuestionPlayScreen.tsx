import React, { useEffect, useRef, useState } from 'react';
import { PRIMARY_GRADE_META } from '../data/primaryGradesCurriculum';
import type { MathsLand, MathsQuestion, PrimaryGrade, SessionAccuracyReport } from '../types/quest';
import {
  playCorrectSound,
  playWrongSound,
  speakQuestionText,
  stopSpeaking,
} from '../utils/sound';
import { QuestionVisualAid } from './QuestionVisualAid';

interface QuestionPlayScreenProps {
  land: MathsLand;
  primaryGrade?: PrimaryGrade;
  levelNumber?: number;
  isExam: boolean;
  questions: MathsQuestion[];
  soundEnabled: boolean;
  onBack: () => void;
  onAskMimiHint: (hintText: string) => void;
  onComplete: (starsEarned: number, accuracy: SessionAccuracyReport) => void;
}

type ButtonPhase = 'idle' | 'pressed' | 'correct' | 'wrong';

export const QuestionPlayScreen: React.FC<QuestionPlayScreenProps> = ({
  land,
  primaryGrade = 3,
  levelNumber,
  isExam,
  questions,
  soundEnabled,
  onBack,
  onAskMimiHint,
  onComplete,
}) => {
  const gradeMeta = PRIMARY_GRADE_META[primaryGrade];
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [buttonPhase, setButtonPhase] = useState<ButtonPhase>('idle');
  const [isCorrectAnswered, setIsCorrectAnswered] = useState(false);
  const [hintLevel, setHintLevel] = useState<0 | 1 | 2>(0);
  const [eliminatedChoices, setEliminatedChoices] = useState<string[]>([]);
  const [triedWrongChoices, setTriedWrongChoices] = useState<string[]>([]);
  const [wrongAttemptsCount, setWrongAttemptsCount] = useState(0);
  const [firstTryCorrectCount, setFirstTryCorrectCount] = useState(0);
  const [showLeaveModal, setShowLeaveModal] = useState(false);

  const revealTimerRef = useRef<number | null>(null);
  const leaveDialogRef = useRef<HTMLDivElement | null>(null);
  const keepPlayingBtnRef = useRef<HTMLButtonElement | null>(null);

  const currentQuestion = questions[questionIndex];
  const totalQuestions = questions.length;

  useEffect(() => {
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    stopSpeaking();
    setSelectedChoice(null);
    setButtonPhase('idle');
    setIsCorrectAnswered(false);
    setHintLevel(0);
    setEliminatedChoices([]);
    setTriedWrongChoices([]);
  }, [questionIndex, land.id, levelNumber, isExam]);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current !== null) {
        window.clearTimeout(revealTimerRef.current);
      }
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!showLeaveModal) return;
    const prevFocused = document.activeElement as HTMLElement | null;
    keepPlayingBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setShowLeaveModal(false);
        return;
      }
      if (e.key === 'Tab' && leaveDialogRef.current) {
        const focusable = leaveDialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !leaveDialogRef.current.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !leaveDialogRef.current.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      prevFocused?.focus();
    };
  }, [showLeaveModal]);

  const handleChoiceClick = (choice: string) => {
    if (
      isCorrectAnswered ||
      buttonPhase === 'pressed' ||
      triedWrongChoices.includes(choice) ||
      eliminatedChoices.includes(choice)
    ) {
      return;
    }

    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
    }

    setSelectedChoice(choice);
    setButtonPhase('pressed');

    const isRight = choice === currentQuestion.correctAnswer;
    const isFirstTry = triedWrongChoices.length === 0;
    revealTimerRef.current = window.setTimeout(() => {
      revealTimerRef.current = null;
      if (isRight) {
        setButtonPhase('correct');
        setIsCorrectAnswered(true);
        if (isFirstTry) {
          setFirstTryCorrectCount((c) => c + 1);
        }
        playCorrectSound(soundEnabled);
      } else {
        setButtonPhase('wrong');
        setTriedWrongChoices((prev) => (prev.includes(choice) ? prev : [...prev, choice]));
        setWrongAttemptsCount((c) => c + 1);
        playWrongSound(soundEnabled);
      }
    }, 90);
  };

  const handleAskMimi = () => {
    setHintLevel((prev) => (prev === 0 ? 1 : prev));
    onAskMimiHint(currentQuestion.hint);
  };

  const handleNarrowChoices = () => {
    if (isCorrectAnswered || eliminatedChoices.length > 0) return;
    const wrongChoices = currentQuestion.choices.filter(
      (c) => c !== currentQuestion.correctAnswer
    );
    const untriedWrong = wrongChoices.filter((c) => !triedWrongChoices.includes(c));
    const toEliminate = [...untriedWrong, ...wrongChoices]
      .filter((c, idx, arr) => arr.indexOf(c) === idx)
      .slice(0, 2);
    setEliminatedChoices(toEliminate);
    setHintLevel(2);
  };

  const handleNext = () => {
    stopSpeaking();
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((i) => i + 1);
    } else {
      const starsEarned = wrongAttemptsCount <= 1 ? 3 : wrongAttemptsCount <= 3 ? 2 : 1;
      onComplete(starsEarned, {
        questionsAnswered: totalQuestions,
        firstTryCorrect: firstTryCorrectCount,
        wrongAttempts: wrongAttemptsCount,
      });
    }
  };

  const handleBackClick = () => {
    if (questionIndex > 0 || isCorrectAnswered) {
      setShowLeaveModal(true);
    } else {
      stopSpeaking();
      onBack();
    }
  };

  const helperDotColor = (color: 'land' | 'gold' | 'primary' | 'success') => {
    switch (color) {
      case 'land':
        return land.bgColorClass;
      case 'gold':
        return 'bg-light-gold dark:bg-dark-gold';
      case 'primary':
        return 'bg-light-primary dark:bg-dark-primary';
      case 'success':
        return 'bg-success';
    }
  };

  const canReadAloud =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <main className="flex-1 w-full max-w-6xl mx-auto px-3 sm:px-gutter-md lg:px-gutter-lg py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-md sm:gap-gutter-lg">
      {/* Top Task Row: Back + Progress Dots */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={handleBackClick}
          className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-2.5 rounded-md bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back</span>
        </button>

        {/* Progress Dots */}
        <div
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label={`${isExam ? 'Exam question' : 'Question'} ${questionIndex + 1} of ${totalQuestions}`}
          className="inline-flex items-center gap-1.5 sm:gap-gutter-sm min-h-[48px] px-3 sm:px-gutter-md py-2 rounded-full bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline"
        >
          {questions.map((qItem, idx) => {
            if (idx < questionIndex) {
              return (
                <span
                  key={qItem.id}
                  className="w-3.5 h-3.5 rounded-full bg-success"
                  title={`Question ${idx + 1} complete`}
                />
              );
            }
            if (idx === questionIndex) {
              return (
                <span
                  key={qItem.id}
                  className={`w-7 h-3.5 rounded-full ${
                    isExam
                      ? 'bg-light-gold dark:bg-dark-gold'
                      : 'bg-light-primary dark:bg-dark-primary'
                  }`}
                  title={`Question ${idx + 1} active`}
                />
              );
            }
            return (
              <span
                key={qItem.id}
                className="w-3.5 h-3.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline dark:border-dark-outline"
              />
            );
          })}
        </div>
      </div>

      {/* Exam Banner */}
      {isExam && (
        <section
          aria-label={`${land.name} Land Exam`}
          className="p-gutter-md rounded-xl bg-light-gold-container dark:bg-dark-gold-container border-2 border-light-gold dark:border-dark-gold flex items-center gap-gutter-md"
        >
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
              {gradeMeta.label} • {land.name} Land Exam
            </h2>
            <p className="text-body-md text-light-on-gold-container dark:text-dark-on-gold-container">
              Answer 5 sums to win your golden brick!
            </p>
          </div>
        </section>
      )}

      {/* Question Card */}
      <article className="p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            {isExam
              ? `${gradeMeta.shortLabel} Exam Question ${questionIndex + 1} of ${totalQuestions}`
              : `${gradeMeta.shortLabel} • ${land.name} • Level ${levelNumber}`}
          </span>
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {isExam
                ? currentQuestion.topicTag ?? 'Land Challenge'
                : `Question ${questionIndex + 1} of ${totalQuestions}`}
            </span>
            {canReadAloud && (
              <button
                type="button"
                onClick={() => speakQuestionText(currentQuestion.prompt)}
                aria-label="Read question aloud"
                title="Read question aloud"
                className="w-11 h-11 rounded-full bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface flex items-center justify-center shrink-0 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold transition-transform duration-button-press active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  record_voice_over
                </span>
              </button>
            )}
          </div>
        </div>

        <h1 className="font-question text-question-md sm:text-question-lg text-light-on-surface dark:text-dark-on-surface text-balance tabular-nums">
          {currentQuestion.prompt}
        </h1>

        {currentQuestion.visual && (
          <QuestionVisualAid visual={currentQuestion.visual} />
        )}

        {currentQuestion.helpers && currentQuestion.helpers.length > 0 && (
          <div className="p-gutter-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border-2 border-light-outline dark:border-dark-outline flex flex-wrap items-center gap-gutter-md">
            {currentQuestion.helpers.map((helper, i) => (
              <div key={i} className="flex items-center gap-gutter-sm">
                <span
                  className={`w-4 h-4 rounded-sm ${helperDotColor(helper.color)} inline-block shrink-0`}
                  aria-hidden="true"
                />
                <span className="text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {helper.text}
                </span>
              </div>
            ))}
          </div>
        )}
      </article>

      {/* Answer Choices Grid */}
      <section aria-label="Answer choices" className="flex flex-col gap-gutter-md">
        <div id="answer-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {currentQuestion.choices.map((choice) => {
            const isSelected = selectedChoice === choice;
            const isTriedWrong = triedWrongChoices.includes(choice);
            const isEliminated = eliminatedChoices.includes(choice);
            const isDisabled =
              isCorrectAnswered ||
              buttonPhase === 'pressed' ||
              isTriedWrong ||
              isEliminated;

            let btnClasses =
              'answer-btn flex items-center justify-center flex-wrap text-center break-words gap-gutter-sm min-h-[64px] sm:min-h-[72px] px-gutter-md sm:px-gutter-lg py-3 rounded-md font-answer text-answer-lg transition-transform duration-button-press ease-button-press focus-visible:outline-none';

            if (isSelected && buttonPhase === 'pressed') {
              btnClasses +=
                ' bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-2 border-light-primary dark:border-dark-primary border-b-2 translate-y-0.5';
            } else if (isSelected && buttonPhase === 'correct') {
              btnClasses +=
                ' bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container border-2 border-success border-b-4';
            } else if ((isSelected && buttonPhase === 'wrong') || isTriedWrong) {
              btnClasses +=
                ' bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container border-2 border-error border-b-4 opacity-85 cursor-not-allowed';
            } else if (isEliminated) {
              btnClasses +=
                ' bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border-2 border-dashed border-light-outline dark:border-dark-outline opacity-50 line-through cursor-not-allowed';
            } else {
              btnClasses +=
                ' bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 active:translate-y-0.5 active:border-b-2 focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold hover:border-light-primary dark:hover:border-dark-primary';
            }

            return (
              <button
                key={choice}
                type="button"
                disabled={isDisabled}
                onClick={() => handleChoiceClick(choice)}
                className={btnClasses}
              >
                {isSelected && buttonPhase === 'correct' && (
                  <span
                    className="material-symbols-outlined text-[26px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                )}
                {((isSelected && buttonPhase === 'wrong') || isTriedWrong) && (
                  <span
                    className="material-symbols-outlined text-[26px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    cancel
                  </span>
                )}
                <span className="tabular-nums">
                  {choice}
                </span>
                {isSelected && buttonPhase === 'correct' && (
                  <span className="font-label text-label-md">
                    Spot on!
                  </span>
                )}
                {isSelected && buttonPhase === 'wrong' && (
                  <span className="font-label text-label-md">
                    Try again
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Helper Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-xs">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm">
            <button
              id="ask-mimi-btn"
              type="button"
              onClick={handleAskMimi}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-2 border-mimi-wing-light border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                lightbulb
              </span>
              <span>
                {hintLevel === 0 ? 'Ask Mimi for a Hint' : 'Read Hint Again'}
              </span>
            </button>

            {hintLevel >= 1 && !isCorrectAnswered && eliminatedChoices.length === 0 && (
              <button
                type="button"
                onClick={handleNarrowChoices}
                className="inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-md py-3 rounded-md bg-light-gold-container dark:bg-dark-gold-container text-light-on-gold-container dark:text-dark-on-gold-container border-2 border-light-gold dark:border-dark-gold border-b-4 font-label text-label-md transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  filter_2
                </span>
                <span>Narrow Choices (50/50)</span>
              </button>
            )}
          </div>

          {isCorrectAnswered && (
            <button
              id="next-btn"
              type="button"
              onClick={handleNext}
              className={`inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-3 rounded-md border-2 border-b-4 font-label text-label-lg transition-transform duration-button-press ease-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] whitespace-nowrap shrink-0 ${
                isExam
                  ? 'bg-light-gold dark:bg-dark-gold text-light-on-gold dark:text-dark-on-gold border-gold-edge focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary'
                  : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-primary-edge focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold'
              }`}
            >
              <span>
                {questionIndex + 1 < totalQuestions
                  ? isExam
                    ? 'Next Exam Sum'
                    : 'Next Question'
                  : isExam
                  ? 'Finish Exam'
                  : 'Finish Level'}
              </span>
              <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          )}
        </div>
      </section>

      {/* Live Feedback Banner */}
      {selectedChoice !== null && (buttonPhase === 'correct' || buttonPhase === 'wrong') && (
        <div
          id="feedback-region"
          aria-live="polite"
          className={`p-gutter-md rounded-xl border-2 flex items-center gap-gutter-sm ${
            buttonPhase === 'correct'
              ? 'bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container border-success'
              : 'bg-error-container dark:bg-dark-error-container text-on-error-container dark:text-dark-on-error-container border-error'
          }`}
        >
          <span
            className="material-symbols-outlined text-[24px] shrink-0"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            {buttonPhase === 'correct' ? 'check_circle' : 'cancel'}
          </span>
          <span className="text-body-md font-bold">
            {buttonPhase === 'correct' ? currentQuestion.successMessage : currentQuestion.wrongMessage}
          </span>
        </div>
      )}

      {/* Leave Confirmation Dialog */}
      {showLeaveModal && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLeaveModal(false);
          }}
          className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-black/60 flex items-center justify-center p-gutter-md"
        >
          <div
            ref={leaveDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="leave-dialog-title"
            className="w-full max-w-md p-gutter-lg rounded-xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex flex-col gap-gutter-md"
          >
            <h2
              id="leave-dialog-title"
              className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              Leave this {isExam ? 'exam' : 'level'}?
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              You are on question {questionIndex + 1} of {totalQuestions}. Your answers in this round will not be saved yet.
            </p>
            <div className="flex flex-col sm:flex-row gap-gutter-sm pt-1">
              <button
                ref={keepPlayingBtnRef}
                type="button"
                onClick={() => setShowLeaveModal(false)}
                className="flex-1 inline-flex items-center justify-center min-h-[48px] px-gutter-md py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform duration-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              >
                Keep Playing
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLeaveModal(false);
                  stopSpeaking();
                  onBack();
                }}
                className="flex-1 inline-flex items-center justify-center min-h-[48px] px-gutter-md py-2.5 rounded-md bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg transition-transform duration-button-press active:translate-y-0.5 active:border-b-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold dark:focus-visible:ring-dark-gold"
              >
                Leave Round
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};
