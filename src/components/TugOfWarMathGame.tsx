import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, RotateCcw, Sparkles, Trophy, Users } from 'lucide-react';
import { ACTIVE_GRADE } from '../config/grade';
import { soundFX } from '../utils/sound';

interface TugOfWarMathGameProps {
  totalWins: number;
  onWin: (bonusXp: number) => void;
}

type TugMode = 'vs_bot' | 'two_player';

interface MathChallenge {
  prompt: string;
  options: number[];
  answer: number;
}

function makeChallenge(): MathChallenge {
  const opPick = Math.random();
  let a = 0;
  let b = 0;
  let answer = 0;
  let prompt = '';

  if (ACTIVE_GRADE === 1) {
    // Kelas 1: + dan - hingga 20
    if (opPick < 0.55) {
      a = 1 + Math.floor(Math.random() * 10);
      b = 1 + Math.floor(Math.random() * 10);
      answer = a + b;
      prompt = `${a} + ${b} = ?`;
    } else {
      a = 6 + Math.floor(Math.random() * 14);
      b = 1 + Math.floor(Math.random() * (a - 1));
      answer = a - b;
      prompt = `${a} - ${b} = ?`;
    }
  } else if (ACTIVE_GRADE === 2) {
    // Kelas 2: +, - hingga 100 dan perkalian dasar 2..5
    if (opPick < 0.4) {
      a = 10 + Math.floor(Math.random() * 40);
      b = 5 + Math.floor(Math.random() * 35);
      answer = a + b;
      prompt = `${a} + ${b} = ?`;
    } else if (opPick < 0.75) {
      a = 20 + Math.floor(Math.random() * 50);
      b = 5 + Math.floor(Math.random() * (a - 8));
      answer = a - b;
      prompt = `${a} - ${b} = ?`;
    } else {
      a = 2 + Math.floor(Math.random() * 4);
      b = 2 + Math.floor(Math.random() * 8);
      answer = a * b;
      prompt = `${a} × ${b} = ?`;
    }
  } else if (ACTIVE_GRADE >= 5) {
    // Kelas 5-6: bilangan lebih besar + operasi perkalian/pembagian menantang
    if (opPick < 0.3) {
      a = 25 + Math.floor(Math.random() * 75);
      b = 18 + Math.floor(Math.random() * 65);
      answer = a + b;
      prompt = `${a} + ${b} = ?`;
    } else if (opPick < 0.55) {
      a = 60 + Math.floor(Math.random() * 90);
      b = 15 + Math.floor(Math.random() * (a - 20));
      answer = a - b;
      prompt = `${a} - ${b} = ?`;
    } else if (opPick < 0.8) {
      a = 6 + Math.floor(Math.random() * 12);
      b = 5 + Math.floor(Math.random() * 11);
      answer = a * b;
      prompt = `${a} × ${b} = ?`;
    } else {
      b = 4 + Math.floor(Math.random() * 9);
      answer = 5 + Math.floor(Math.random() * 14);
      a = b * answer;
      prompt = `${a} ÷ ${b} = ?`;
    }
  } else {
    // Kelas 3-4: +, -, ×, ÷ seimbang
    if (opPick < 0.35) {
      a = 12 + Math.floor(Math.random() * 45);
      b = 11 + Math.floor(Math.random() * 39);
      answer = a + b;
      prompt = `${a} + ${b} = ?`;
    } else if (opPick < 0.65) {
      a = 35 + Math.floor(Math.random() * 55);
      b = 10 + Math.floor(Math.random() * (a - 15));
      answer = a - b;
      prompt = `${a} - ${b} = ?`;
    } else if (opPick < 0.85) {
      a = 3 + Math.floor(Math.random() * 10);
      b = 4 + Math.floor(Math.random() * 9);
      answer = a * b;
      prompt = `${a} × ${b} = ?`;
    } else {
      b = 2 + Math.floor(Math.random() * 8);
      answer = 3 + Math.floor(Math.random() * 11);
      a = b * answer;
      prompt = `${a} ÷ ${b} = ?`;
    }
  }

  const wrongSet = new Set<number>([answer]);
  while (wrongSet.size < 4) {
    const spread = ACTIVE_GRADE === 1 ? 5 : 9;
    const delta = (Math.floor(Math.random() * spread) + 1) * (Math.random() < 0.5 ? 1 : -1);
    const candidate = answer + delta;
    if (candidate > 0) wrongSet.add(candidate);
  }
  const options = Array.from(wrongSet).sort(() => Math.random() - 0.5);
  return { prompt, options, answer };
}

