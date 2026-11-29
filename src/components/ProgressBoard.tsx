import { useState } from 'react';
import { Award, Check, RotateCcw, Star, Lock } from 'lucide-react';
import { BADGES, SUBJECTS } from '../data/curriculum';
import { PlayerProgress, SubjectId } from '../types/game';
import { getTotalStars } from '../utils/storage';

interface ProgressBoardProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onResetProgress: () => void;
  onStartSubject: (subjectId: SubjectId) => void;
}

export function ProgressBoard({
  progress,
  onUpdateName,
  onResetProgress,
  onStartSubject,
}: ProgressBoardProps) {
  const [nameInput, setNameInput] = useState(progress.playerName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalStars = getTotalStars(progress);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdateName(trimmed);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Profile Header & Inline Name Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">
            Catatan Belajar · Kelas 4 SD
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Papan Bintang {progress.playerName}
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Total {totalStars} dari {SUBJECTS.length * 3} bintang terkumpul · {progress.totalXp} XP · Kombo terbaik {progress.bestStreak}x
          </p>
        </div>

        <form onSubmit={handleSaveName} className="flex items-center gap-2">
          <label htmlFor="player-name-input" className="sr-only">
            Nama Siswa
          </label>
          <input
            id="player-name-input"
            type="text"
            maxLength={24}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Tulis namamu..."
            className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            {savedNotice ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Tersimpan</span>
              </>
            ) : (
              <span>Simpan Nama</span>
            )}
          </button>
        </form>
      </div>

      {/* Subject Breakdown Table / Grid */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
          Capaian Tiap Mata Pelajaran
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUBJECTS.map((sub) => {
            const stats = progress.subjects[sub.id] ?? {
              completedMissions: 0,
              bestScore: 0,
              starsEarned: 0,
              totalCorrect: 0,
              totalAnswered: 0,
            };
            const accuracy =
              stats.totalAnswered > 0
                ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
                : 0;

            return (
              <div
                key={sub.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="text-xs font-medium text-slate-500">
                    {sub.shortTitle} · {stats.completedMissions}x selesai
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 truncate">
                    {sub.gameTitle}
                  </h3>
                  <div className="flex items-center gap-4 text-xs text-slate-600 font-mono tabular-nums">
                    <span>Skor Terbaik: {stats.bestScore}</span>
                    <span aria-hidden="true">·</span>
                    <span>Akurasi: {accuracy}%</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center gap-1" aria-label={`${stats.starsEarned} dari 3 bintang`}>
                    {[1, 2, 3].map((n) => (
                      <Star
                        key={n}
                        className={`w-5 h-5 ${
                          n <= stats.starsEarned
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200 fill-slate-100'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onStartSubject(sub.id)}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline whitespace-nowrap"
                  >
                    Mainkan Misi
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Stamps / Badges */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
          Koleksi Lencana Prestasi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BADGES.map((badge) => {
            const isUnlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-5 flex items-start gap-4 ${
                  isUnlocked
                    ? 'bg-white border-amber-200'
                    : 'bg-slate-50/80 border-slate-200 opacity-75'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    isUnlocked
                      ? 'bg-amber-50 text-amber-600 border border-amber-200'
                      : 'bg-slate-200/70 text-slate-400'
                  }`}
                >
                  {isUnlocked ? (
                    <Award className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <Lock className="w-5 h-5" aria-hidden="true" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{isUnlocked ? 'Terbuka' : 'Terkunci'}</span>
                    <span aria-hidden="true">·</span>
                    <span>{badge.requirementLabel}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {badge.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safe Inline Progress Reset */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-slate-500">
          Semua bintang dan skor tersimpan otomatis di peramban ini.
        </p>
        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-red-700 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Progres Belajar</span>
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-red-700">Yakin hapus semua skor?</span>
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setNameInput('Siswa Kelas 4');
                setConfirmReset(false);
              }}
              className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
            >
              Ya, Reset
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Batal
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
