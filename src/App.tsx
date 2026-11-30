import { useEffect, useState } from 'react';
import {
  Play,
  Star,
  Volume2,
  VolumeX,
  FlaskConical,
  Clock,
  Sparkles,
  ArrowRight,
  Gamepad2,
  Coins,
  RefreshCw,
} from 'lucide-react';
import { ACTIVE_GRADE, APP_TITLE, GRADE_LABEL, SCHOOL_NAME } from './config/grade';
import { QUESTIONS, SUBJECTS } from './data/curriculum';
import { DAILY_QUESTS } from './data/curriculumSummaries';
import { GameMode, NavSection, PlayerProgress, SubjectId } from './types/game';
import {
  DEFAULT_PROGRESS,
  evaluateNewBadges,
  getTotalStars,
  loadProgress,
  normalizeDailyQuest,
  saveProgress,
} from './utils/storage';
import { soundFX } from './utils/sound';
import { TopBar } from './components/TopBar';
import { UpdateNotice } from './components/UpdateNotice';
import { ResilientImage } from './components/ResilientImage';
import { SubjectCardArt } from './components/SubjectCardArt';
import { InteractiveSimulations } from './components/InteractiveSimulations';
import { GameArena } from './components/GameArena';
import { ProgressBoard } from './components/ProgressBoard';
import { FunGamesZone } from './components/FunGamesZone';
import heroBelajarImg from './assets/images/hero_belajar_nusantara_1795920736568.jpg';