export function TugOfWarMathGame({ totalWins, onWin }: TugOfWarMathGameProps) {
  const [mode, setMode] = useState<TugMode>('vs_bot');
  const [ropePos, setRopePos] = useState<number>(0); // -5 (P1 wins) to +5 (P2/Bot wins)
  const [p1Challenge, setP1Challenge] = useState<MathChallenge>(() => makeChallenge());
  const [p2Challenge, setP2Challenge] = useState<MathChallenge>(() => makeChallenge());
  const [p1Streak, setP1Streak] = useState(0);
  const [p2Streak, setP2Streak] = useState(0);
  const [winner, setWinner] = useState<'p1' | 'p2' | null>(null);
  const [bannerText, setBannerText] = useState(
    'Jawab soal lebih cepat untuk menarik tali ke sisimu!'
  );

  const timersRef = useRef<number[]>([]);
  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const p2Label = mode === 'vs_bot' ? 'Bot Pintar' : 'Pemain 2';

  const resetGame = (nextMode?: TugMode) => {
    clearTimers();
    soundFX.click();
    if (nextMode) setMode(nextMode);
    setRopePos(0);
    setP1Challenge(makeChallenge());
    setP2Challenge(makeChallenge());
    setP1Streak(0);
    setP2Streak(0);
    setWinner(null);
    setBannerText('Jawab soal lebih cepat untuk menarik tali ke sisimu!');
  };

  const applyPull = useCallback(
    (side: 'p1' | 'p2', power: number) => {
      setRopePos((prev) => {
        if (winner !== null) return prev;
        const next = side === 'p1' ? Math.max(-5, prev - power) : Math.min(5, prev + power);
        if (next <= -5) {
          soundFX.victory();
          setWinner('p1');
          setBannerText('Hore! Pemain 1 berhasil menarik bendera melewati garis!');
          onWin(mode === 'vs_bot' ? 80 : 50);
        } else if (next >= 5) {
          if (mode === 'two_player') {
            soundFX.victory();
            onWin(50);
          } else {
            soundFX.wrong();
          }
          setWinner('p2');
          setBannerText(`${p2Label} berhasil menarik bendera lebih dulu!`);
        }
        return next;
      });
    },
    [mode, onWin, p2Label, winner]
  );

  // Bot automatic pull loop in vs_bot mode
  useEffect(() => {
    if (mode !== 'vs_bot' || winner !== null) return;
    const delay = 2400 + Math.floor(Math.random() * 900);
    const id = window.setTimeout(() => {
      const botAccurate = Math.random() < 0.78;
      if (botAccurate) {
        soundFX.tileSelect();
        setP2Streak((s) => s + 1);
        setBannerText('Bot Pintar menjawab tepat dan menarik tali!');
        applyPull('p2', 1);
      } else {
        setP2Streak(0);
        setBannerText('Bot Pintar meleset! Kesempatanmu menarik tali!');
      }
      setP2Challenge(makeChallenge());
    }, delay);
    timersRef.current.push(id);
    return () => window.clearTimeout(id);
  }, [mode, winner, p2Challenge, applyPull]);

  const handleAnswer = (side: 'p1' | 'p2', picked: number) => {
    if (winner !== null) return;
    const challenge = side === 'p1' ? p1Challenge : p2Challenge;

    if (picked === challenge.answer) {
      soundFX.correct();
      if (side === 'p1') {
        const nextStreak = p1Streak + 1;
        setP1Streak(nextStreak);
        const pullPower = nextStreak >= 3 ? 2 : 1;
        setBannerText(
          pullPower === 2
            ? 'Kombo 3x! Pemain 1 menarik tali 2 langkah sekaligus!'
            : 'Tepat! Pemain 1 menarik tali!'
        );
        applyPull('p1', pullPower);
        setP1Challenge(makeChallenge());
      } else {
        const nextStreak = p2Streak + 1;
        setP2Streak(nextStreak);
        const pullPower = nextStreak >= 3 ? 2 : 1;
        setBannerText(
          pullPower === 2
            ? 'Kombo 3x! Pemain 2 menarik tali 2 langkah sekaligus!'
            : 'Tepat! Pemain 2 menarik tali!'
        );
        applyPull('p2', pullPower);
        setP2Challenge(makeChallenge());
      }
    } else {
      soundFX.wrong();
      if (side === 'p1') {
        setP1Streak(0);
        setP1Challenge(makeChallenge());
        setBannerText('Kurang tepat, Pemain 1 coba soal baru lagi!');
      } else {
        setP2Streak(0);
        setP2Challenge(makeChallenge());
        setBannerText('Kurang tepat, Pemain 2 coba soal baru lagi!');
      }
    }
  };

  // Marker position in percentage (0% = P1 win, 50% = center, 100% = P2 win)
  const flagPercent = ((ropePos + 5) / 10) * 100;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Tarik Tambang Hitung Cepat
          </h2>
          <p className="text-sm text-slate-600">
            Jawab soal berhitung cepat! 3 jawaban benar beruntun menarik tali 2 langkah sekaligus.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => resetGame('vs_bot')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'vs_bot' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lawan Bot</span>
            </button>
            <button
              type="button"
              onClick={() => resetGame('two_player')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'two_player' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Main Berdua (1 Layar)</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => resetGame()}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      {/* Animated Tug-of-War Track */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-blue-700">Pemain 1 (Garis Menang)</span>
          <span className="font-mono text-slate-500 tabular-nums">Menang: {totalWins}x</span>
          <span className="text-red-700">{p2Label} (Garis Menang)</span>
        </div>

        <div className="relative h-12 bg-white border border-slate-300 rounded-xl overflow-hidden flex items-center px-3">
          {/* Win zones */}
          <div className="absolute left-0 top-0 bottom-0 w-10 bg-blue-100 border-r-2 border-dashed border-blue-500" />
          <div className="absolute right-0 top-0 bottom-0 w-10 bg-red-100 border-l-2 border-dashed border-red-500" />
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-300 -translate-x-1/2" />
          {/* Rope */}
          <div className="w-full h-2.5 bg-amber-600 rounded-full relative z-10" />
          {/* Moving Marker Flag */}
          <div
            style={{ left: `${flagPercent}%` }}
            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-200"
          >
            <div className="w-7 h-7 rounded-full bg-slate-900 border-2 border-white shadow flex items-center justify-center text-[11px] font-bold text-white">
              ⚑
            </div>
          </div>
        </div>

        <p className="text-center text-sm font-medium text-slate-700">{bannerText}</p>
      </div>

      {winner !== null ? (
        <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
          <div className="inline-flex items-center gap-2 font-display text-lg font-bold text-emerald-900">
            <Trophy className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            <span>
              {winner === 'p1'
                ? `Pemain 1 Menang! (+${mode === 'vs_bot' ? 80 : 50} XP)`
                : `${p2Label} Menang!`}
            </span>
          </div>
          <div>
            <button
              type="button"
              onClick={() => resetGame()}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              Main Tarik Tambang Lagi
            </button>
          </div>
        </div>
      ) : (
        <div
          className={`grid gap-5 ${
            mode === 'two_player' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-xl mx-auto'
          }`}
        >
          {/* Player 1 Panel */}
          <div className="p-5 rounded-xl bg-blue-50/70 border border-blue-200 space-y-4">
            <div className="flex items-center justify-between text-xs font-bold text-blue-800">
              <span>Pemain 1</span>
              <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Kombo: {p1Streak}x
              </span>
            </div>
            <div className="py-3 bg-white border border-blue-200 rounded-xl text-center font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
              {p1Challenge.prompt}
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {p1Challenge.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleAnswer('p1', opt)}
                  className="min-h-[52px] bg-white hover:bg-blue-600 hover:text-white border border-blue-300 rounded-xl font-mono text-lg font-bold text-slate-900 transition-colors tabular-nums"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Player 2 Panel (Only interactive in 2-player mode) */}
          {mode === 'two_player' && (
            <div className="p-5 rounded-xl bg-red-50/70 border border-red-200 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold text-red-800">
                <span>Pemain 2</span>
                <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  Kombo: {p2Streak}x
                </span>
              </div>
              <div className="py-3 bg-white border border-red-200 rounded-xl text-center font-mono text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                {p2Challenge.prompt}
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {p2Challenge.options.map((opt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleAnswer('p2', opt)}
                    className="min-h-[52px] bg-white hover:bg-red-600 hover:text-white border border-red-300 rounded-xl font-mono text-lg font-bold text-slate-900 transition-colors tabular-nums"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
