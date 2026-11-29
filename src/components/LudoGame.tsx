import { useCallback, useEffect, useRef, useState } from 'react';
import { Bot, Dices, RotateCcw, Sparkles, Trophy, User, Users } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface LudoGameProps {
  totalWins: number;
  onWin: (bonusXp: number) => void;
}

type LudoMode = 'vs_bot_1v1' | 'vs_bot_4p' | 'two_player';
type LudoColor = 'red' | 'green' | 'yellow' | 'blue';
type TurnPhase = 'WAIT_ROLL' | 'ROLLING' | 'CHOOSE_TOKEN' | 'BOT_THINKING' | 'GAME_OVER';

interface ColorMeta {
  id: LudoColor;
  label: string;
  hex: string;
  lightHex: string;
  darkHex: string;
  startOffset: number;
  yardCoords: [number, number][]; // in 0..15 grid units
  homeStretch: [number, number][]; // 5 cells (row, col)
  finishCoord: [number, number]; // in 0..15 grid units
}

const COLOR_CONFIG: Record<LudoColor, ColorMeta> = {
  red: {
    id: 'red',
    label: 'Merah',
    hex: '#DC2626',
    lightHex: '#FEE2E2',
    darkHex: '#991B1B',
    startOffset: 1,
    yardCoords: [
      [2.0, 2.0],
      [4.0, 2.0],
      [2.0, 4.0],
      [4.0, 4.0],
    ],
    homeStretch: [
      [7, 1],
      [7, 2],
      [7, 3],
      [7, 4],
      [7, 5],
    ],
    finishCoord: [6.65, 7.5],
  },
  green: {
    id: 'green',
    label: 'Hijau',
    hex: '#16A34A',
    lightHex: '#DCFCE7',
    darkHex: '#166534',
    startOffset: 14,
    yardCoords: [
      [11.0, 2.0],
      [13.0, 2.0],
      [11.0, 4.0],
      [13.0, 4.0],
    ],
    homeStretch: [
      [1, 7],
      [2, 7],
      [3, 7],
      [4, 7],
      [5, 7],
    ],
    finishCoord: [7.5, 6.65],
  },
  yellow: {
    id: 'yellow',
    label: 'Kuning',
    hex: '#D97706',
    lightHex: '#FEF3C7',
    darkHex: '#92400E',
    startOffset: 27,
    yardCoords: [
      [11.0, 11.0],
      [13.0, 11.0],
      [11.0, 13.0],
      [13.0, 13.0],
    ],
    homeStretch: [
      [7, 13],
      [7, 12],
      [7, 11],
      [7, 10],
      [7, 9],
    ],
    finishCoord: [8.35, 7.5],
  },
  blue: {
    id: 'blue',
    label: 'Biru',
    hex: '#2563EB',
    lightHex: '#DBEAFE',
    darkHex: '#1E40AF',
    startOffset: 40,
    yardCoords: [
      [2.0, 11.0],
      [4.0, 11.0],
      [2.0, 13.0],
      [4.0, 13.0],
    ],
    homeStretch: [
      [13, 7],
      [12, 7],
      [11, 7],
      [10, 7],
      [9, 7],
    ],
    finishCoord: [7.5, 8.35],
  },
};

// 52-tile outer track in [row, col] (0..14) clockwise
const OUTER_RING: [number, number][] = [
  // 0..5: Left arm top row -> right
  [6, 0],
  [6, 1], // 1: Red Start (Safe)
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],
  // 6..11: Top arm left col -> up
  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6], // 9: Star (Safe)
  [1, 6],
  [0, 6],
  // 12: Top turn
  [0, 7],
  // 13..18: Top arm right col -> down
  [0, 8],
  [1, 8], // 14: Green Start (Safe)
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],
  // 19..24: Right arm top row -> right
  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12], // 22: Star (Safe)
  [6, 13],
  [6, 14],
  // 25: Right turn
  [7, 14],
  // 26..31: Right arm bottom row -> left
  [8, 14],
  [8, 13], // 27: Yellow Start (Safe)
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],
  // 32..37: Bottom arm right col -> down
  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8], // 35: Star (Safe)
  [13, 8],
  [14, 8],
  // 38: Bottom turn
  [14, 7],
  // 39..44: Bottom arm left col -> up
  [14, 6],
  [13, 6], // 40: Blue Start (Safe)
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],
  // 45..50: Left arm bottom row -> left
  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2], // 48: Star (Safe)
  [8, 1],
  [8, 0],
  // 51: Left turn
  [7, 0],
];

