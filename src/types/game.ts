export type SubjectId =
  | 'matematika'
  | 'ipas'
  | 'bahasa'
  | 'pancasila'
  | 'inggris'
  | 'sunda'
  | 'pjok'
  | 'seni';

export type GameMode = 'santai' | 'tantangan';

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_SUMMARY' | 'GAME_OVER';

export type NavSection = 'beranda' | 'misi' | 'hiburan' | 'simulasi' | 'prestasi';

export type QuestionType =
  | 'multiple_choice'
  | 'fraction_builder'
  | 'word_order'
  | 'sequence_order';

export interface BaseQuestion {
  id: string;
  subject: SubjectId;
  topic: string;
  prompt: string;
  explanation: string;
  points: number;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple_choice';
  options: string[];
  correctIndex: number;
  visualFormula?: string;
}

export interface FractionBuilderQuestion extends BaseQuestion {
  type: 'fraction_builder';
  targetNumerator: number;
  targetDenominator: number;
  shape: 'circle' | 'bar';
  contextLabel?: string;
}

export interface WordOrderQuestion extends BaseQuestion {
  type: 'word_order';
  correctWords: string[];
  structureLabel?: string;
}

export interface SequenceOrderQuestion extends BaseQuestion {
  type: 'sequence_order';
  correctSequence: string[];
}

export type GameQuestion =
  | MultipleChoiceQuestion
  | FractionBuilderQuestion
  | WordOrderQuestion
  | SequenceOrderQuestion;

export interface SubjectMeta {
  id: SubjectId;
  title: string;
  shortTitle: string;
  gameTitle: string;
  subtitle: string;
  imagePath?: string;
  accentHex: string;
  accentBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  topicsLabel: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  subject?: SubjectId;
  requirementLabel: string;
}

export interface SubjectStats {
  completedMissions: number;
  bestScore: number;
  starsEarned: number; // 0 to 3
  totalCorrect: number;
  totalAnswered: number;
}

export interface DailyQuestProgress {
  date: string; // YYYY-MM-DD
  missionsToday: number;
  gamesToday: number;
  maxStreakToday: number;
  claimedIds: string[];
}

export interface PlayerProgress {
  playerName: string;
  totalXp: number;
  coins: number;
  avatarId: string;
  unlockedAvatars: string[];
  bestStreak: number;
  soundEnabled: boolean;
  unlockedBadges: string[];
  missedQuestionIds: string[];
  arcadeBestScore: number;
  memoryBestMoves: number;
  snakesWins: number;
  ludoWins: number;
  tugWins: number;
  wordScrambleWins: number;
  dailyQuest: DailyQuestProgress;
  subjects: Record<SubjectId, SubjectStats>;
}
