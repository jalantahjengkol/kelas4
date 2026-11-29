import { PlayerProgress, SubjectId, SubjectStats } from '../types/game';
import { BADGES } from '../data/curriculum';

const STORAGE_KEY = 'arena_cerdas_4_progress_v2';
const LEGACY_STORAGE_KEY = 'arena_cerdas_4_progress_v1';

const emptyStats = (): SubjectStats => ({
  completedMissions: 0,
  bestScore: 0,
  starsEarned: 0,
  totalCorrect: 0,
  totalAnswered: 0,
});

export const DEFAULT_PROGRESS: PlayerProgress = {
  playerName: 'Siswa Kelas 4',
  totalXp: 0,
  bestStreak: 0,
  soundEnabled: true,
  unlockedBadges: [],
  arcadeBestScore: 0,
  memoryBestMoves: 0,
  snakesWins: 0,
  ludoWins: 0,
  subjects: {
    matematika: emptyStats(),
    ipas: emptyStats(),
    bahasa: emptyStats(),
    pancasila: emptyStats(),
    inggris: emptyStats(),
    sunda: emptyStats(),
    pjok: emptyStats(),
    seni: emptyStats(),
  },
};

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      subjects: {
        ...DEFAULT_PROGRESS.subjects,
        ...(parsed.subjects || {}),
      },
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function evaluateNewBadges(progress: PlayerProgress): string[] {
  const earned = new Set(progress.unlockedBadges);
  const newlyUnlocked: string[] = [];

  const checkAndAdd = (id: string, condition: boolean) => {
    if (condition && !earned.has(id)) {
      earned.add(id);
      newlyUnlocked.push(id);
    }
  };

  checkAndAdd('bintang_matematika', progress.subjects.matematika.starsEarned >= 2);
  checkAndAdd('penjelajah_ipas', progress.subjects.ipas.starsEarned >= 2);
  checkAndAdd('perangkai_kata', progress.subjects.bahasa.starsEarned >= 2);
  checkAndAdd('penjaga_bhinneka', progress.subjects.pancasila.starsEarned >= 2);
  checkAndAdd('bintang_inggris', progress.subjects.inggris.starsEarned >= 2);
  checkAndAdd('jago_basa_sunda', progress.subjects.sunda.starsEarned >= 2);
  checkAndAdd('atlet_sehat', progress.subjects.pjok.starsEarned >= 2);
  checkAndAdd('seniman_kreatif', progress.subjects.seni.starsEarned >= 2);
  checkAndAdd('rantai_hebat', progress.bestStreak >= 5);
  checkAndAdd('juara_kelas_4', getTotalStars(progress) >= 16);

  return newlyUnlocked.filter((id) => BADGES.some((b) => b.id === id));
}

export function getTotalStars(progress: PlayerProgress): number {
  return (Object.keys(progress.subjects) as SubjectId[]).reduce(
    (sum, key) => sum + (progress.subjects[key]?.starsEarned || 0),
    0
  );
}
