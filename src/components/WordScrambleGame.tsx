import { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import { soundFX } from '../utils/sound';

interface WordScrambleGameProps {
  totalSolved: number;
  onSolveWord: (bonusXp: number) => void;
}

interface ScrambleEntry {
  word: string;
  category: string;
  clue: string;
}

const WORD_BANK: ScrambleEntry[] = [
  { word: 'GARUDA', category: 'Pancasila', clue: 'Lambang negara Republik Indonesia.' },
  { word: 'ANGKLUNG', category: 'Basa Sunda & Seni', clue: 'Alat musik bambu khas Jawa Barat yang digoyangkan.' },
  { word: 'FOTOSINTESIS', category: 'IPAS', clue: 'Proses tumbuhan hijau membuat makanan dengan cahaya matahari.' },
  { word: 'BHINNEKA', category: 'Pancasila', clue: 'Kata pertama dari semboyan persatuan bangsa Indonesia.' },
  { word: 'PECAHAN', category: 'Matematika', clue: 'Bilangan yang terdiri dari pembilang dan penyebut.' },
  { word: 'ELEPHANT', category: 'Bahasa Inggris', clue: 'Hewan darat bertubuh besar dan berbelalai dalam bahasa Inggris.' },
  { word: 'SAUYUNAN', category: 'Basa Sunda', clue: 'Kecap basa Sunda anu hartina rukun jeung gotong royong.' },
  { word: 'MENCAIR', category: 'IPAS', clue: 'Perubahan wujud dari benda padat menjadi cair.' },
  { word: 'LOKOMOTOR', category: 'PJOK', clue: 'Gerak dasar yang berpindah tempat, seperti berlari.' },
  { word: 'BREAKFAST', category: 'Bahasa Inggris', clue: 'Kegiatan makan pagi sebelum berangkat sekolah.' },
  { word: 'MUSYAWARAH', category: 'Pancasila', clue: 'Berdiskusi bersama untuk mencapai mufakat.' },
  { word: 'PARAGRAF', category: 'Bahasa Indonesia', clue: 'Kumpulan beberapa kalimat yang memiliki satu ide pokok.' },
  { word: 'SEGITIGA', category: 'Matematika', clue: 'Bangun datar yang memiliki tiga sisi dan tiga sudut.' },
  { word: 'MENGEMBUN', category: 'IPAS', clue: 'Perubahan wujud dari gas menjadi titik-titik air.' },
  { word: 'LIBRARY', category: 'Bahasa Inggris', clue: 'Ruangan di sekolah tempat meminjam dan membaca buku.' },
  { word: 'PANGANDARAN', category: 'Basa Sunda', clue: 'Ngaran pantai wisata anu kawéntar di Jawa Barat.' },
];

function scrambleLetters(word: string): string[] {
  const letters = word.split('');
  for (let attempt = 0; attempt < 6; attempt++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join('') !== word) break;
  }
  return letters;
}