export default function App() {
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());
  const [activeSection, setActiveSection] = useState<NavSection>('beranda');
  const [selectedMode, setSelectedMode] = useState<GameMode>('santai');
  const [activeSubject, setActiveSubject] = useState<SubjectId | null>(null);
  const [manualUpdateTick, setManualUpdateTick] = useState(0);
  const [updateStatusMsg, setUpdateStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    soundFX.setEnabled(progress.soundEnabled);
    saveProgress(progress);
  }, [progress]);

  const handleToggleSound = () => {
    const nextVal = !progress.soundEnabled;
    soundFX.setEnabled(nextVal);
    if (nextVal) soundFX.click();
    setProgress((prev) => ({ ...prev, soundEnabled: nextVal }));
  };

  const handleStartSubject = (subjectId: SubjectId) => {
    soundFX.click();
    setActiveSubject(subjectId);
  };

  const handleCompleteMission = (result: {
    subjectId: SubjectId;
    score: number;
    correctCount: number;
    totalCount: number;
    maxStreakInRun: number;
    starsEarned: number;
    correctQuestionIds: string[];
    wrongQuestionIds: string[];
  }): string[] => {
    let unlockedNow: string[] = [];

    setProgress((prev) => {
      const prevSub = prev.subjects[result.subjectId] ?? {
        completedMissions: 0,
        bestScore: 0,
        starsEarned: 0,
        totalCorrect: 0,
        totalAnswered: 0,
      };
      const dq = normalizeDailyQuest(prev.dailyQuest);
      const earnedCoins = 10 + result.starsEarned * 10;

      // Update missed question bank: remove answered correctly, add newly wrong
      const missedSet = new Set(prev.missedQuestionIds ?? []);
      result.correctQuestionIds.forEach((id) => missedSet.delete(id));
      result.wrongQuestionIds.forEach((id) => missedSet.add(id));

      const updated: PlayerProgress = {
        ...prev,
        totalXp: prev.totalXp + result.score,
        coins: (prev.coins ?? 0) + earnedCoins,
        bestStreak: Math.max(prev.bestStreak, result.maxStreakInRun),
        missedQuestionIds: Array.from(missedSet),
        dailyQuest: {
          ...dq,
          missionsToday: dq.missionsToday + 1,
          maxStreakToday: Math.max(dq.maxStreakToday, result.maxStreakInRun),
        },
        subjects: {
          ...prev.subjects,
          [result.subjectId]: {
            completedMissions: prevSub.completedMissions + 1,
            bestScore: Math.max(prevSub.bestScore, result.score),
            starsEarned: Math.max(prevSub.starsEarned, result.starsEarned),
            totalCorrect: prevSub.totalCorrect + result.correctCount,
            totalAnswered: prevSub.totalAnswered + result.totalCount,
          },
        },
      };
      unlockedNow = evaluateNewBadges(updated);
      if (unlockedNow.length > 0) {
        updated.unlockedBadges = [...updated.unlockedBadges, ...unlockedNow];
      }
      return updated;
    });

    return unlockedNow;
  };

  const handleNavigate = (section: NavSection) => {
    soundFX.click();
    setActiveSubject(null);
    setActiveSection(section);
  };

  const handleQuickPlay = () => {
    // Pick the first subject that has < 3 stars, or default to Matematika
    const nextSubject =
      SUBJECTS.find((s) => (progress.subjects[s.id]?.starsEarned ?? 0) < 3)?.id || 'matematika';
    handleStartSubject(nextSubject);
  };

  const totalStars = getTotalStars(progress);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onQuickPlay={handleQuickPlay}
      />

      <UpdateNotice
        manualCheckTick={manualUpdateTick}
        onStatusMessage={(msg) => setUpdateStatusMsg(msg)}
      />

      <main className="flex-1">
        {activeSubject ? (
          <GameArena
            subjectId={activeSubject}
            mode={selectedMode}
            soundEnabled={progress.soundEnabled}
            missedQuestionIds={progress.missedQuestionIds ?? []}
            onToggleSound={handleToggleSound}
            onExit={() => setActiveSubject(null)}
            onCompleteMission={handleCompleteMission}
          />
        ) : activeSection === 'hiburan' ? (
          <FunGamesZone
            ludoWins={progress.ludoWins ?? 0}
            snakesWins={progress.snakesWins ?? 0}
            tugWins={progress.tugWins ?? 0}
            wordScrambleWins={progress.wordScrambleWins ?? 0}
            arcadeBestScore={progress.arcadeBestScore}
            memoryBestMoves={progress.memoryBestMoves}
            onLudoWin={(bonusXp) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 25,
                  ludoWins: (prev.ludoWins ?? 0) + 1,
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onSnakesWin={(bonusXp) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 20,
                  snakesWins: (prev.snakesWins ?? 0) + 1,
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onTugWin={(bonusXp) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 20,
                  tugWins: (prev.tugWins ?? 0) + 1,
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onWordScrambleSolve={(bonusXp) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 10,
                  wordScrambleWins: (prev.wordScrambleWins ?? 0) + 1,
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onArcadeFinish={(score) => {
              const bonusXp = Math.round(score / 2);
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 10,
                  arcadeBestScore: Math.max(prev.arcadeBestScore, score),
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onMemoryWin={(moves, bonusXp) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + bonusXp,
                  coins: (prev.coins ?? 0) + 15,
                  memoryBestMoves:
                    prev.memoryBestMoves === 0 ? moves : Math.min(prev.memoryBestMoves, moves),
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
            onRiddleCorrect={(pts) => {
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                return {
                  ...prev,
                  totalXp: prev.totalXp + pts,
                  coins: (prev.coins ?? 0) + 8,
                  dailyQuest: { ...dq, gamesToday: dq.gamesToday + 1 },
                };
              });
            }}
          />
        ) : activeSection === 'simulasi' ? (
          <InteractiveSimulations />
        ) : activeSection === 'prestasi' ? (
          <ProgressBoard
            progress={progress}
            onUpdateName={(name) => setProgress((prev) => ({ ...prev, playerName: name }))}
            onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
            onStartSubject={handleStartSubject}
            onSelectAvatar={(avatarId) =>
              setProgress((prev) => ({ ...prev, avatarId }))
            }
            onUnlockAvatar={(avatarId, cost) =>
              setProgress((prev) => {
                if ((prev.coins ?? 0) < cost) return prev;
                const unlocked = prev.unlockedAvatars ?? ['garuda_muda'];
                return {
                  ...prev,
                  coins: (prev.coins ?? 0) - cost,
                  avatarId,
                  unlockedAvatars: unlocked.includes(avatarId) ? unlocked : [...unlocked, avatarId],
                };
              })
            }
            onClaimDailyQuest={(questId, rewardCoins, rewardXp) =>
              setProgress((prev) => {
                const dq = normalizeDailyQuest(prev.dailyQuest);
                if (dq.claimedIds.includes(questId)) return prev;
                return {
                  ...prev,
                  coins: (prev.coins ?? 0) + rewardCoins,
                  totalXp: prev.totalXp + rewardXp,
                  dailyQuest: {
                    ...dq,
                    claimedIds: [...dq.claimedIds, questId],
                  },
                };
              })
            }
          />
        ) : (
          <>
            {/* Hero Section (shown on Beranda) */}
            {activeSection === 'beranda' && (
              <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-6 sm:pt-12 sm:pb-8">
                <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Left Editorial & Action Zone */}
                  <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                      <p className="text-sm font-medium text-slate-500">
                        Kurikulum Merdeka · 8 Mata Pelajaran · {QUESTIONS.length} Misi · 7 Game Hiburan
                      </p>
                      <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-slate-900 leading-[1.15] tracking-tight">
                        Belajar Kelas {ACTIVE_GRADE} Jadi Seru Lewat Misi & Permainan
                      </h1>
                      <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                        Dilengkapi Rangkuman Materi, Suara Pembaca Soal, Misi Harian, Rapor Mini, serta 7 game seru termasuk Ludo Cerdas, Ular Tangga, Tarik Tambang Matematika, dan Susun Kata.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handleQuickPlay}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
                      >
                        <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                        <span>Mulai Misi Belajar</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNavigate('hiburan')}
                        className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                      >
                        <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                        <span>Main di Zona Hiburan</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Hero Artwork */}
                  <div className="lg:col-span-6 min-h-[240px] lg:min-h-[380px] bg-slate-100 border-t lg:border-t-0 lg:border-l border-slate-200">
                    <ResilientImage
                      src={heroBelajarImg}
                      alt={`Meja belajar interaktif berisi balok pecahan, kaca pembesar daun, bola dunia Nusantara, dan buku catatan ${GRADE_LABEL}`}
                      fallbackTitle={`Arena Belajar ${GRADE_LABEL}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* 4-Column Summary KPI Strip Directly Below Hero Split */}
                <div className="mt-6 bg-white border border-slate-200 rounded-2xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
                  <div className="p-5">
                    <p className="text-xs font-medium text-slate-500 mb-1">Total Poin XP</p>
                    <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {progress.totalXp} XP
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-slate-500 mb-1">Bintang Terkumpul</p>
                    <p className="font-mono text-2xl font-bold text-amber-600 tabular-nums">
                      {totalStars} / 24
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-slate-500 mb-1">Koin Cerdas</p>
                    <p className="font-mono text-2xl font-bold text-emerald-700 tabular-nums">
                      {progress.coins ?? 0} Koin
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs font-medium text-slate-500 mb-1">Lencana Prestasi</p>
                    <p className="font-mono text-2xl font-bold text-blue-700 tabular-nums">
                      {progress.unlockedBadges.length} / 10
                    </p>
                  </div>
                </div>

                {/* Compact Daily Quest Quick Bar */}
                {(() => {
                  const dq = normalizeDailyQuest(progress.dailyQuest);
                  const doneCount =
                    (dq.missionsToday >= 1 ? 1 : 0) +
                    (dq.gamesToday >= 1 ? 1 : 0) +
                    (dq.maxStreakToday >= 3 ? 1 : 0);
                  return (
                    <div className="mt-4 bg-white border border-slate-200 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 text-sm">
                        <Coins className="w-4 h-4 text-amber-600 shrink-0" aria-hidden="true" />
                        <span className="font-semibold text-slate-900">
                          Misi Harian: {doneCount}/{DAILY_QUESTS.length} selesai
                        </span>
                        <span className="text-slate-500 hidden sm:inline">
                          · Selesaikan misi & game untuk kumpulkan Koin Cerdas
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleNavigate('prestasi')}
                        className="text-xs font-semibold text-blue-700 hover:underline whitespace-nowrap"
                      >
                        Lihat Misi, Avatar & Rapor Mini
                      </button>
                    </div>
                  );
                })()}
              </section>
            )}

            {/* Mission Grid Section (Shown on both Beranda and Pilih Misi) */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm font-medium text-slate-500 mb-1">
                    8 Mata Pelajaran · {QUESTIONS.length} Tantangan Interaktif (10 Soal Acak per Sesi)
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Pilih Misi Mata Pelajaran
                  </h2>
                </div>

                {/* Mode Toolbar + Sound Toggle */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg"
                    role="group"
                    aria-label="Pilih Mode Bermain"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.click();
                        setSelectedMode('santai');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        selectedMode === 'santai'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Mode Santai</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.click();
                        setSelectedMode('tantangan');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                        selectedMode === 'tantangan'
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Tantangan 25d</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleSound}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
                  >
                    {progress.soundEnabled ? (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                        <span>Suara: Aktif</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                        <span>Suara: Mati</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {SUBJECTS.map((sub) => {
                  const stats = progress.subjects[sub.id] ?? {
                    completedMissions: 0,
                    bestScore: 0,
                    starsEarned: 0,
                    totalCorrect: 0,
                    totalAnswered: 0,
                  };
                  const missedCount = QUESTIONS.filter(
                    (q) =>
                      q.subject === sub.id &&
                      (progress.missedQuestionIds ?? []).includes(q.id)
                  ).length;

                  return (
                    <article
                      key={sub.id}
                      className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row items-stretch"
                    >
                      <div className="sm:w-48 lg:w-52 shrink-0 bg-slate-100 border-b sm:border-b-0 sm:border-r border-slate-200">
                        <SubjectCardArt subject={sub} />
                      </div>

                      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="text-xs font-medium text-slate-500">
                            {sub.shortTitle} · {sub.topicsLabel}
                            {missedCount > 0 ? ` · ${missedCount} soal perlu diulang` : ''}
                          </div>
                          <h3 className="font-display text-xl font-bold text-slate-900">
                            {sub.gameTitle}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            {sub.subtitle}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-1" aria-label={`Meraih ${stats.starsEarned} dari 3 bintang`}>
                            {[1, 2, 3].map((n) => (
                              <Star
                                key={n}
                                className={`w-4 h-4 ${
                                  n <= stats.starsEarned
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-200 fill-slate-100'
                                }`}
                                aria-hidden="true"
                              />
                            ))}
                            <span className="ml-1.5 font-mono text-xs font-medium text-slate-500 tabular-nums">
                              {stats.bestScore > 0 ? `${stats.bestScore} pts` : 'Belum dimainkan'}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleStartSubject(sub.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-slate-900 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Mainkan</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Zona Main Hiburan Showcase (30% Fun Games Balance) */}
            <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-sm font-medium text-slate-500">
                    Zona Main · 30% Hiburan Ceria & Bonus XP
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Waktunya Bermain di Arena Hiburan!
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Segarkan pikiran dengan 7 permainan seru: Ludo Cerdas (1v1, 4 Pemain Bot, Berdua), Ular Tangga, Tarik Tambang Hitung Cepat, Susun Kata, Tangkap Bintang, Cocok Kartu, dan Teka-Teki Ceria.
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono text-slate-600 tabular-nums">
                    <span>Menang Ludo: {progress.ludoWins ?? 0}x</span>
                    <span aria-hidden="true">·</span>
                    <span>Menang Ular Tangga: {progress.snakesWins ?? 0}x</span>
                    <span aria-hidden="true">·</span>
                    <span>Tarik Tambang: {progress.tugWins ?? 0}x</span>
                    <span aria-hidden="true">·</span>
                    <span>Susun Kata: {progress.wordScrambleWins ?? 0} kata</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleNavigate('hiburan')}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Gamepad2 className="w-4 h-4" aria-hidden="true" />
                    <span>Buka Zona Main</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavigate('simulasi')}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <FlaskConical className="w-4 h-4" aria-hidden="true" />
                    <span>Simulasi Lab</span>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <p className="tabular-nums">
              {APP_TITLE} · {SCHOOL_NAME} · {GRADE_LABEL} · {import.meta.env.VITE_APP_VERSION || 'v1.0'}
            </p>
            <button
              type="button"
              onClick={() => setManualUpdateTick((t) => t + 1)}
              className="inline-flex items-center gap-1 text-blue-700 hover:underline font-medium"
            >
              <RefreshCw className="w-3 h-3" aria-hidden="true" />
              <span>Cek Update APK</span>
            </button>
            {updateStatusMsg && <span className="text-slate-600">· {updateStatusMsg}</span>}
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('misi')}
              className="hover:text-slate-900 transition-colors"
            >
              Semua Misi
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('hiburan')}
              className="hover:text-slate-900 transition-colors"
            >
              Zona Main
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('simulasi')}
              className="hover:text-slate-900 transition-colors"
            >
              Simulasi Lab
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('prestasi')}
              className="hover:text-slate-900 transition-colors"
            >
              Papan Bintang
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
