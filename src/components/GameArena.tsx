import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Volume2,
  VolumeX,
  RotateCcw,
  Star,
  Clock,
  Award,
  ArrowRight,
  BookOpen,
  AudioLines,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  FractionBuilderQuestion,
  GameMode,
  GameQuestion,
  GameState,
  MultipleChoiceQuestion,
  SequenceOrderQuestion,
  SubjectId,
  WordOrderQuestion,
} from '../types/game';
import { BADGES, QUESTIONS, SUBJECT_MAP } from '../data/curriculum';
import { SUBJECT_SUMMARIES } from '../data/curriculumSummaries';
import { soundFX } from '../utils/sound';
import { isSpeechSupported, speakText, stopSpeech } from '../utils/speech';

interface GameArenaProps {
  subjectId: SubjectId;
  mode: GameMode;
  soundEnabled: boolean;
  missedQuestionIds: string[];
  onToggleSound: () => void;
  onExit: () => void;
  onCompleteMission: (result: {
    subjectId: SubjectId;
    score: number;
    correctCount: number;
    totalCount: number;
    maxStreakInRun: number;
    starsEarned: number;
    correctQuestionIds: string[];
    wrongQuestionIds: string[];
  }) => string[];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const QUESTION_TIME_LIMIT = 25;

export function GameArena({
  subjectId,
  mode,
  soundEnabled,
  missedQuestionIds,
  onToggleSound,
  onExit,
  onCompleteMission,
}: GameArenaProps) {
  const subjectMeta = SUBJECT_MAP[subjectId];
  const summary = SUBJECT_SUMMARIES[subjectId];
  const speechAvailable = isSpeechSupported();

  const [runSeed, setRunSeed] = useState(0);
  const [reviewOnly, setReviewOnly] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const subjectMissedQuestions = useMemo(
    () =>
      QUESTIONS.filter(
        (q) => q.subject === subjectId && missedQuestionIds.includes(q.id)
      ),
    [subjectId, missedQuestionIds]
  );

  const missionQuestions = useMemo(() => {
    if (reviewOnly && subjectMissedQuestions.length > 0) {
      return shuffleArray(subjectMissedQuestions).slice(0, 10);
    }
    const filtered = QUESTIONS.filter((q) => q.subject === subjectId);
    return shuffleArray(filtered).slice(0, 10);
  }, [subjectId, runSeed, reviewOnly, subjectMissedQuestions]);

  const [gameState, setGameState] = useState<GameState>('PLAYING');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreakInRun, setMaxStreakInRun] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [correctIdsInRun, setCorrectIdsInRun] = useState<string[]>([]);
  const [wrongIdsInRun, setWrongIdsInRun] = useState<string[]>([]);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);

  // Per-question interaction states
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrectAnswer, setIsCorrectAnswer] = useState(false);
  const [selectedChoiceIdx, setSelectedChoiceIdx] = useState<number | null>(null);
  const [selectedFractionSlices, setSelectedFractionSlices] = useState<number[]>([]);
  const [wordBankIndices, setWordBankIndices] = useState<number[]>([]);
  const [placedWordIndices, setPlacedWordIndices] = useState<number[]>([]);
  const [sequenceBankIndices, setSequenceBankIndices] = useState<number[]>([]);
  const [placedSequenceIndices, setPlacedSequenceIndices] = useState<number[]>([]);
  const [shuffledItems, setShuffledItems] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);

  const currentQuestion: GameQuestion | undefined = missionQuestions[currentIndex];

  useEffect(() => () => stopSpeech(), []);

  // Initialize interactive state whenever currentQuestion changes
  useEffect(() => {
    stopSpeech();
    setIsSpeaking(false);
    if (!currentQuestion) return;
    setHasSubmitted(false);
    setIsCorrectAnswer(false);
    setSelectedChoiceIdx(null);
    setSelectedFractionSlices([]);
    setTimeLeft(QUESTION_TIME_LIMIT);

    if (currentQuestion.type === 'word_order') {
      const scrambled = shuffleArray(currentQuestion.correctWords);
      setShuffledItems(scrambled);
      setWordBankIndices(scrambled.map((_, idx) => idx));
      setPlacedWordIndices([]);
    } else if (currentQuestion.type === 'sequence_order') {
      const scrambled = shuffleArray(currentQuestion.correctSequence);
      setShuffledItems(scrambled);
      setSequenceBankIndices(scrambled.map((_, idx) => idx));
      setPlacedSequenceIndices([]);
    } else {
      setShuffledItems([]);
    }
  }, [currentQuestion]);

  // Timer effect for Tantangan mode
  useEffect(() => {
    if (mode !== 'tantangan' || gameState !== 'PLAYING' || hasSubmitted || !currentQuestion) {
      return;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, gameState, hasSubmitted, currentQuestion]);

  const handleTimeout = () => {
    if (hasSubmitted) return;
    soundFX.wrong();
    setHasSubmitted(true);
    setIsCorrectAnswer(false);
    setStreak(0);
    if (currentQuestion) {
      setWrongIdsInRun((prev) =>
        prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
      );
    }
  };

  const evaluateOutcome = (correct: boolean, basePoints: number) => {
    setHasSubmitted(true);
    setIsCorrectAnswer(correct);

    if (correct) {
      soundFX.correct();
      if (currentQuestion) {
        setCorrectIdsInRun((prev) =>
          prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
        );
      }
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreakInRun((prev) => Math.max(prev, nextStreak));
      setCorrectCount((prev) => prev + 1);
      const streakBonus = nextStreak >= 2 ? (nextStreak - 1) * 15 : 0;
      const modeBonus = mode === 'tantangan' ? Math.round(timeLeft * 2) : 0;
      setScore((prev) => prev + basePoints + streakBonus + modeBonus);
    } else {
      soundFX.wrong();
      if (currentQuestion) {
        setWrongIdsInRun((prev) =>
          prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id]
        );
      }
      setStreak(0);
    }
  };

  const handleChoiceSelect = (idx: number, q: MultipleChoiceQuestion) => {
    if (hasSubmitted) return;
    setSelectedChoiceIdx(idx);
    evaluateOutcome(idx === q.correctIndex, q.points);
  };

  const handleFractionSubmit = (q: FractionBuilderQuestion) => {
    if (hasSubmitted) return;
    const isMatch = selectedFractionSlices.length === q.targetNumerator;
    evaluateOutcome(isMatch, q.points);
  };

  const handleWordOrderSubmit = (q: WordOrderQuestion) => {
    if (hasSubmitted || placedWordIndices.length !== q.correctWords.length) return;
    const assembled = placedWordIndices.map((idx) => shuffledItems[idx]);
    const isMatch = assembled.every((word, i) => word === q.correctWords[i]);
    evaluateOutcome(isMatch, q.points);
  };

  const handleSequenceSubmit = (q: SequenceOrderQuestion) => {
    if (hasSubmitted || placedSequenceIndices.length !== q.correctSequence.length) return;
    const assembled = placedSequenceIndices.map((idx) => shuffledItems[idx]);
    const isMatch = assembled.every((step, i) => step === q.correctSequence[i]);
    evaluateOutcome(isMatch, q.points);
  };

  const handleNext = () => {
    stopSpeech();
    setIsSpeaking(false);
    soundFX.click();
    if (currentIndex + 1 < missionQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const totalCount = missionQuestions.length;
      const accuracy = totalCount > 0 ? correctCount / totalCount : 0;
      const stars = accuracy >= 0.85 ? 3 : accuracy >= 0.6 ? 2 : accuracy >= 0.3 ? 1 : 0;
      soundFX.victory();
      const unlocked = onCompleteMission({
        subjectId,
        score,
        correctCount,
        totalCount,
        maxStreakInRun,
        starsEarned: stars,
        correctQuestionIds: correctIdsInRun,
        wrongQuestionIds: wrongIdsInRun,
      });
      setNewlyUnlockedBadges(unlocked);
      setGameState('GAME_OVER');
    }
  };

  const handleRestart = (useReview = false) => {
    stopSpeech();
    setIsSpeaking(false);
    soundFX.click();
    setReviewOnly(useReview);
    setRunSeed((s) => s + 1);
    setGameState('PLAYING');
    setCurrentIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreakInRun(0);
    setCorrectCount(0);
    setCorrectIdsInRun([]);
    setWrongIdsInRun([]);
    setNewlyUnlockedBadges([]);
  };

  const handleToggleReadAloud = () => {
    if (!currentQuestion) return;
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    const lang = subjectId === 'inggris' ? 'en-US' : 'id-ID';
    setIsSpeaking(true);
    speakText(currentQuestion.prompt, lang, () => setIsSpeaking(false));
  };

  // Keyboard shortcut support for multiple choice (1-4) and Enter to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING' || !currentQuestion) return;
      if (!hasSubmitted && currentQuestion.type === 'multiple_choice') {
        const num = Number(e.key);
        if (num >= 1 && num <= currentQuestion.options.length) {
          handleChoiceSelect(num - 1, currentQuestion);
        }
      } else if (hasSubmitted && e.key === 'Enter') {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameState, currentQuestion, hasSubmitted, selectedChoiceIdx]);

  if (gameState === 'GAME_OVER') {
    const totalCount = missionQuestions.length;
    const accuracy = Math.round((correctCount / totalCount) * 100);
    const stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : accuracy >= 30 ? 1 : 0;

    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 text-center">
          <p className="text-sm font-medium text-slate-500 mb-1">
            Misi Selesai · {subjectMeta.title}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
            {stars === 3
              ? 'Luar Biasa! Hasil Sempurna!'
              : stars === 2
                ? 'Bagus Sekali! Terus Berlatih!'
                : 'Hebat Sudah Mencoba!'}
          </h1>

          {/* 3-Star Rating Display */}
          <div className="flex items-center justify-center gap-3 my-6" aria-label={`Meraih ${stars} dari 3 bintang`}>
            {[1, 2, 3].map((n) => (
              <Star
                key={n}
                className={`w-10 h-10 transition-transform ${
                  n <= stars
                    ? 'text-amber-400 fill-amber-400'
                    : 'text-slate-200 fill-slate-100'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>

          {/* Score Breakdown Row */}
          <div className="grid grid-cols-3 gap-4 py-5 border-y border-slate-100 my-6">
            <div>
              <p className="text-xs text-slate-500 mb-1">Skor Akhir</p>
              <p className="font-mono text-2xl font-bold text-blue-700 tabular-nums">{score}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Jawaban Benar</p>
              <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                {correctCount}/{totalCount}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500 mb-1">Kombo Terbaik</p>
              <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                {maxStreakInRun}x
              </p>
            </div>
          </div>

          {newlyUnlockedBadges.length > 0 && (
            <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-left">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-900 mb-1">
                <Award className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>Lencana Baru Terbuka!</span>
              </div>
              <p className="text-sm text-amber-800">
                {newlyUnlockedBadges
                  .map((id) => BADGES.find((b) => b.id === id)?.title)
                  .filter(Boolean)
                  .join(', ')}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleRestart(false)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Main Lagi</span>
            </button>
            {subjectMissedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => handleRestart(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 rounded-lg transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Latih Soal Salah ({subjectMissedQuestions.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                soundFX.click();
                onExit();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Pilih Misi Lain</span>
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!currentQuestion) return null;

  const progressPercent = Math.round(((currentIndex + 1) / missionQuestions.length) * 100);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Unobtrusive Top Game HUD */}
      <div className="bg-white border border-slate-200 rounded-xl px-4 py-3 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundFX.click();
              onExit();
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Keluar</span>
          </button>
          <span className="text-slate-300" aria-hidden="true">|</span>
          <span className="font-display text-sm sm:text-base font-bold text-slate-900 truncate">
            {subjectMeta.shortTitle}
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 text-sm">
          <div className="font-mono font-semibold text-slate-700 tabular-nums">
            Soal {currentIndex + 1}/{missionQuestions.length}
          </div>
          <div className="font-mono font-bold text-blue-700 tabular-nums">
            Skor: {score}
          </div>
          <div className="hidden sm:block font-mono font-semibold text-emerald-700 tabular-nums">
            Kombo: {streak}x
          </div>
          {mode === 'tantangan' && (
            <div
              className={`inline-flex items-center gap-1 font-mono font-bold tabular-nums ${
                timeLeft <= 6 ? 'text-red-600' : 'text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>{timeLeft}d</span>
            </div>
          )}
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan suara efek' : 'Aktifkan suara efek'}
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Progress Bar & Quick Tools (Rangkuman + Latih Soal Salah) */}
      <div className="space-y-3 mb-5">
        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundFX.click();
                setShowSummary((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              <span>Rangkuman Materi</span>
              {showSummary ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>

            {subjectMissedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => handleRestart(!reviewOnly)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
                  reviewOnly
                    ? 'bg-amber-600 border-amber-700 text-white'
                    : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
                }`}
              >
                <span>
                  {reviewOnly
                    ? 'Mode Latih Soal Salah (Aktif)'
                    : `Latih Soal Salah (${subjectMissedQuestions.length})`}
                </span>
              </button>
            )}
          </div>
        </div>

        {showSummary && summary && (
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="font-display text-base font-bold text-slate-900">
              {summary.title}
            </h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-5">
              {summary.keyPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {summary.quickExamples.map((ex, i) => (
                <div key={i} className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs">
                  <span className="font-semibold text-slate-900">{ex.label}: </span>
                  <span className="text-slate-700">{ex.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Active Play Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 mb-3">
          <span>{subjectMeta.title} · {currentQuestion.topic}</span>
          <div className="flex items-center gap-3">
            {speechAvailable && (
              <button
                type="button"
                onClick={handleToggleReadAloud}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-semibold transition-colors ${
                  isSpeaking
                    ? 'bg-blue-600 border-blue-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <AudioLines className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSpeaking ? 'Hentikan Suara' : 'Bacakan Soal'}</span>
              </button>
            )}
            <span className="font-mono tabular-nums">+{currentQuestion.points} poin</span>
          </div>
        </div>

        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-6">
          {currentQuestion.prompt}
        </h2>

        {/* Mechanic 1: Multiple Choice */}
        {currentQuestion.type === 'multiple_choice' && (
          <div>
            {currentQuestion.visualFormula && (
              <div className="mb-5 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-base font-bold text-slate-800 inline-block">
                {currentQuestion.visualFormula}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedChoiceIdx === idx;
                const isCorrectOption = idx === currentQuestion.correctIndex;

                let btnStyle =
                  'bg-slate-50 hover:bg-blue-50/70 border-slate-200 hover:border-blue-300 text-slate-800';
                if (hasSubmitted) {
                  if (isCorrectOption) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                  } else if (isSelected) {
                    btnStyle = 'bg-red-50 border-red-400 text-red-900';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => handleChoiceSelect(idx, currentQuestion)}
                    className={`min-h-[56px] px-4 py-3.5 rounded-xl border text-left text-sm sm:text-base transition-colors flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${btnStyle}`}
                  >
                    <span className="w-7 h-7 rounded-lg bg-white border border-slate-300 flex items-center justify-center font-mono text-xs font-bold text-slate-700 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="flex-1">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mechanic 2: Interactive Fraction Builder */}
        {currentQuestion.type === 'fraction_builder' && (
          <div className="space-y-6">
            {currentQuestion.contextLabel && (
              <p className="text-sm text-slate-600">{currentQuestion.contextLabel}</p>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 py-4 bg-slate-50 rounded-xl border border-slate-200 p-6">
              {currentQuestion.shape === 'circle' ? (
                <svg viewBox="0 0 200 200" className="w-48 h-48 shrink-0" role="group" aria-label="Potongan pizza pecahan">
                  {Array.from({ length: currentQuestion.targetDenominator }, (_, idx) => {
                    const cx = 100;
                    const cy = 100;
                    const r = 86;
                    const start = (idx * 2 * Math.PI) / currentQuestion.targetDenominator - Math.PI / 2;
                    const end = ((idx + 1) * 2 * Math.PI) / currentQuestion.targetDenominator - Math.PI / 2;
                    const x1 = cx + r * Math.cos(start);
                    const y1 = cy + r * Math.sin(start);
                    const x2 = cx + r * Math.cos(end);
                    const y2 = cy + r * Math.sin(end);
                    const largeArc = end - start > Math.PI ? 1 : 0;
                    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
                    const isFilled = selectedFractionSlices.includes(idx);

                    return (
                      <path
                        key={idx}
                        d={d}
                        fill={isFilled ? '#2563EB' : '#FFFFFF'}
                        stroke="#1E293B"
                        strokeWidth="2.5"
                        className={hasSubmitted ? 'cursor-default' : 'cursor-pointer hover:opacity-90 transition-opacity'}
                        onClick={() => {
                          if (hasSubmitted) return;
                          soundFX.tileSelect();
                          setSelectedFractionSlices((prev) =>
                            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                          );
                        }}
                      />
                    );
                  })}
                </svg>
              ) : (
                <div className="w-full max-w-md flex h-16 rounded-xl overflow-hidden border-2 border-slate-800 bg-white">
                  {Array.from({ length: currentQuestion.targetDenominator }, (_, idx) => {
                    const isFilled = selectedFractionSlices.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={hasSubmitted}
                        aria-label={`Bagian ${idx + 1} dari ${currentQuestion.targetDenominator}`}
                        onClick={() => {
                          soundFX.tileSelect();
                          setSelectedFractionSlices((prev) =>
                            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
                          );
                        }}
                        className={`flex-1 border-r last:border-r-0 border-slate-800 transition-colors cursor-pointer ${
                          isFilled ? 'bg-blue-600' : 'bg-white hover:bg-blue-50'
                        }`}
                      />
                    );
                  })}
                </div>
              )}

              <div className="text-center">
                <p className="text-xs font-medium text-slate-500 mb-1">Pecahan Pilihanmu</p>
                <div className="font-mono text-4xl font-bold text-blue-700 tabular-nums">
                  {selectedFractionSlices.length}/{currentQuestion.targetDenominator}
                </div>
                <p className="text-xs text-slate-500 mt-1">Ketuk potongan untuk mewarnai</p>
              </div>
            </div>

            {!hasSubmitted && (
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedFractionSlices([])}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Ulangi
                </button>
                <button
                  type="button"
                  onClick={() => handleFractionSubmit(currentQuestion)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Periksa Jawaban
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mechanic 3: Interactive Word Order (SPOK Sentence Builder) */}
        {currentQuestion.type === 'word_order' && (
          <div className="space-y-5">
            {currentQuestion.structureLabel && (
              <p className="text-xs font-medium text-slate-500">
                Petunjuk Pola: {currentQuestion.structureLabel}
              </p>
            )}

            {/* Answer Tray */}
            <div className="min-h-[76px] p-4 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap items-center gap-2">
              {placedWordIndices.length === 0 ? (
                <span className="text-sm text-slate-400">
                  Ketuk kotak kata di bawah untuk menyusun kalimat di sini...
                </span>
              ) : (
                placedWordIndices.map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={hasSubmitted}
                    onClick={() => {
                      soundFX.tileSelect();
                      setPlacedWordIndices((prev) => prev.filter((i) => i !== idx));
                      setWordBankIndices((prev) => [...prev, idx]);
                    }}
                    className="px-3.5 py-2 bg-blue-600 text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    {shuffledItems[idx]}
                  </button>
                ))
              )}
            </div>

            {/* Word Bank */}
            <div className="flex flex-wrap gap-2.5">
              {wordBankIndices.map((idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    soundFX.tileSelect();
                    setWordBankIndices((prev) => prev.filter((i) => i !== idx));
                    setPlacedWordIndices((prev) => [...prev, idx]);
                  }}
                  className="px-3.5 py-2 bg-white border border-slate-300 hover:border-blue-500 text-slate-800 text-sm sm:text-base font-medium rounded-lg transition-colors"
                >
                  {shuffledItems[idx]}
                </button>
              ))}
            </div>

            {!hasSubmitted && (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPlacedWordIndices([]);
                    setWordBankIndices(shuffledItems.map((_, i) => i));
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Ulangi
                </button>
                <button
                  type="button"
                  disabled={placedWordIndices.length !== currentQuestion.correctWords.length}
                  onClick={() => handleWordOrderSubmit(currentQuestion)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Periksa Kalimat
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mechanic 4: Interactive Sequence Order (Food Chain / Metamorphosis / Pancasila) */}
        {currentQuestion.type === 'sequence_order' && (
          <div className="space-y-5">
            {/* Ordered Steps Tray */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300">
              {currentQuestion.correctSequence.map((_, slotIdx) => {
                const placedIdx = placedSequenceIndices[slotIdx];
                const hasItem = placedIdx !== undefined;
                return (
                  <div
                    key={slotIdx}
                    className="flex items-center gap-3 p-3 rounded-lg bg-white border border-slate-200 min-h-[54px]"
                  >
                    <span className="w-6 h-6 rounded-md bg-slate-100 font-mono text-xs font-bold text-slate-700 flex items-center justify-center shrink-0">
                      {slotIdx + 1}
                    </span>
                    {hasItem ? (
                      <button
                        type="button"
                        disabled={hasSubmitted}
                        onClick={() => {
                          soundFX.tileSelect();
                          setPlacedSequenceIndices((prev) => prev.filter((i) => i !== placedIdx));
                          setSequenceBankIndices((prev) => [...prev, placedIdx]);
                        }}
                        className="text-left text-sm font-semibold text-blue-700 hover:underline flex-1"
                      >
                        {shuffledItems[placedIdx]}
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">Pilih langkah ke-{slotIdx + 1}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Available Sequence Options */}
            <div className="flex flex-wrap gap-2.5">
              {sequenceBankIndices.map((idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={hasSubmitted}
                  onClick={() => {
                    soundFX.tileSelect();
                    setSequenceBankIndices((prev) => prev.filter((i) => i !== idx));
                    setPlacedSequenceIndices((prev) => [...prev, idx]);
                  }}
                  className="px-4 py-2.5 bg-white border border-slate-300 hover:border-blue-500 text-slate-800 text-sm font-medium rounded-lg transition-colors"
                >
                  {shuffledItems[idx]}
                </button>
              ))}
            </div>

            {!hasSubmitted && (
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setPlacedSequenceIndices([]);
                    setSequenceBankIndices(shuffledItems.map((_, i) => i));
                  }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  Ulangi
                </button>
                <button
                  type="button"
                  disabled={placedSequenceIndices.length !== currentQuestion.correctSequence.length}
                  onClick={() => handleSequenceSubmit(currentQuestion)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Periksa Urutan
                </button>
              </div>
            )}
          </div>
        )}

        {/* Instant Explanation & Next Action Feedback */}
        {hasSubmitted && (
          <div
            className={`mt-6 p-5 rounded-xl border ${
              isCorrectAnswer
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-red-50 border-red-200'
            }`}
          >
            <div className="flex items-start gap-3">
              {isCorrectAnswer ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div className="flex-1 space-y-1.5">
                <p
                  className={`font-display font-bold text-base ${
                    isCorrectAnswer ? 'text-emerald-900' : 'text-red-900'
                  }`}
                >
                  {isCorrectAnswer
                    ? 'Tepat Sekali!'
                    : timeLeft === 0 && mode === 'tantangan'
                      ? 'Waktu Habis! Yuk simak pembahasannya:'
                      : 'Belum Tepat, Yuk Pelajari:'}
                </p>
                {!isCorrectAnswer && currentQuestion.type === 'word_order' && (
                  <p className="text-sm font-semibold text-slate-900">
                    Urutan tepat: {currentQuestion.correctWords.join(' ')}
                  </p>
                )}
                {!isCorrectAnswer && currentQuestion.type === 'sequence_order' && (
                  <p className="text-sm font-semibold text-slate-900">
                    Urutan tepat: {currentQuestion.correctSequence.join(' → ')}
                  </p>
                )}
                {!isCorrectAnswer && currentQuestion.type === 'fraction_builder' && (
                  <p className="text-sm font-semibold text-slate-900">
                    Target pecahan: {currentQuestion.targetNumerator}/{currentQuestion.targetDenominator}
                  </p>
                )}
                <p className="text-sm text-slate-700 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <span>{currentIndex + 1 < missionQuestions.length ? 'Lanjut' : 'Lihat Hasil'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