const SAFE_RING_INDICES = new Set([1, 9, 14, 22, 27, 35, 40, 48]);
const STAR_RING_INDICES = new Set([9, 22, 35, 48]);

function getActiveColors(mode: LudoMode): LudoColor[] {
  if (mode === 'vs_bot_4p') return ['red', 'green', 'yellow', 'blue'];
  return ['red', 'yellow'];
}

function createInitialTokens(mode: LudoMode): Record<LudoColor, number[]> {
  // 1 pion starts on Start tile (0), 3 in yard (-1) so turn 1 is immediately playful
  const colors = getActiveColors(mode);
  const tokens: Record<LudoColor, number[]> = {
    red: [-1, -1, -1, -1],
    green: [-1, -1, -1, -1],
    yellow: [-1, -1, -1, -1],
    blue: [-1, -1, -1, -1],
  };
  for (const c of colors) {
    tokens[c] = [0, -1, -1, -1];
  }
  return tokens;
}

function toGlobalRingIndex(color: LudoColor, step: number): number | null {
  if (step < 0 || step > 50) return null;
  return (COLOR_CONFIG[color].startOffset + step) % 52;
}

function canMoveToken(step: number, roll: number): boolean {
  if (step === 56) return false;
  if (step === -1) return roll === 6;
  return step + roll <= 56;
}

function getTokenBoardCoords(
  color: LudoColor,
  tokenIdx: number,
  step: number
): [number, number] {
  const meta = COLOR_CONFIG[color];
  if (step === -1) return meta.yardCoords[tokenIdx];
  if (step >= 56) return meta.finishCoord;
  if (step >= 51) {
    const [r, c] = meta.homeStretch[step - 51];
    return [c + 0.5, r + 0.5];
  }
  const ringIdx = (meta.startOffset + step) % 52;
  const [r, c] = OUTER_RING[ringIdx];
  return [c + 0.5, r + 0.5];
}

