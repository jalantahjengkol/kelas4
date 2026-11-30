import { useEffect, useRef, useState } from 'react';
import { GRADE_LABEL } from '../config/grade';
import {
  Gamepad2,
  Sparkles,
  RotateCcw,
  Trophy,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Play,
  Dices,
  Grid2x2,
  Swords,
  Type,
} from 'lucide-react';
import { soundFX } from '../utils/sound';
import { SnakesLaddersGame } from './SnakesLaddersGame';
import { LudoGame } from './LudoGame';
import { TugOfWarMathGame } from './TugOfWarMathGame';
import { WordScrambleGame } from './WordScrambleGame';

type FunGameTab =
  | 'ludo'
  | 'ulartangga'
  | 'tariktambang'
  | 'susunkata'
  | 'tangkap'
  | 'memori'
  | 'tekateki';

interface FunGamesZoneProps {
  ludoWins: number;
  snakesWins: number;
  tugWins: number;
  wordScrambleWins: number;
  arcadeBestScore: number;
  memoryBestMoves: number;
  onLudoWin: (bonusXp: number) => void;
  onSnakesWin: (bonusXp: number) => void;
  onTugWin: (bonusXp: number) => void;
  onWordScrambleSolve: (bonusXp: number) => void;
  onArcadeFinish: (score: number) => void;
  onMemoryWin: (moves: number, bonusXp: number) => void;
  onRiddleCorrect: (points: number) => void;
}

// ---------- Mini-Game 1: Tangkap Bintang & Buah (2D Canvas Arcade) ----------
interface FallingItem {
  x: number;
  y: number;
  speed: number;
  kind: 'star' | 'apple' | 'cloud';
}

