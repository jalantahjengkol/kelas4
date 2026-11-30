import { useState } from 'react';
import {
  Award,
  Check,
  Coins,
  Download,
  Lock,
  RotateCcw,
  Star,
} from 'lucide-react';
import { ACTIVE_GRADE, APP_TITLE, DEFAULT_PLAYER_NAME, GRADE_LABEL, SCHOOL_NAME } from '../config/grade';
import { BADGES, SUBJECTS } from '../data/curriculum';
import { AVATAR_CATALOG, DAILY_QUESTS } from '../data/curriculumSummaries';
import { PlayerProgress, SubjectId } from '../types/game';
import { soundFX } from '../utils/sound';
import { getTotalStars } from '../utils/storage';

interface ProgressBoardProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onResetProgress: () => void;
  onStartSubject: (subjectId: SubjectId) => void;
  onSelectAvatar: (avatarId: string) => void;
  onUnlockAvatar: (avatarId: string, cost: number) => void;
  onClaimDailyQuest: (questId: string, rewardCoins: number, rewardXp: number) => void;
}

function downloadMiniReportPng(progress: PlayerProgress, totalStars: number) {
  const canvas = document.createElement('canvas');
  canvas.width = 1100;
  canvas.height = 820;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clean background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer card frame
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(32, 32, canvas.width - 64, canvas.height - 64, 24);
  ctx.fill();
  ctx.stroke();

  // Top Header Strip
  ctx.fillStyle = '#1D4ED8';
  ctx.beginPath();
  ctx.roundRect(32, 32, canvas.width - 64, 130, [24, 24, 0, 0]);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(`RAPOR MINI SISWA — ${APP_TITLE.toUpperCase()}`, 72, 90);
  ctx.font = '600 20px sans-serif';
  ctx.fillStyle = '#DBEAFE';
  ctx.fillText(`${SCHOOL_NAME} · Kurikulum Merdeka ${GRADE_LABEL}`, 72, 128);

  const avatar = AVATAR_CATALOG.find((a) => a.id === progress.avatarId) || AVATAR_CATALOG[0];

  // Student info
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText(`Nama Siswa: ${progress.playerName}`, 72, 215);
  ctx.font = '500 18px sans-serif';
  ctx.fillStyle = '#475569';
  const dateLabel = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  ctx.fillText(
    `Gelar: ${avatar.name} (${avatar.role})  ·  Tanggal Cetak: ${dateLabel}`,
    72,
    248
  );

  // Summary metrics bar
  const metrics = [
    { label: 'Total XP', val: `${progress.totalXp} XP` },
    { label: 'Total Bintang', val: `${totalStars} / ${SUBJECTS.length * 3}` },
    { label: 'Kombo Terbaik', val: `${progress.bestStreak}x` },
    { label: 'Lencana', val: `${progress.unlockedBadges.length} / ${BADGES.length}` },
  ];

  metrics.forEach((m, i) => {
    const x = 72 + i * 242;
    const y = 278;
    ctx.fillStyle = '#F1F5F9';
    ctx.beginPath();
    ctx.roundRect(x, y, 224, 82, 12);
    ctx.fill();

    ctx.fillStyle = '#64748B';
    ctx.font = '600 15px sans-serif';
    ctx.fillText(m.label, x + 18, y + 30);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(m.val, x + 18, y + 64);
  });

  // 8-Subject Table
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('Capaian Per Mata Pelajaran', 72, 405);

  SUBJECTS.forEach((sub, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 72 + col * 486;
    const y = 425 + row * 78;
    const stats = progress.subjects[sub.id] ?? {
      completedMissions: 0,
      bestScore: 0,
      starsEarned: 0,
      totalCorrect: 0,
      totalAnswered: 0,
    };
    const acc =
      stats.totalAnswered > 0
        ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100)
        : 0;

    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, 466, 66, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText(sub.shortTitle, x + 16, y + 28);

    ctx.fillStyle = '#475569';
    ctx.font = '500 14px sans-serif';
    ctx.fillText(
      `Skor Terbaik: ${stats.bestScore}  ·  Akurasi: ${acc}%  ·  Selesai: ${stats.completedMissions}x`,
      x + 16,
      y + 50
    );

    ctx.fillStyle = '#D97706';
    ctx.font = 'bold 20px sans-serif';
    const starsStr = '★'.repeat(stats.starsEarned) + '☆'.repeat(3 - stats.starsEarned);
    ctx.fillText(starsStr, x + 382, y + 40);
  });

  // Footer signature note
  ctx.fillStyle = '#64748B';
  ctx.font = '500 14px sans-serif';
  ctx.fillText(
    `Dokumen ringkasan belajar mandiri siswa · ${APP_TITLE} ${SCHOOL_NAME}`,
    72,
    766
  );

  const link = document.createElement('a');
  link.download = `Rapor-Arena-Cerdas-${ACTIVE_GRADE}-${progress.playerName.replace(/\s+/g, '-')}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function ProgressBoard({
  progress,
  onUpdateName,
  onResetProgress,
  onStartSubject,
  onSelectAvatar,
  onUnlockAvatar,
  onClaimDailyQuest,
}: ProgressBoardProps) {
  const [nameInput, setNameInput] = useState(progress.playerName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalStars = getTotalStars(progress);
  const currentAvatar =
    AVATAR_CATALOG.find((a) => a.id === progress.avatarId) || AVATAR_CATALOG[0];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) return;
    onUpdateName(trimmed);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  const getQuestCurrent = (id: string) => {
    if (id === 'dq_mission') return Math.min(1, progress.dailyQuest?.missionsToday ?? 0);
    if (id === 'dq_game') return Math.min(1, progress.dailyQuest?.gamesToday ?? 0);
    return Math.min(1, (progress.dailyQuest?.maxStreakToday ?? 0) >= 3 ? 1 : 0);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Profile Header & Inline Name Form */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div
            className="w-16 h-16 rounded-2xl border-2 flex items-center justify-center text-3xl font-bold shrink-0"
            style={{
              backgroundColor: currentAvatar.bgHex,
              borderColor: currentAvatar.accentHex,
              color: currentAvatar.accentHex,
            }}
            aria-hidden="true"
          >
            {currentAvatar.symbol}
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">
              {currentAvatar.name} · {currentAvatar.role} · {GRADE_LABEL}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Papan Bintang {progress.playerName}
            </h1>
            <p className="text-sm text-slate-600 mt-1 tabular-nums">
              {totalStars} dari {SUBJECTS.length * 3} bintang · {progress.totalXp} XP · {progress.coins ?? 0} Koin Cerdas · Kombo {progress.bestStreak}x
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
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

          <button
            type="button"
            onClick={() => {
              soundFX.click();
              downloadMiniReportPng(progress, totalStars);
            }}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-semibold text-blue-700 bg-blue-50 border border-blue-200 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh Rapor Mini</span>
          </button>
        </div>
      </div>

      {/* Daily Quest Panel */}
      <div>
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-display text-xl font-bold text-slate-900">
            Misi Harian Hari Ini
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 tabular-nums">
            <Coins className="w-4 h-4" aria-hidden="true" />
            Saldo: {progress.coins ?? 0} Koin Cerdas
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DAILY_QUESTS.map((quest) => {
            const current = getQuestCurrent(quest.id);
            const isReady = current >= quest.target;
            const isClaimed = (progress.dailyQuest?.claimedIds ?? []).includes(quest.id);

            return (
              <div
                key={quest.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500 tabular-nums">
                    Progres: {current}/{quest.target} · Hadiah +{quest.rewardCoins} Koin & +{quest.rewardXp} XP
                  </div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    {quest.title}
                  </h3>
                </div>

                <button
                  type="button"
                  disabled={!isReady || isClaimed}
                  onClick={() => {
                    soundFX.victory();
                    onClaimDailyQuest(quest.id, quest.rewardCoins, quest.rewardXp);
                  }}
                  className={`w-full py-2 px-3 text-xs font-semibold rounded-lg transition-colors ${
                    isClaimed
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default'
                      : isReady
                        ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {isClaimed ? 'Hadiah Sudah Diambil' : isReady ? 'Ambil Hadiah' : 'Belum Selesai'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Avatar & Koin Cerdas Shop */}
      <div>
        <h2 className="font-display text-xl font-bold text-slate-900 mb-4">
          Pilih Avatar & Toko Koin Cerdas
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {AVATAR_CATALOG.map((av) => {
            const isUnlocked = (progress.unlockedAvatars ?? ['garuda_muda']).includes(av.id);
            const isEquipped = progress.avatarId === av.id;
            const canAfford = (progress.coins ?? 0) >= av.cost;

            return (
              <div
                key={av.id}
                className={`rounded-xl border p-4 flex items-center justify-between gap-3 ${
                  isEquipped ? 'bg-blue-50/50 border-blue-500' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-12 h-12 rounded-xl border flex items-center justify-center text-2xl font-bold shrink-0"
                    style={{
                      backgroundColor: av.bgHex,
                      borderColor: av.accentHex,
                      color: av.accentHex,
                    }}
                    aria-hidden="true"
                  >
                    {av.symbol}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm font-bold text-slate-900 truncate">
                      {av.name}
                    </h3>
                    <p className="text-xs text-slate-500 truncate">{av.role}</p>
                  </div>
                </div>

                {isEquipped ? (
                  <span className="text-xs font-bold text-blue-700 px-3 py-1.5 shrink-0">
                    Dipakai
                  </span>
                ) : isUnlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      soundFX.click();
                      onSelectAvatar(av.id);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    Pakai
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford}
                    onClick={() => {
                      soundFX.correct();
                      onUnlockAvatar(av.id, av.cost);
                    }}
                    className="px-3 py-1.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-700 disabled:bg-slate-200 disabled:text-slate-500 rounded-lg transition-colors whitespace-nowrap shrink-0 tabular-nums"
                  >
                    Buka ({av.cost} Koin)
                  </button>
                )}
              </div>
            );
          })}
        </div>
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
          Semua bintang, koin, avatar, dan skor tersimpan otomatis di peramban ini.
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
                setNameInput(DEFAULT_PLAYER_NAME);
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
