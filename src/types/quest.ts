export type LandId =
  | 'number'
  | 'plus'
  | 'minus'
  | 'times'
  | 'sharing'
  | 'fraction'
  | 'naira'
  | 'clock'
  | 'measuring'
  | 'shape';

export type AgeGroup = 'nursery' | 'primary';
export type PrimaryGrade = 1 | 2 | 3;

export type NurseryPlaygroundId =
  | 'fruits'
  | 'animals'
  | 'shapes'
  | 'patterns'
  | 'adding';

export interface HelperChip {
  color: 'land' | 'gold' | 'primary' | 'success';
  text: string;
}

export type QuestionVisual =
  | { kind: 'fraction'; numerator: number; denominator: number; label?: string }
  | { kind: 'clock'; hours: number; minutes: number }
  | { kind: 'array'; rows: number; cols: number; label?: string }
  | { kind: 'naira'; notes: number[] }
  | { kind: 'barchart'; bars: { label: string; value: number }[] }
  | {
      kind: 'shape';
      shape: 'triangle' | 'square' | 'pentagon' | 'hexagon' | 'octagon' | 'circle';
      showSymmetry?: boolean;
    };

export interface MathsQuestion {
  id: string;
  topicTag?: string;
  prompt: string;
  helpers?: HelperChip[];
  visual?: QuestionVisual;
  choices: string[];
  correctAnswer: string;
  hint: string;
  successMessage: string;
  wrongMessage: string;
}

export interface LandLevel {
  levelNumber: 1 | 2 | 3 | 4 | 5;
  title: string;
  subtitle: string;
  questions: MathsQuestion[];
}

export interface MathsLand {
  id: LandId;
  order: number;
  name: string;
  subtitle: string;
  icon: string;
  bgColorClass: string;
  brickColorClass: string;
  levels: LandLevel[];
  examQuestions: MathsQuestion[];
}

export type PaidLandId = Exclude<LandId, 'number'>;
export type PassType = 'single_land' | 'full_quest';

export interface PaymentReceipt {
  reference: string;
  passType: PassType;
  passName: string;
  targetLandId?: PaidLandId;
  amountNaira: number;
  creditAppliedNaira: number;
  currency: 'NGN';
  email: string;
  learnerName?: string;
  channel: string;
  paidAt: string;
  /** Set for 1-year Full Quest Pass; omitted for forever Land Passes */
  expiresAt?: string;
  mode: 'test' | 'live';
}

export interface BrickItem {
  colorClass: string;
  isGoldenExam?: boolean;
}

export interface LandAccuracyStat {
  questionsAnswered: number;
  firstTryCorrect: number;
  wrongAttempts: number;
  sessionsCompleted: number;
  lastPracticedAt?: string;
}

export interface QuestProgress {
  /** Map of `${landId}-${levelNumber}` -> stars earned (1-3) */
  levelStars: Record<string, number>;
  /** Map of landId -> true if Land Exam passed */
  examPassed: Record<string, boolean>;
  /** Ordered list of bricks collected for the Brick Tower (max 60: 50 levels + 10 exams) */
  collectedBricks: BrickItem[];
  /** Per-land accuracy stats for the Parent Progress Report */
  landStats?: Record<string, LandAccuracyStat>;
  /** Map of NurseryPlaygroundId -> stars earned (1-3) */
  nurseryStars?: Record<string, number>;
  /** Individual lands unlocked forever (Number Village is always unlocked) */
  unlockedLandIds: LandId[];
  /** True when the 1-year Full Quest Pass has been activated */
  hasFullQuestPass: boolean;
  /** ISO date string when the current 1-year Full Quest Pass expires and requires manual renewal */
  fullQuestExpiresAt?: string | null;
  /** Server-verified Paystack payment receipts */
  paymentReceipts: PaymentReceipt[];
}

export interface ChildLearnerProgress {
  levelStars: Record<string, number>;
  examPassed: Record<string, boolean>;
  collectedBricks: BrickItem[];
  landStats: Record<string, LandAccuracyStat>;
  nurseryStars: Record<string, number>;
}

export interface ChildProfile {
  id: string;
  name: string;
  ageGroup: AgeGroup;
  primaryGrade?: PrimaryGrade;
  avatarColor: string;
  progress: ChildLearnerProgress;
}

export interface FamilyEntitlements {
  unlockedLandIds: LandId[];
  hasFullQuestPass: boolean;
  fullQuestExpiresAt: string | null;
  paymentReceipts: PaymentReceipt[];
}

export interface SessionAccuracyReport {
  questionsAnswered: number;
  firstTryCorrect: number;
  wrongAttempts: number;
}

export type ScreenRoute =
  | { name: 'home' }
  | { name: 'land-levels'; landId: LandId }
  | { name: 'question-play'; landId: LandId; levelNumber: number }
  | { name: 'land-exam'; landId: LandId }
  | {
      name: 'level-complete';
      landId: LandId;
      levelNumber?: number;
      isExam: boolean;
      starsEarned: number;
      brickAwarded: boolean;
    }
  | { name: 'nursery-play'; playgroundId: NurseryPlaygroundId }
  | { name: 'report' }
  | { name: 'plans'; preselectedLandId?: PaidLandId }
  | { name: 'admin' };