function CatchStarGame({
  bestScore,
  onFinish,
}: {
  bestScore: number;
  onFinish: (score: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'PLAYING' | 'DONE'>('IDLE');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(40);
  const basketXRef = useRef(210);
  const keysRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });
  const scoreRef = useRef(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = true;
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keysRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keysRef.current.right = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    if (status !== 'PLAYING') return;

    const timerId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timerId);
          soundFX.victory();
          setStatus('DONE');
          onFinish(scoreRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [status, onFinish]);

  useEffect(() => {
    if (status !== 'PLAYING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let frameCount = 0;
    const items: FallingItem[] = [];
    const W = canvas.width;
    const H = canvas.height;
    const basketW = 84;
    const basketH = 22;

    const loop = () => {
      frameCount++;

      // Move basket
      if (keysRef.current.left) basketXRef.current = Math.max(0, basketXRef.current - 6.5);
      if (keysRef.current.right) basketXRef.current = Math.min(W - basketW, basketXRef.current + 6.5);

      // Spawn falling items every ~34 frames
      if (frameCount % 34 === 0) {
        const r = Math.random();
        const kind: FallingItem['kind'] = r < 0.55 ? 'star' : r < 0.82 ? 'apple' : 'cloud';
        items.push({
          x: 24 + Math.random() * (W - 48),
          y: -18,
          speed: 2.3 + Math.random() * 1.9,
          kind,
        });
      }

      // Draw sky background
      ctx.fillStyle = '#EFF6FF';
      ctx.fillRect(0, 0, W, H);

      // Subtle rolling grass floor
      ctx.fillStyle = '#DCFCE7';
      ctx.fillRect(0, H - 24, W, 24);

      // Update and draw falling items
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;

        // Collision with basket
        const bx = basketXRef.current;
        const by = H - 42;
        if (it.y + 14 >= by && it.y - 14 <= by + basketH && it.x >= bx - 10 && it.x <= bx + basketW + 10) {
          if (it.kind === 'star') {
            scoreRef.current += 10;
            soundFX.correct();
          } else if (it.kind === 'apple') {
            scoreRef.current += 15;
            soundFX.tileSelect();
          } else {
            scoreRef.current = Math.max(0, scoreRef.current - 10);
            soundFX.wrong();
          }
          setScore(scoreRef.current);
          items.splice(i, 1);
          continue;
        }

        if (it.y > H + 25) {
          items.splice(i, 1);
          continue;
        }

        // Draw item shape
        ctx.save();
        ctx.translate(it.x, it.y);
        if (it.kind === 'star') {
          ctx.fillStyle = '#F59E0B';
          ctx.strokeStyle = '#B45309';
          ctx.lineWidth = 2;
          ctx.beginPath();
          for (let s = 0; s < 5; s++) {
            const outerA = (s * 2 * Math.PI) / 5 - Math.PI / 2;
            const innerA = outerA + Math.PI / 5;
            const ox = Math.cos(outerA) * 14;
            const oy = Math.sin(outerA) * 14;
            const ix = Math.cos(innerA) * 6;
            const iy = Math.sin(innerA) * 6;
            if (s === 0) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
            ctx.lineTo(ix, iy);
          }
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else if (it.kind === 'apple') {
          ctx.fillStyle = '#EF4444';
          ctx.beginPath();
          ctx.arc(0, 2, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#16A34A';
          ctx.beginPath();
          ctx.ellipse(3, -11, 5, 3, -0.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Dark spiky thundercloud (dodge!)
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.arc(-6, 2, 9, 0, Math.PI * 2);
          ctx.arc(6, 2, 9, 0, Math.PI * 2);
          ctx.arc(0, -4, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#FACC15';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(1, 5);
          ctx.lineTo(-4, 13);
          ctx.lineTo(2, 13);
          ctx.lineTo(-2, 20);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Draw basket
      const bx = basketXRef.current;
      const by = H - 42;
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.roundRect(bx, by, basketW, basketH, 8);
      ctx.fill();
      ctx.fillStyle = '#1E40AF';
      ctx.fillRect(bx + 6, by + 5, basketW - 12, 5);

      animId = window.requestAnimationFrame(loop);
    };

    animId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(animId);
  }, [status]);

  const startGame = () => {
    soundFX.click();
    scoreRef.current = 0;
    basketXRef.current = 210;
    setScore(0);
    setTimeLeft(40);
    setStatus('PLAYING');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (status !== 'PLAYING' || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const scaleX = canvasRef.current.width / rect.width;
    const localX = (e.clientX - rect.left) * scaleX;
    basketXRef.current = Math.max(0, Math.min(canvasRef.current.width - 84, localX - 42));
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Tangkap Bintang & Apel
          </h2>
          <p className="text-sm text-slate-600">
            Tangkap bintang (+10) dan apel merah (+15), hindari awan petir (-10)!
          </p>
        </div>

        <div className="flex items-center gap-5 font-mono text-sm font-bold tabular-nums">
          <span className="text-blue-700">Skor: {score}</span>
          <span className={timeLeft <= 8 ? 'text-red-600' : 'text-slate-700'}>
            Waktu: {timeLeft}d
          </span>
          <span className="text-amber-600">Rekor: {Math.max(bestScore, score)}</span>
        </div>
      </div>

      <div className="relative flex flex-col items-center">
        <canvas
          ref={canvasRef}
          width={500}
          height={320}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          className="w-full max-w-[500px] h-auto rounded-xl border border-slate-200 touch-none bg-blue-50"
        />

        {status !== 'PLAYING' && (
          <div className="mt-4 flex flex-col items-center gap-3 text-center">
            {status === 'DONE' && (
              <p className="font-display text-lg font-bold text-emerald-700">
                Hebat! Kamu mengumpulkan {score} poin dan bonus +{Math.round(score / 2)} XP!
              </p>
            )}
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{status === 'DONE' ? 'Main Lagi' : 'Mulai Tangkap Bintang'}</span>
            </button>
          </div>
        )}

        {status === 'PLAYING' && (
          <div className="mt-3 flex items-center gap-4">
            <button
              type="button"
              onPointerDown={() => (keysRef.current.left = true)}
              onPointerUp={() => (keysRef.current.left = false)}
              onPointerLeave={() => (keysRef.current.left = false)}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 active:bg-blue-100 rounded-xl border border-slate-300 font-semibold text-slate-800 inline-flex items-center gap-1 select-none"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              <span>Kiri</span>
            </button>
            <button
              type="button"
              onPointerDown={() => (keysRef.current.right = true)}
              onPointerUp={() => (keysRef.current.right = false)}
              onPointerLeave={() => (keysRef.current.right = false)}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 active:bg-blue-100 rounded-xl border border-slate-300 font-semibold text-slate-800 inline-flex items-center gap-1 select-none"
            >
              <span>Kanan</span>
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ---------- Mini-Game 2: Cocok Kartu Nusantara (Memory Flip Game) ----------
interface MemoryCardItem {
  uid: number;
  pairId: string;
  label: string;
  color: string;
  symbol: string;
}

const MEMORY_PAIRS = [
  { pairId: 'garuda', label: 'Garuda', color: '#D97706', symbol: '★' },
  { pairId: 'angklung', label: 'Angklung', color: '#059669', symbol: '♫' },
  { pairId: 'perahu', label: 'Pinisi', color: '#2563EB', symbol: '⛵' },
  { pairId: 'komodo', label: 'Komodo', color: '#DC2626', symbol: '❖' },
  { pairId: 'gunung', label: 'Bromo', color: '#0D9488', symbol: '▲' },
  { pairId: 'batik', label: 'Batik', color: '#7C3AED', symbol: '✿' },
];

function buildDeck(): MemoryCardItem[] {
  const doubled = [...MEMORY_PAIRS, ...MEMORY_PAIRS].map((item, idx) => ({
    ...item,
    uid: idx,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

function MemoryMatchGame({
  bestMoves,
  onWin,
}: {
  bestMoves: number;
  onWin: (moves: number, bonusXp: number) => void;
}) {
  const [cards, setCards] = useState<MemoryCardItem[]>(() => buildDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isWon = matchedIds.length === MEMORY_PAIRS.length;

  const handleCardClick = (index: number) => {
    if (locked || isWon) return;
    if (flippedIndices.includes(index) || matchedIds.includes(cards[index].pairId)) return;

    soundFX.tileSelect();
    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      setLocked(true);

      const [firstIdx, secondIdx] = nextFlipped;
      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        soundFX.correct();
        const nextMatched = [...matchedIds, cards[firstIdx].pairId];
        setMatchedIds(nextMatched);
        setFlippedIndices([]);
        setLocked(false);

        if (nextMatched.length === MEMORY_PAIRS.length) {
          soundFX.victory();
          const bonusXp = Math.max(40, 140 - nextMoves * 5);
          onWin(nextMoves, bonusXp);
        }
      } else {
        window.setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  const resetGame = () => {
    soundFX.click();
    setCards(buildDeck());
    setFlippedIndices([]);
    setMatchedIds([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Cocok Kartu Nusantara
          </h2>
          <p className="text-sm text-slate-600">
            Buka dua kartu yang sama hingga semua 6 pasangan ikon Nusantara cocok!
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-mono font-bold tabular-nums">
          <span className="text-blue-700">Langkah: {moves}</span>
          <span className="text-emerald-700">Cocok: {matchedIds.length}/6</span>
          {bestMoves > 0 && <span className="text-amber-600">Rekor: {bestMoves} langkah</span>}
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center gap-1 px-3 py-1.5 font-sans text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Acak Ulang</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
        {cards.map((card, idx) => {
          const isRevealed = flippedIndices.includes(idx) || matchedIds.includes(card.pairId);
          const isMatched = matchedIds.includes(card.pairId);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              className={`h-24 sm:h-28 rounded-xl border-2 flex flex-col items-center justify-center gap-1 transition-transform duration-150 ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-400 text-slate-900'
                  : isRevealed
                    ? 'bg-white border-blue-500 text-slate-900 scale-[1.02]'
                    : 'bg-blue-600 hover:bg-blue-700 border-blue-700 text-white cursor-pointer'
              }`}
            >
              {isRevealed ? (
                <>
                  <span className="text-2xl font-bold" style={{ color: card.color }}>
                    {card.symbol}
                  </span>
                  <span className="text-xs font-bold text-slate-800">{card.label}</span>
                </>
              ) : (
                <span className="font-display text-lg font-bold opacity-85">?</span>
              )}
            </button>
          );
        })}
      </div>

      {isWon && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
          <p className="font-display text-lg font-bold text-emerald-900">
            Hore! Semua 6 pasang kartu berhasil dicocokkan dalam {moves} langkah!
          </p>
          <button
            type="button"
            onClick={resetGame}
            className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
          >
            Main Lagi
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Mini-Game 3: Teka-Teki Ceria ----------
interface RiddleItem {
  prompt: string;
  options: string[];
  answer: number;
  clue: string;
}

const RIDDLES: RiddleItem[] = [
  {
    prompt: 'Aku punya empat kaki, tapi sama sekali tidak bisa berjalan ataupun berlari. Siapakah aku?',
    options: ['Kura-kura', 'Meja atau Kursi', 'Sepeda Roda Empat', 'Kucing Tidur'],
    answer: 1,
    clue: 'Meja dan kursi berkaki empat dan selalu diam di ruangan!',
  },
  {
    prompt: 'Hewan apakah yang ke mana pun pergi selalu membawa rumahnya di punggungnya?',
    options: ['Semut Rangrang', 'Siput dan Kura-kura', 'Kelinci Putih', 'Burung Pipit'],
    answer: 1,
    clue: 'Cangkang keras di punggung siput dan kura-kura menjadi rumahnya.',
  },
  {
    prompt: 'Semakin sering kamu mengambil dariku, semakin besar pula ukuranku. Apakah aku?',
    options: ['Celengan Koin', 'Lubang di Tanah', 'Tas Sekolah', 'Bak Mandi'],
    answer: 1,
    clue: 'Makin banyak tanah digali, lubang justru makin besar!',
  },
  {
    prompt: 'Aku punya banyak gigi, tapi aku tidak bisa menggigit makanan. Setiap pagi aku merapikan rambutmu. Apakah aku?',
    options: ['Gergaji Kayu', 'Sisir Rambut', 'Sikat Gigi', 'Garfu Makan'],
    answer: 1,
    clue: 'Gigi sisir merapikan rambut sebelum berangkat ke sekolah!',
  },
  {
    prompt: 'Buah apa yang selalu membawa mahkota kecil berwarna hijau di atas kepalanya?',
    options: ['Buah Semangka', 'Buah Nanas', 'Buah Pisang', 'Buah Mangga'],
    answer: 1,
    clue: 'Daun runcing di puncak buah nanas terlihat persis seperti mahkota!',
  },
  {
    prompt: 'Apa yang naik ke atas saat air hujan turun ke bawah?',
    options: ['Layangan', 'Payung Terbuka', 'Balon Udara', 'Awan Mendung'],
    answer: 1,
    clue: 'Saat hujan mulai turun, kita langsung menaikkan dan membuka payung!',
  },
];

function RiddleFunGame({ onCorrect }: { onCorrect: (pts: number) => void }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const item = RIDDLES[idx];

  const choose = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === item.answer) {
      soundFX.correct();
      onCorrect(40);
    } else {
      soundFX.wrong();
    }
  };

  const nextRiddle = () => {
    soundFX.click();
    setPicked(null);
    setIdx((prev) => (prev + 1) % RIDDLES.length);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Teka-Teki Ceria {GRADE_LABEL}
          </h2>
          <p className="text-sm text-slate-600">
            Asah kelincahan berpikir lewat tebakan lucu (+40 XP tiap tebakan benar).
          </p>
        </div>
        <span className="font-mono text-sm font-bold text-slate-600 tabular-nums">
          Tebakan {idx + 1}/{RIDDLES.length}
        </span>
      </div>

      <div className="p-5 bg-amber-50/70 border border-amber-200 rounded-xl">
        <p className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
          "{item.prompt}"
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {item.options.map((opt, optIdx) => {
          let cls = 'bg-slate-50 hover:bg-blue-50 border-slate-200 text-slate-800';
          if (picked !== null) {
            if (optIdx === item.answer) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
            else if (optIdx === picked) cls = 'bg-red-50 border-red-400 text-red-900';
            else cls = 'bg-slate-50 border-slate-200 text-slate-400';
          }
          return (
            <button
              key={optIdx}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(optIdx)}
              className={`min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm sm:text-base transition-colors ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div
          className={`p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
            picked === item.answer
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-red-50 border-red-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            {picked === item.answer ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
            )}
            <p className="text-sm text-slate-800">{item.clue}</p>
          </div>
          <button
            type="button"
            onClick={nextRiddle}
            className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            Tebakan Berikutnya
          </button>
        </div>
      )}
    </div>
  );
}

// ---------- Main Zona Main Container ----------
export function FunGamesZone({
  ludoWins,
  snakesWins,
  tugWins,
  wordScrambleWins,
  arcadeBestScore,
  memoryBestMoves,
  onLudoWin,
  onSnakesWin,
  onTugWin,
  onWordScrambleSolve,
  onArcadeFinish,
  onMemoryWin,
  onRiddleCorrect,
}: FunGamesZoneProps) {
  const [tab, setTab] = useState<FunGameTab>('ludo');

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Zona Main & Hiburan · 7 Permainan Seru · Hadiah Bonus XP & Koin
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Istirahat Seru Sambil Bermain
          </h1>
        </div>

        <div
          className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg self-start overflow-x-auto max-w-full"
          role="tablist"
          aria-label="Pilih Game Hiburan"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ludo'}
            onClick={() => {
              soundFX.click();
              setTab('ludo');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'ludo' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Grid2x2 className="w-4 h-4" aria-hidden="true" />
            <span>Ludo</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'ulartangga'}
            onClick={() => {
              soundFX.click();
              setTab('ulartangga');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'ulartangga' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Dices className="w-4 h-4" aria-hidden="true" />
            <span>Ular Tangga</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tariktambang'}
            onClick={() => {
              soundFX.click();
              setTab('tariktambang');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'tariktambang' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Swords className="w-4 h-4" aria-hidden="true" />
            <span>Tarik Tambang</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'susunkata'}
            onClick={() => {
              soundFX.click();
              setTab('susunkata');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'susunkata' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Type className="w-4 h-4" aria-hidden="true" />
            <span>Susun Kata</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tangkap'}
            onClick={() => {
              soundFX.click();
              setTab('tangkap');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'tangkap' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gamepad2 className="w-4 h-4" aria-hidden="true" />
            <span>Tangkap Bintang</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'memori'}
            onClick={() => {
              soundFX.click();
              setTab('memori');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'memori' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4" aria-hidden="true" />
            <span>Cocok Kartu</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tekateki'}
            onClick={() => {
              soundFX.click();
              setTab('tekateki');
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap ${
              tab === 'tekateki' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Teka-Teki Ceria</span>
          </button>
        </div>
      </div>

      {tab === 'ludo' && <LudoGame totalWins={ludoWins} onWin={onLudoWin} />}
      {tab === 'ulartangga' && (
        <SnakesLaddersGame totalWins={snakesWins} onWin={onSnakesWin} />
      )}
      {tab === 'tariktambang' && (
        <TugOfWarMathGame totalWins={tugWins} onWin={onTugWin} />
      )}
      {tab === 'susunkata' && (
        <WordScrambleGame totalSolved={wordScrambleWins} onSolveWord={onWordScrambleSolve} />
      )}
      {tab === 'tangkap' && (
        <CatchStarGame bestScore={arcadeBestScore} onFinish={onArcadeFinish} />
      )}
      {tab === 'memori' && (
        <MemoryMatchGame bestMoves={memoryBestMoves} onWin={onMemoryWin} />
      )}
      {tab === 'tekateki' && <RiddleFunGame onCorrect={onRiddleCorrect} />}
    </section>
  );
}