export function WordScrambleGame({ totalSolved, onSolveWord }: WordScrambleGameProps) {
  const [idx, setIdx] = useState(0);
  const [seed, setSeed] = useState(0);
  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [solved, setSolved] = useState(false);
  const [streak, setStreak] = useState(0);

  const entry = WORD_BANK[idx];
  const scrambled = useMemo(() => scrambleLetters(entry.word), [entry.word, seed]);

  const currentGuess = placedIndices.map((i) => scrambled[i]).join('');
  const isFull = placedIndices.length === entry.word.length;
  const isWrongFull = isFull && !solved && currentGuess !== entry.word;

  const pickTile = (tileIdx: number) => {
    if (solved || placedIndices.includes(tileIdx)) return;
    soundFX.tileSelect();
    const next = [...placedIndices, tileIdx];
    setPlacedIndices(next);

    if (next.length === entry.word.length) {
      const attempt = next.map((i) => scrambled[i]).join('');
      if (attempt === entry.word) {
        soundFX.victory();
        setSolved(true);
        const nextStreak = streak + 1;
        setStreak(nextStreak);
        onSolveWord(showHint ? 25 : 35);
      } else {
        soundFX.wrong();
        setStreak(0);
      }
    }
  };

  const removePlaced = (tileIdx: number) => {
    if (solved) return;
    soundFX.click();
    setPlacedIndices((prev) => prev.filter((i) => i !== tileIdx));
  };

  const resetCurrent = () => {
    soundFX.click();
    setPlacedIndices([]);
  };

  const nextWord = () => {
    soundFX.click();
    setIdx((prev) => (prev + 1) % WORD_BANK.length);
    setSeed((s) => s + 1);
    setPlacedIndices([]);
    setShowHint(false);
    setSolved(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Susun Kata Cerdas Nusantara
          </h2>
          <p className="text-sm text-slate-600">
            Susun huruf acak menjadi kata tepat sesuai petunjuk mata pelajaran (+35 XP).
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs sm:text-sm font-mono font-bold tabular-nums">
          <span className="text-blue-700">Kata {idx + 1}/{WORD_BANK.length}</span>
          <span className="text-emerald-700">Terjawab: {totalSolved}x</span>
          <span className="text-amber-600 inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            {streak}x
          </span>
        </div>
      </div>

      {/* Clue Box */}
      <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
        <p className="text-xs font-semibold text-slate-500">
          Topik: {entry.category} · {entry.word.length} huruf
        </p>
        <p className="font-display text-lg font-bold text-slate-900">{entry.clue}</p>
        {showHint && (
          <p className="text-xs font-semibold text-blue-700">
            Petunjuk: Dimulai huruf "{entry.word[0]}" dan diakhiri huruf "{entry.word[entry.word.length - 1]}"
          </p>
        )}
      </div>

      {/* Answer Slots */}
      <div className="flex flex-wrap items-center justify-center gap-2 min-h-[56px] p-4 rounded-xl bg-slate-50 border-2 border-dashed border-slate-300">
        {entry.word.split('').map((_, slotIdx) => {
          const placedTileIdx = placedIndices[slotIdx];
          const char = placedTileIdx !== undefined ? scrambled[placedTileIdx] : '';
          return (
            <button
              key={slotIdx}
              type="button"
              disabled={!char || solved}
              onClick={() => placedTileIdx !== undefined && removePlaced(placedTileIdx)}
              className={`w-10 h-11 sm:w-11 sm:h-12 rounded-lg font-mono text-lg font-bold flex items-center justify-center transition-colors ${
                solved
                  ? 'bg-emerald-600 text-white border border-emerald-700'
                  : isWrongFull
                    ? 'bg-red-50 text-red-800 border-2 border-red-400'
                    : char
                      ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                      : 'bg-white border border-slate-300 text-slate-300'
              }`}
            >
              {char || '_'}
            </button>
          );
        })}
      </div>

      {/* Scrambled Letter Bank */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {scrambled.map((letter, tileIdx) => {
          const isUsed = placedIndices.includes(tileIdx);
          return (
            <button
              key={tileIdx}
              type="button"
              disabled={isUsed || solved}
              onClick={() => pickTile(tileIdx)}
              className={`w-11 h-11 rounded-xl font-mono text-lg font-bold border transition-colors ${
                isUsed
                  ? 'bg-slate-100 border-slate-200 text-slate-300 cursor-default'
                  : 'bg-white hover:bg-blue-50 border-slate-300 hover:border-blue-500 text-slate-900 cursor-pointer'
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {isWrongFull && (
        <p className="text-center text-sm font-medium text-red-700">
          Susunan hurufnya belum tepat. Ketuk huruf di atas untuk menukar atau klik Ulangi!
        </p>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={showHint || solved}
            onClick={() => {
              soundFX.click();
              setShowHint(true);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Petunjuk Huruf</span>
          </button>
          <button
            type="button"
            disabled={placedIndices.length === 0 || solved}
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </div>

        {solved ? (
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Benar! +{showHint ? 25 : 35} XP</span>
            </span>
            <button
              type="button"
              onClick={nextWord}
              className="px-4 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
            >
              Kata Berikutnya
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={nextWord}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
          >
            Lewati Kata
          </button>
        )}
      </div>
    </div>
  );
}