function LudoDice({ value, rolling }: { value: number; rolling: boolean }) {
  const dots: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72],
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72],
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72],
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72],
    ],
    6: [
      [28, 25],
      [72, 25],
      [28, 50],
      [72, 50],
      [28, 75],
      [72, 75],
    ],
  };

  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-14 h-14 transition-transform duration-150 ${rolling ? 'scale-110 rotate-12' : ''}`}
      aria-label={`Dadu Ludo angka ${value}`}
    >
      <rect x="6" y="6" width="88" height="88" rx="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
      {(dots[value] || dots[1]).map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="8.5"
          fill={value === 6 || value === 1 ? '#DC2626' : '#0F172A'}
        />
      ))}
    </svg>
  );
}

export function LudoGame({ totalWins, onWin }: LudoGameProps) {
  const [mode, setMode] = useState<LudoMode>('vs_bot_1v1');
  const [tokens, setTokens] = useState<Record<LudoColor, number[]>>(() =>
    createInitialTokens('vs_bot_1v1')
  );
  const [turnIdx, setTurnIdx] = useState<number>(0);
  const [phase, setPhase] = useState<TurnPhase>('WAIT_ROLL');
  const [dice, setDice] = useState<number>(6);
  const [consecutiveSixes, setConsecutiveSixes] = useState<number>(0);
  const [winner, setWinner] = useState<LudoColor | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>(
    'Giliran Merah! Lempar dadu untuk menjalankan pionmu.'
  );

  const timersRef = useRef<number[]>([]);
  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    timersRef.current = [];
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const activeColors = getActiveColors(mode);
  const currentColor = activeColors[turnIdx % activeColors.length];

  const isBotTurn = useCallback(
    (color: LudoColor) => {
      if (mode === 'two_player') return false;
      return color !== 'red';
    },
    [mode]
  );

  const getPlayerLabel = useCallback(
    (color: LudoColor) => {
      if (color === 'red') return 'Pemain 1 (Merah)';
      if (mode === 'two_player') return 'Pemain 2 (Kuning)';
      return `Bot ${COLOR_CONFIG[color].label}`;
    },
    [mode]
  );

  const resetGame = (nextMode?: LudoMode) => {
    clearAllTimers();
    soundFX.click();
    const targetMode = nextMode ?? mode;
    if (nextMode) setMode(nextMode);
    setTokens(createInitialTokens(targetMode));
    setTurnIdx(0);
    setPhase('WAIT_ROLL');
    setDice(6);
    setConsecutiveSixes(0);
    setWinner(null);
    setStatusMessage('Giliran Pemain 1 (Merah)! Lempar dadu untuk mulai bermain.');
  };

  const advanceTurn = useCallback(
    (colors: LudoColor[], curIdx: number, nextMsg?: string) => {
      const nextIdx = (curIdx + 1) % colors.length;
      const nextColor = colors[nextIdx];
      setTurnIdx(nextIdx);
      setConsecutiveSixes(0);
      setPhase('WAIT_ROLL');
      setStatusMessage(
        nextMsg || `Sekarang giliran ${getPlayerLabel(nextColor)}!`
      );
    },
    [getPlayerLabel]
  );

  const applyTokenMove = useCallback(
    (
      color: LudoColor,
      tokenIndex: number,
      roll: number,
      currentTokens: Record<LudoColor, number[]>,
      curIdx: number,
      sixStreak: number
    ) => {
      const curStep = currentTokens[color][tokenIndex];
      const nextStep = curStep === -1 ? 0 : curStep + roll;

      const updated: Record<LudoColor, number[]> = {
        red: [...currentTokens.red],
        green: [...currentTokens.green],
        yellow: [...currentTokens.yellow],
        blue: [...currentTokens.blue],
      };
      updated[color][tokenIndex] = nextStep;

      // Check capture on outer ring (0..50) if destination is not safe
      let capturedLabel: string | null = null;
      const destRingIdx = toGlobalRingIndex(color, nextStep);
      if (destRingIdx !== null && !SAFE_RING_INDICES.has(destRingIdx)) {
        for (const oppColor of activeColors) {
          if (oppColor === color) continue;
          updated[oppColor] = updated[oppColor].map((oppStep) => {
            const oppRing = toGlobalRingIndex(oppColor, oppStep);
            if (oppRing === destRingIdx) {
              capturedLabel = COLOR_CONFIG[oppColor].label;
              return -1;
            }
            return oppStep;
          });
        }
      }

      setTokens(updated);

      // Check if all 4 tokens finished (step === 56)
      const allFinished = updated[color].every((s) => s === 56);
      if (allFinished) {
        soundFX.victory();
        setWinner(color);
        setPhase('GAME_OVER');
        setStatusMessage(`Hore! ${getPlayerLabel(color)} berhasil memasukkan semua 4 pion dan MENANG!`);
        if (color === 'red' || mode === 'two_player') {
          onWin(mode === 'two_player' ? 60 : 120);
        }
        return;
      }

      const reachedGoal = nextStep === 56;
      if (capturedLabel || reachedGoal) {
        soundFX.correct();
      } else {
        soundFX.click();
      }

      // Extra turn if rolled 6, captured opponent, or reached goal
      const gotBonusTurn = roll === 6 || Boolean(capturedLabel) || reachedGoal;
      if (gotBonusTurn) {
        const reason = reachedGoal
          ? 'pion masuk ke rumah pusat!'
          : capturedLabel
            ? `menendang pion ${capturedLabel} ke kandang!`
            : 'mendapat angka 6!';
        setPhase('WAIT_ROLL');
        setStatusMessage(
          `${getPlayerLabel(color)} ${reason} Lempar dadu sekali lagi!`
        );
        return;
      }

      advanceTurn(
        activeColors,
        curIdx,
        `${getPlayerLabel(color)} maju ${roll} langkah. Giliran ${getPlayerLabel(
          activeColors[(curIdx + 1) % activeColors.length]
        )}!`
      );
      void sixStreak;
    },
    [activeColors, advanceTurn, getPlayerLabel, mode, onWin]
  );

  const chooseBestBotToken = useCallback(
    (
      botColor: LudoColor,
      roll: number,
      currentTokens: Record<LudoColor, number[]>
    ): number => {
      const steps = currentTokens[botColor];
      const legalIndices = steps
        .map((s, idx) => (canMoveToken(s, roll) ? idx : -1))
        .filter((idx) => idx !== -1);

      let bestIdx = legalIndices[0];
      let bestScore = -999;

      for (const idx of legalIndices) {
        const s = steps[idx];
        const nextStep = s === -1 ? 0 : s + roll;
        let score = nextStep;

        if (nextStep === 56) score += 500;
        if (s === -1 && roll === 6) score += 160;

        const destRing = toGlobalRingIndex(botColor, nextStep);
        if (destRing !== null) {
          if (SAFE_RING_INDICES.has(destRing)) score += 60;
          else {
            for (const oppColor of activeColors) {
              if (oppColor === botColor) continue;
              if (
                currentTokens[oppColor].some(
                  (oppS) => toGlobalRingIndex(oppColor, oppS) === destRing
                )
              ) {
                score += 240;
              }
            }
          }
        }

        if (score > bestScore) {
          bestScore = score;
          bestIdx = idx;
        }
      }
      return bestIdx;
    },
    [activeColors]
  );

  const handleRollDice = useCallback(() => {
    if (phase !== 'WAIT_ROLL' || winner !== null) return;
    soundFX.tileSelect();
    setPhase('ROLLING');

    let ticks = 0;
    const spinId = window.setInterval(() => {
      ticks++;
      setDice(1 + Math.floor(Math.random() * 6));
      if (ticks >= 6) {
        window.clearInterval(spinId);
        const finalRoll = 1 + Math.floor(Math.random() * 6);
        setDice(finalRoll);

        const nextSixStreak = finalRoll === 6 ? consecutiveSixes + 1 : 0;
        setConsecutiveSixes(nextSixStreak);

        if (nextSixStreak >= 3) {
          soundFX.wrong();
          const t = window.setTimeout(() => {
            advanceTurn(
              activeColors,
              turnIdx,
              `${getPlayerLabel(currentColor)} dapat angka 6 tiga kali berturut-turut! Giliran berpindah.`
            );
          }, 700);
          timersRef.current.push(t);
          return;
        }

        const legalMoves = tokens[currentColor]
          .map((s, idx) => (canMoveToken(s, finalRoll) ? idx : -1))
          .filter((idx) => idx !== -1);

        if (legalMoves.length === 0) {
          setStatusMessage(
            `${getPlayerLabel(currentColor)} melempar ${finalRoll}, belum ada pion yang bisa jalan.`
          );
          const t = window.setTimeout(() => {
            advanceTurn(activeColors, turnIdx);
          }, 750);
          timersRef.current.push(t);
          return;
        }

        if (isBotTurn(currentColor)) {
          setPhase('BOT_THINKING');
          setStatusMessage(
            `${getPlayerLabel(currentColor)} melempar ${finalRoll} dan memilih pion...`
          );
          const t = window.setTimeout(() => {
            const pick = chooseBestBotToken(currentColor, finalRoll, tokens);
            applyTokenMove(currentColor, pick, finalRoll, tokens, turnIdx, nextSixStreak);
          }, 550);
          timersRef.current.push(t);
          return;
        }

        // Human player: if only 1 distinct option (e.g. only 1 movable token), let user tap or if all movable tokens are in yard, still let user tap highlighted pion
        setPhase('CHOOSE_TOKEN');
        setStatusMessage(
          `${getPlayerLabel(currentColor)} dapat angka ${finalRoll}! Ketuk pion yang berkedip untuk berjalan.`
        );
      }
    }, 60);
    timersRef.current.push(spinId);
  }, [
    activeColors,
    advanceTurn,
    applyTokenMove,
    chooseBestBotToken,
    consecutiveSixes,
    currentColor,
    getPlayerLabel,
    isBotTurn,
    phase,
    tokens,
    turnIdx,
    winner,
  ]);

  // Trigger automatic Bot dice roll when it's a bot's turn
  useEffect(() => {
    if (phase === 'WAIT_ROLL' && winner === null && isBotTurn(currentColor)) {
      const botTimer = window.setTimeout(() => {
        handleRollDice();
      }, 600);
      timersRef.current.push(botTimer);
      return () => window.clearTimeout(botTimer);
    }
  }, [phase, winner, currentColor, isBotTurn, handleRollDice]);

  const handleTokenClick = (color: LudoColor, tokenIndex: number) => {
    if (phase !== 'CHOOSE_TOKEN' || color !== currentColor) return;
    if (!canMoveToken(tokens[color][tokenIndex], dice)) return;
    applyTokenMove(color, tokenIndex, dice, tokens, turnIdx, consecutiveSixes);
  };

  // Compute display offsets when multiple tokens share the exact same board coordinate
  const coordGroups = new Map<string, { color: LudoColor; tokenIdx: number }[]>();
  for (const c of activeColors) {
    tokens[c].forEach((step, idx) => {
      const [x, y] = getTokenBoardCoords(c, idx, step);
      const key = `${x.toFixed(2)},${y.toFixed(2)}`;
      const arr = coordGroups.get(key) || [];
      arr.push({ color: c, tokenIdx: idx });
      coordGroups.set(key, arr);
    });
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header & Mode Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Ludo Cerdas Nusantara
          </h2>
          <p className="text-sm text-slate-600">
            Masukkan semua 4 pionmu ke segitiga pusat! Angka 6 membuka kandang & memberi lemparan tambahan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => resetGame('vs_bot_1v1')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'vs_bot_1v1' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              <span>1v1 Bot</span>
            </button>
            <button
              type="button"
              onClick={() => resetGame('vs_bot_4p')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'vs_bot_4p' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <User className="w-3.5 h-3.5" aria-hidden="true" />
              <span>4 Pemain Bot</span>
            </button>
            <button
              type="button"
              onClick={() => resetGame('two_player')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'two_player' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Main Berdua</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => resetGame()}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Classic 15x15 Ludo Board */}
        <div className="lg:col-span-7">
          <div className="relative aspect-square max-w-[490px] mx-auto border-2 border-slate-800 rounded-xl overflow-hidden bg-white select-none">
            <svg viewBox="0 0 150 150" className="w-full h-full block" aria-hidden="true">
              {/* Outer 52 track cells */}
              {OUTER_RING.map(([r, c], idx) => {
                let fill = '#FFFFFF';
                if (idx === 1) fill = '#FCA5A5'; // Red start
                else if (idx === 14) fill = '#86EFAC'; // Green start
                else if (idx === 27) fill = '#FDE68A'; // Yellow start
                else if (idx === 40) fill = '#93C5FD'; // Blue start
                else if (STAR_RING_INDICES.has(idx)) fill = '#F1F5F9';

                return (
                  <g key={`ring-${idx}`}>
                    <rect
                      x={c * 10}
                      y={r * 10}
                      width="10"
                      height="10"
                      fill={fill}
                      stroke="#CBD5E1"
                      strokeWidth="0.45"
                    />
                    {SAFE_RING_INDICES.has(idx) && (
                      <text
                        x={c * 10 + 5}
                        y={r * 10 + 6.7}
                        textAnchor="middle"
                        fontSize="5.5"
                        fill="#475569"
                        fontWeight="bold"
                      >
                        ★
                      </text>
                    )}
                  </g>
                );
              })}

              {/* 4 Colored Home Stretches */}
              {(['red', 'green', 'yellow', 'blue'] as LudoColor[]).map((color) =>
                COLOR_CONFIG[color].homeStretch.map(([r, c], sIdx) => (
                  <rect
                    key={`stretch-${color}-${sIdx}`}
                    x={c * 10}
                    y={r * 10}
                    width="10"
                    height="10"
                    fill={COLOR_CONFIG[color].lightHex}
                    stroke="#CBD5E1"
                    strokeWidth="0.45"
                  />
                ))
              )}

              {/* 4 Corner Yards (60x60 each) */}
              {[
                { color: 'red' as LudoColor, x: 0, y: 0 },
                { color: 'green' as LudoColor, x: 90, y: 0 },
                { color: 'yellow' as LudoColor, x: 90, y: 90 },
                { color: 'blue' as LudoColor, x: 0, y: 90 },
              ].map(({ color, x, y }) => {
                const meta = COLOR_CONFIG[color];
                const isActive = activeColors.includes(color);
                return (
                  <g key={`yard-${color}`} opacity={isActive ? 1 : 0.35}>
                    <rect
                      x={x}
                      y={y}
                      width="60"
                      height="60"
                      fill={meta.hex}
                      stroke="#1E293B"
                      strokeWidth="0.6"
                    />
                    <rect
                      x={x + 10}
                      y={y + 10}
                      width="40"
                      height="40"
                      rx="5"
                      fill="#FFFFFF"
                      stroke={meta.darkHex}
                      strokeWidth="0.6"
                    />
                    {meta.yardCoords.map(([cx, cy], idx) => (
                      <circle
                        key={`yard-spot-${color}-${idx}`}
                        cx={cx * 10}
                        cy={cy * 10}
                        r="5.8"
                        fill={meta.lightHex}
                        stroke={meta.hex}
                        strokeWidth="0.7"
                      />
                    ))}
                  </g>
                );
              })}

              {/* Center 3x3 Finish Triangles (60..90, 60..90) */}
              <polygon points="60,60 75,75 60,90" fill="#DC2626" stroke="#1E293B" strokeWidth="0.5" />
              <polygon points="60,60 90,60 75,75" fill="#16A34A" stroke="#1E293B" strokeWidth="0.5" />
              <polygon points="90,60 90,90 75,75" fill="#D97706" stroke="#1E293B" strokeWidth="0.5" />
              <polygon points="60,90 90,90 75,75" fill="#2563EB" stroke="#1E293B" strokeWidth="0.5" />
              <circle cx="75" cy="75" r="4.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="0.6" />
              <text x="75" y="76.8" textAnchor="middle" fontSize="5" fontWeight="bold" fill="#0F172A">
                ★
              </text>
            </svg>

            {/* Interactive Token Overlay */}
            {activeColors.map((color) =>
              tokens[color].map((step, tokenIdx) => {
                const [gx, gy] = getTokenBoardCoords(color, tokenIdx, step);
                const key = `${gx.toFixed(2)},${gy.toFixed(2)}`;
                const group = coordGroups.get(key) || [];
                const indexInGroup = group.findIndex(
                  (item) => item.color === color && item.tokenIdx === tokenIdx
                );

                // Offset slightly if stacked on same tile
                let offsetX = 0;
                let offsetY = 0;
                if (group.length > 1) {
                  const angle = (indexInGroup * 2 * Math.PI) / group.length;
                  offsetX = Math.cos(angle) * 1.15;
                  offsetY = Math.sin(angle) * 1.15;
                }

                const isMovable =
                  phase === 'CHOOSE_TOKEN' &&
                  color === currentColor &&
                  canMoveToken(step, dice);
                const meta = COLOR_CONFIG[color];

                return (
                  <button
                    key={`pion-${color}-${tokenIdx}`}
                    type="button"
                    disabled={!isMovable}
                    onClick={() => handleTokenClick(color, tokenIdx)}
                    aria-label={`Pion ${meta.label} nomor ${tokenIdx + 1}`}
                    style={{
                      left: `${((gx + offsetX) / 15) * 100}%`,
                      top: `${((gy + offsetY) / 15) * 100}%`,
                      backgroundColor: meta.hex,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-[5.5%] h-[5.5%] min-w-[20px] min-h-[20px] rounded-full border-2 border-white shadow-md transition-all duration-200 flex items-center justify-center text-[9px] font-bold text-white ${
                      isMovable
                        ? 'ring-4 ring-amber-300 outline outline-2 outline-slate-900 scale-125 z-20 cursor-pointer'
                        : 'z-10 cursor-default'
                    }`}
                  >
                    {tokenIdx + 1}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Turn, Dice & Status Panel */}
        <div className="lg:col-span-5 space-y-4">
          {/* Player Progress Cards */}
          <div className="grid grid-cols-2 gap-3">
            {activeColors.map((color) => {
              const meta = COLOR_CONFIG[color];
              const isTurn = color === currentColor && winner === null;
              const finishedCount = tokens[color].filter((s) => s === 56).length;
              return (
                <div
                  key={`score-${color}`}
                  className={`p-3 rounded-xl border transition-colors ${
                    isTurn ? 'bg-slate-50 border-slate-900' : 'bg-white border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900">
                      <span
                        className="w-3 h-3 rounded-full inline-block shrink-0"
                        style={{ backgroundColor: meta.hex }}
                      />
                      <span className="truncate">{getPlayerLabel(color)}</span>
                    </span>
                  </div>
                  <p className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                    Masuk Pusat: {finishedCount} / 4
                  </p>
                </div>
              );
            })}
          </div>

          {/* Dice Roller Stage */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center gap-4">
            <LudoDice value={dice} rolling={phase === 'ROLLING'} />

            <p className="text-sm font-medium text-slate-800 min-h-[42px] flex items-center justify-center">
              {statusMessage}
            </p>

            {winner !== null ? (
              <div className="w-full space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {winner === 'red'
                      ? `Selamat! ${getPlayerLabel(winner)} Menang! (+${mode === 'two_player' ? 60 : 120} XP)`
                      : `${getPlayerLabel(winner)} Menang!`}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => resetGame()}
                  className="w-full px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Main Ludo Lagi
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={phase !== 'WAIT_ROLL' || isBotTurn(currentColor)}
                onClick={handleRollDice}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-600 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <Dices className="w-4 h-4" aria-hidden="true" />
                <span>
                  {phase === 'CHOOSE_TOKEN'
                    ? 'Ketuk Pion yang Berkedip'
                    : isBotTurn(currentColor)
                      ? `Giliran ${getPlayerLabel(currentColor)}...`
                      : `Lempar Dadu (${COLOR_CONFIG[currentColor].label})`}
                </span>
              </button>
            )}
          </div>

          {/* Rules Summary */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs text-slate-600">
            <div className="flex items-center justify-between font-semibold text-slate-800 mb-1">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                Aturan Singkat Ludo
              </span>
              <span className="font-mono tabular-nums">Menang: {totalWins}x</span>
            </div>
            <p>• 1 pion langsung siap di petak Start, keluarkan pion lain dengan dadu 6.</p>
            <p>• Petak bertanda bintang (★) adalah zona aman — pion tidak bisa ditendang.</p>
            <p>• Menendang pion lawan atau masuk ke rumah pusat memberi bonus lempar dadu lagi!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
