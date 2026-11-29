import { useEffect, useState } from 'react';
import { Dices, RotateCcw, Users, Bot, Trophy, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface SnakesLaddersGameProps {
  totalWins: number;
  onWin: (bonusXp: number) => void;
}

type PlayMode = 'vs_bot' | 'two_player';

// 6x6 board: tile 1 (bottom-left) to tile 36 (top-left)
const LADDERS: Record<number, number> = {
  4: 14,
  9: 21,
  19: 31,
};

const SNAKES: Record<number, number> = {
  17: 7,
  27: 12,
  34: 22,
};

const STAR_TILES = new Set([6, 15, 25]);

// Map tile number (1..36) to visual grid row (0..5 top-to-bottom) and col (0..5 left-to-right)
function getTileCoords(tile: number): { row: number; col: number } {
  const clamped = Math.max(1, Math.min(36, tile));
  const rowFromBottom = Math.floor((clamped - 1) / 6); // 0..5
  const posInRow = (clamped - 1) % 6;
  const col = rowFromBottom % 2 === 0 ? posInRow : 5 - posInRow;
  const row = 5 - rowFromBottom;
  return { row, col };
}

// Build rendering order (row 0..5 top-to-bottom, col 0..5 left-to-right)
const BOARD_CELLS: number[] = [];
for (let r = 0; r < 6; r++) {
  const rowFromBottom = 5 - r;
  for (let c = 0; c < 6; c++) {
    const offset = rowFromBottom % 2 === 0 ? c + 1 : 6 - c;
    BOARD_CELLS.push(rowFromBottom * 6 + offset);
  }
}

function DiceFace({ value, rolling }: { value: number; rolling: boolean }) {
  const dotPositions: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [[28, 28], [72, 72]],
    3: [[28, 28], [50, 50], [72, 72]],
    4: [[28, 28], [72, 28], [28, 72], [72, 72]],
    5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
    6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
  };
  const dots = dotPositions[value] || dotPositions[1];

  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-16 h-16 transition-transform duration-150 ${rolling ? 'scale-110 rotate-12' : ''}`}
      aria-label={`Dadu angka ${value}`}
    >
      <rect x="6" y="6" width="88" height="88" rx="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
      {dots.map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="8.5"
          fill={value === 1 || value === 6 ? '#DC2626' : '#0F172A'}
        />
      ))}
    </svg>
  );
}

export function SnakesLaddersGame({ totalWins, onWin }: SnakesLaddersGameProps) {
  const [mode, setMode] = useState<PlayMode>('vs_bot');
  const [pos, setPos] = useState<[number, number]>([1, 1]);
  const [turn, setTurn] = useState<0 | 1>(0);
  const [dice, setDice] = useState<number>(1);
  const [isRolling, setIsRolling] = useState(false);
  const [isMoving, setIsMoving] = useState(false);
  const [winner, setWinner] = useState<0 | 1 | null>(null);
  const [logMessage, setLogMessage] = useState<string>(
    'Lempar dadu untuk mulai melangkah menuju petak 36!'
  );

  const p2Label = mode === 'vs_bot' ? 'Bot Pintar' : 'Pemain 2';

  const resetBoard = (nextMode?: PlayMode) => {
    soundFX.click();
    if (nextMode) setMode(nextMode);
    setPos([1, 1]);
    setTurn(0);
    setDice(1);
    setIsRolling(false);
    setIsMoving(false);
    setWinner(null);
    setLogMessage('Lempar dadu untuk mulai melangkah menuju petak 36!');
  };

  const executeRoll = (playerIdx: 0 | 1) => {
    if (isRolling || isMoving || winner !== null) return;
    soundFX.tileSelect();
    setIsRolling(true);

    let ticks = 0;
    const spinTimer = window.setInterval(() => {
      ticks++;
      setDice(1 + Math.floor(Math.random() * 6));
      if (ticks >= 6) {
        window.clearInterval(spinTimer);
        const finalRoll = 1 + Math.floor(Math.random() * 6);
        setDice(finalRoll);
        setIsRolling(false);
        movePlayer(playerIdx, finalRoll);
      }
    }, 65);
  };

  const movePlayer = (playerIdx: 0 | 1, steps: number) => {
    setIsMoving(true);
    const startTile = pos[playerIdx];
    const targetTile = Math.min(36, startTile + steps);
    const actorName = playerIdx === 0 ? 'Pemain 1' : p2Label;

    let current = startTile;
    const stepTimer = window.setInterval(() => {
      if (current < targetTile) {
        current++;
        soundFX.click();
        setPos((prev) => {
          const next: [number, number] = [...prev] as [number, number];
          next[playerIdx] = current;
          return next;
        });
      } else {
        window.clearInterval(stepTimer);
        let landed = targetTile;
        let msg = `${actorName} melempar ${steps} dan maju ke petak ${landed}.`;
        let extraTurn = false;

        if (LADDERS[landed]) {
          const top = LADDERS[landed];
          soundFX.correct();
          msg = `${actorName} dapat ${steps}, naik tangga dari petak ${landed} ke ${top}!`;
          landed = top;
        } else if (SNAKES[landed]) {
          const tail = SNAKES[landed];
          soundFX.wrong();
          msg = `${actorName} dapat ${steps}, kena ular di petak ${landed} dan turun ke ${tail}!`;
          landed = tail;
        } else if (STAR_TILES.has(landed)) {
          soundFX.correct();
          extraTurn = true;
          msg = `${actorName} mendarat di Petak Bintang ${landed}! Dapat giliran lempar dadu lagi!`;
        } else if (steps === 6 && landed < 36) {
          extraTurn = true;
          msg = `${actorName} dapat angka 6! Maju ke petak ${landed} dan lempar dadu lagi!`;
        }

        setPos((prev) => {
          const next: [number, number] = [...prev] as [number, number];
          next[playerIdx] = landed;
          return next;
        });
        setLogMessage(msg);
        setIsMoving(false);

        if (landed >= 36) {
          soundFX.victory();
          setWinner(playerIdx);
          setLogMessage(`Hore! ${actorName} mencapai petak 36 dan menang!`);
          if (playerIdx === 0 || mode === 'two_player') {
            onWin(playerIdx === 0 ? 100 : 50);
          }
          return;
        }

        if (!extraTurn) {
          setTurn(playerIdx === 0 ? 1 : 0);
        }
      }
    }, 170);
  };

  // Automatic Bot turn with realistic 700ms delay (per 4_games_2d_casual.md)
  useEffect(() => {
    if (mode === 'vs_bot' && turn === 1 && !isRolling && !isMoving && winner === null) {
      const botTimer = window.setTimeout(() => {
        executeRoll(1);
      }, 700);
      return () => window.clearTimeout(botTimer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, turn, isRolling, isMoving, winner]);

  const toPercentCenter = (tile: number) => {
    const { row, col } = getTileCoords(tile);
    return {
      x: (col + 0.5) * (100 / 6),
      y: (row + 0.5) * (100 / 6),
    };
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      {/* Header & Mode Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Ular Tangga Cerdas Nusantara
          </h2>
          <p className="text-sm text-slate-600">
            Capai petak 36 lebih dulu! Dapat angka 6 atau Petak Bintang (★) dapat lempar dadu lagi.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => resetBoard('vs_bot')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'vs_bot' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Bot className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lawan Bot</span>
            </button>
            <button
              type="button"
              onClick={() => resetBoard('two_player')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'two_player' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Users className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Main Berdua</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => resetBoard()}
            className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* 6x6 Board Canvas */}
        <div className="lg:col-span-7">
          <div className="relative aspect-square max-w-[460px] mx-auto border-2 border-slate-800 rounded-xl overflow-hidden bg-slate-50 select-none">
            {/* Grid Tiles */}
            <div className="grid grid-cols-6 grid-rows-6 w-full h-full">
              {BOARD_CELLS.map((tileNum) => {
                const isLadderStart = Boolean(LADDERS[tileNum]);
                const isSnakeHead = Boolean(SNAKES[tileNum]);
                const isStar = STAR_TILES.has(tileNum);
                const isGoal = tileNum === 36;

                let tileBg = tileNum % 2 === 0 ? 'bg-amber-50/70' : 'bg-white';
                if (isGoal) tileBg = 'bg-amber-200';
                else if (isLadderStart) tileBg = 'bg-emerald-100';
                else if (isSnakeHead) tileBg = 'bg-red-100';
                else if (isStar) tileBg = 'bg-sky-100';

                return (
                  <div
                    key={tileNum}
                    className={`border border-slate-200/90 relative flex flex-col justify-between p-1 ${tileBg}`}
                  >
                    <span className="font-mono text-[10px] sm:text-xs font-bold text-slate-700 leading-none">
                      {tileNum}
                    </span>

                    <div className="text-center leading-none">
                      {isGoal && (
                        <span className="text-[10px] font-bold text-amber-900">FINISH</span>
                      )}
                      {isStar && (
                        <span className="text-sm text-blue-600" title="Petak Bintang: Lempar Lagi">
                          ★
                        </span>
                      )}
                    </div>

                    {/* Player Tokens */}
                    <div className="flex items-center justify-center gap-1 min-h-[18px]">
                      {pos[0] === tileNum && (
                        <span
                          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-600 border-2 border-white shadow-sm inline-flex items-center justify-center text-[9px] font-bold text-white"
                          title="Pemain 1"
                        >
                          1
                        </span>
                      )}
                      {pos[1] === tileNum && (
                        <span
                          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-600 border-2 border-white shadow-sm inline-flex items-center justify-center text-[9px] font-bold text-white"
                          title={p2Label}
                        >
                          {mode === 'vs_bot' ? 'B' : '2'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SVG Snakes & Ladders Overlay */}
            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              {/* Ladders (Green rails + rungs) */}
              {Object.entries(LADDERS).map(([fromStr, toNum]) => {
                const p1 = toPercentCenter(Number(fromStr));
                const p2 = toPercentCenter(toNum);
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const len = Math.hypot(dx, dy) || 1;
                const nx = (-dy / len) * 1.4;
                const ny = (dx / len) * 1.4;
                const rungs = 5;

                return (
                  <g key={`ladder-${fromStr}`} opacity="0.82">
                    <line x1={p1.x + nx} y1={p1.y + ny} x2={p2.x + nx} y2={p2.y + ny} stroke="#059669" strokeWidth="1.2" strokeLinecap="round" />
                    <line x1={p1.x - nx} y1={p1.y - ny} x2={p2.x - nx} y2={p2.y - ny} stroke="#059669" strokeWidth="1.2" strokeLinecap="round" />
                    {Array.from({ length: rungs }, (_, r) => {
                      const t = (r + 1) / (rungs + 1);
                      const rx = p1.x + dx * t;
                      const ry = p1.y + dy * t;
                      return (
                        <line
                          key={r}
                          x1={rx + nx}
                          y1={ry + ny}
                          x2={rx - nx}
                          y2={ry - ny}
                          stroke="#047857"
                          strokeWidth="0.9"
                        />
                      );
                    })}
                  </g>
                );
              })}

              {/* Snakes (Curved Crimson Bodies) */}
              {Object.entries(SNAKES).map(([fromStr, toNum]) => {
                const p1 = toPercentCenter(Number(fromStr));
                const p2 = toPercentCenter(toNum);
                const mx = (p1.x + p2.x) / 2;
                const my = (p1.y + p2.y) / 2;
                const cx1 = mx + 7;
                const cy1 = (p1.y + my) / 2;
                const cx2 = mx - 7;
                const cy2 = (my + p2.y) / 2;

                return (
                  <g key={`snake-${fromStr}`} opacity="0.82">
                    <path
                      d={`M ${p1.x} ${p1.y} Q ${cx1} ${cy1} ${mx} ${my} T ${p2.x} ${p2.y}`}
                      fill="none"
                      stroke="#DC2626"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                    />
                    <circle cx={p1.x} cy={p1.y} r="2.2" fill="#991B1B" />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Right Turn & Dice Control Panel */}
        <div className="lg:col-span-5 space-y-4">
          {/* Scoreboard */}
          <div className="grid grid-cols-2 gap-3">
            <div
              className={`p-3.5 rounded-xl border ${
                turn === 0 && winner === null ? 'bg-blue-50 border-blue-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 mb-1">
                <span className="w-3 h-3 rounded-full bg-blue-600 inline-block" />
                <span>Pemain 1</span>
              </div>
              <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                Petak {pos[0]} / 36
              </p>
            </div>

            <div
              className={`p-3.5 rounded-xl border ${
                turn === 1 && winner === null ? 'bg-red-50 border-red-400' : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-red-700 mb-1">
                <span className="w-3 h-3 rounded-full bg-red-600 inline-block" />
                <span>{p2Label}</span>
              </div>
              <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                Petak {pos[1]} / 36
              </p>
            </div>
          </div>

          {/* Dice Roller Stage */}
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center gap-4">
            <DiceFace value={dice} rolling={isRolling} />

            <p className="text-sm font-medium text-slate-700 min-h-[40px] flex items-center">
              {logMessage}
            </p>

            {winner !== null ? (
              <div className="w-full space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                  <Trophy className="w-4 h-4" aria-hidden="true" />
                  <span>{winner === 0 ? 'Pemain 1 Menang! (+100 XP)' : `${p2Label} Menang!`}</span>
                </div>
                <button
                  type="button"
                  onClick={() => resetBoard()}
                  className="w-full px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
                >
                  Main Ular Tangga Lagi
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={isRolling || isMoving || (mode === 'vs_bot' && turn === 1)}
                onClick={() => executeRoll(turn)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <Dices className="w-4 h-4" aria-hidden="true" />
                <span>
                  {mode === 'vs_bot' && turn === 1
                    ? 'Giliran Bot Pintar...'
                    : `Lempar Dadu (${turn === 0 ? 'Pemain 1' : p2Label})`}
                </span>
              </button>
            )}
          </div>

          {/* Legend & Wins */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between font-semibold text-slate-800">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
                Keterangan Papan
              </span>
              <span className="font-mono tabular-nums">Menang: {totalWins}x</span>
            </div>
            <p>• <strong className="text-emerald-700">Hijau (Tangga):</strong> Naik cepat ke petak atas (4→14, 9→21, 19→31).</p>
            <p>• <strong className="text-red-700">Merah (Ular):</strong> Hati-hati turun ke bawah (17→7, 27→12, 34→22).</p>
            <p>• <strong className="text-blue-700">Biru (★):</strong> Bonus lempar dadu sekali lagi!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
