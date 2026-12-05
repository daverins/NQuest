import React, { useEffect, useState } from 'react';
import type { NurseryPlayground } from '../data/nurseryCurriculum';
import {
  playCorrectSound,
  playLevelCompleteSound,
  playWrongSound,
  speakQuestionText,
  stopSpeaking,
} from '../utils/sound';
import { MimiButterfly } from './MimiButterfly';
import { NurseryShapeSvg, NurseryVisualAid } from './NurseryVisualAid';

interface NurseryPlayScreenProps {
  playground: NurseryPlayground;
  learnerName: string;
  soundEnabled: boolean;
  onBack: () => void;
  onComplete: (starsEarned: number) => void;
}

export const NurseryPlayScreen: React.FC<NurseryPlayScreenProps> = ({
  playground,
  learnerName,
  soundEnabled,
  onBack,
  onComplete,
}) => {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [autoReadAloud, setAutoReadAloud] = useState(true);
  const [answeredCorrect, setAnsweredCorrect] = useState(false);
  const [wrongPicks, setWrongPicks] = useState<string[]>([]);
  const [totalWrong, setTotalWrong] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [finishedStars, setFinishedStars] = useState<number | null>(null);

  const currentQ = playground.questions[questionIndex];
  const totalQuestions = playground.questions.length;

  useEffect(() => {
    setAnsweredCorrect(false);
    setWrongPicks([]);
    setShowHint(false);

    if (autoReadAloud && soundEnabled && finishedStars === null) {
      speakQuestionText(currentQ.spokenPrompt);
    }

    return () => {
      stopSpeaking();
    };
  }, [questionIndex, autoReadAloud, soundEnabled, currentQ.spokenPrompt, finishedStars]);

  const handleSelectChoice = (value: string) => {
    if (answeredCorrect || wrongPicks.includes(value)) return;
    if (value === currentQ.correctValue) {
      setAnsweredCorrect(true);
      playCorrectSound(soundEnabled);
      if (autoReadAloud && soundEnabled) {
        speakQuestionText(currentQ.celebration);
      }
    } else {
      setWrongPicks((prev) => [...prev, value]);
      setTotalWrong((n) => n + 1);
      playWrongSound(soundEnabled);
      setShowHint(true);
      if (autoReadAloud && soundEnabled) {
        speakQuestionText(`Good try! ${currentQ.hint}`);
      }
    }
  };

  const handleNext = () => {
    stopSpeaking();
    if (questionIndex + 1 < totalQuestions) {
      setQuestionIndex((i) => i + 1);
    } else {
      const stars = totalWrong <= 1 ? 3 : totalWrong <= 3 ? 2 : 1;
      playLevelCompleteSound(soundEnabled);
      setFinishedStars(stars);
      onComplete(stars);
    }
  };

  if (finishedStars !== null) {
    return (
      <main className="flex-1 w-full max-w-[780px] mx-auto px-3 sm:px-gutter-md py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col items-center justify-center gap-gutter-lg">
        <div className="w-full p-gutter-lg sm:p-10 rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-gold dark:border-dark-gold shadow-md flex flex-col items-center text-center gap-gutter-md">
          <div className="w-24 h-24 rounded-full bg-light-gold-container dark:bg-dark-gold-container border-4 border-light-gold dark:border-dark-gold flex items-center justify-center">
            <MimiButterfly className="w-16 h-16" />
          </div>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface dark:text-dark-on-surface">
            Yay, {learnerName}!
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            You finished <strong>{playground.title}</strong>!
          </p>

          <div className="flex items-center justify-center gap-3 py-2" aria-label={`${finishedStars} of 3 stars earned`}>
            {[1, 2, 3].map((starNum) => (
              <span
                key={starNum}
                className={`material-symbols-outlined text-[48px] ${
                  starNum <= finishedStars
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

          <div className="flex flex-col sm:flex-row gap-gutter-sm w-full sm:w-auto pt-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-gutter-lg py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg transition-transform active:translate-y-0.5 active:border-b-2"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                map
              </span>
              <span>Back to Age 3–5 Playgrounds</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setQuestionIndex(0);
                setTotalWrong(0);
                setFinishedStars(null);
              }}
              className="inline-flex items-center justify-center gap-2 min-h-[56px] px-gutter-lg py-3 rounded-xl bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg transition-transform active:translate-y-0.5 active:border-b-2"
            >
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                replay
              </span>
              <span>Play Again</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 w-full max-w-[880px] mx-auto px-3 sm:px-gutter-md py-gutter-md sm:py-gutter-lg pb-[calc(7rem+env(safe-area-inset-bottom))] flex flex-col gap-gutter-md">
      {/* Top Row: Back + Progress + Auto Read-Aloud Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-md py-2 rounded-xl bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline border-b-4 font-label text-label-lg active:translate-y-0.5"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            arrow_back
          </span>
          <span>Back</span>
        </button>

        {/* Big Star Dots */}
        <div
          role="progressbar"
          aria-valuenow={questionIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline"
        >
          {playground.questions.map((item, idx) => (
            <span
              key={item.id}
              className={`material-symbols-outlined text-[22px] ${
                idx < questionIndex
                  ? 'text-success'
                  : idx === questionIndex
                  ? 'text-light-gold dark:text-dark-gold scale-110'
                  : 'text-light-outline dark:text-dark-outline opacity-40'
              }`}
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setAutoReadAloud((prev) => !prev)}
          aria-pressed={autoReadAloud}
          className={`inline-flex items-center gap-2 min-h-[48px] px-4 py-2 rounded-xl border-2 border-b-4 font-label text-label-md transition-transform active:translate-y-0.5 ${
            autoReadAloud
              ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-light-primary dark:border-dark-primary'
              : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline dark:border-dark-outline'
          }`}
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            {autoReadAloud ? 'record_voice_over' : 'voice_over_off'}
          </span>
          <span>Auto Read: {autoReadAloud ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Main Question Card */}
      <article className="p-gutter-lg rounded-2xl bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline shadow-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
            {playground.title} • {questionIndex + 1} of {totalQuestions}
          </span>
          <button
            type="button"
            onClick={() => speakQuestionText(currentQ.spokenPrompt)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-light-gold-container dark:bg-dark-gold-container text-light-on-gold-container dark:text-dark-on-gold-container border-2 border-light-gold dark:border-dark-gold font-label text-label-md active:scale-95"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              volume_up
            </span>
            <span>Listen</span>
          </button>
        </div>

        <h1 className="font-display text-2xl sm:text-3xl text-light-on-surface dark:text-dark-on-surface text-center text-balance">
          {currentQ.prompt}
        </h1>

        <NurseryVisualAid visual={currentQ.visual} />
      </article>

      {/* 3 Extra-Large Colorful Choice Buttons */}
      <section aria-label="Age 3–5 answer choices" className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
        {currentQ.choices.map((choice) => {
          const isWrong = wrongPicks.includes(choice.value);
          const isRightSelected = answeredCorrect && choice.value === currentQ.correctValue;

          return (
            <button
              key={choice.value}
              type="button"
              disabled={answeredCorrect || isWrong}
              onClick={() => handleSelectChoice(choice.value)}
              className={`min-h-[88px] px-6 py-4 rounded-2xl border-3 border-b-[6px] flex flex-col items-center justify-center gap-2 font-display text-3xl sm:text-4xl transition-transform active:translate-y-0.5 active:border-b-3 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-light-gold ${
                isRightSelected
                  ? 'bg-success-container dark:bg-dark-success-container text-on-success-container dark:text-dark-on-success-container border-success scale-[1.03]'
                  : isWrong
                  ? 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline dark:border-dark-outline opacity-45 line-through cursor-not-allowed'
                  : 'bg-light-surface-card dark:bg-dark-surface-card text-light-on-surface dark:text-dark-on-surface border-light-outline dark:border-dark-outline hover:border-light-primary dark:hover:border-dark-primary shadow-sm'
              }`}
            >
              <div className="flex items-center justify-center gap-3">
                {choice.shapePreview ? (
                  <NurseryShapeSvg
                    shape={choice.shapePreview.shape}
                    colorHex={choice.shapePreview.colorHex}
                    className="w-11 h-11"
                  />
                ) : (
                  <span
                    className={`w-5 h-5 rounded-full ${choice.colorClass} border-2 border-light-on-surface/20 shrink-0`}
                    aria-hidden="true"
                  />
                )}
                <span className="tabular-nums">{choice.label}</span>
              </div>
              {isRightSelected && (
                <span className="text-sm font-label text-success">Spot on!</span>
              )}
            </button>
          );
        })}
      </section>

      {/* Mimi Feedback + Next Button */}
      {(answeredCorrect || showHint) && (
        <div
          aria-live="polite"
          className={`p-gutter-md rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md ${
            answeredCorrect
              ? 'bg-success-container dark:bg-dark-success-container border-success text-on-success-container dark:text-dark-on-success-container'
              : 'bg-light-gold-container dark:bg-dark-gold-container border-light-gold dark:border-dark-gold text-light-on-gold-container dark:text-dark-on-gold-container'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-light-surface-card dark:bg-dark-surface-card border-2 border-light-outline dark:border-dark-outline flex items-center justify-center shrink-0">
              <MimiButterfly className="w-8 h-8" />
            </div>
            <p className="font-body text-lg font-bold">
              {answeredCorrect ? currentQ.celebration : currentQ.hint}
            </p>
          </div>

          {answeredCorrect && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-6 py-3 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-primary-edge border-b-4 font-label text-label-lg whitespace-nowrap shrink-0 active:translate-y-0.5"
            >
              <span>{questionIndex + 1 < totalQuestions ? 'Next Picture' : 'See My Stars!'}</span>
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          )}
        </div>
      )}
    </main>
  );
};
