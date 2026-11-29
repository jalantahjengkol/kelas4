import { PlayerProgress, SubjectId } from '../types/game';
import { BADGES } from '../data/curriculum';

const STORAGE_KEY = 'arena_cerdas_4_progress_v1';

export const DEFAULT_PROGRESS: PlayerProgress = {
  playerName: 'Siswa Kelas 4',
  totalXp: 0,
  bestStreak: 0,
  soundEnabled: true,
  unlockedBadges: [],
  arcadeBestScore: 0,
  memoryBestMoves: 0,
  subjects: {
    matematika: { completedMissions: 0, bestScore: 0, starsEarned: 0, totalCorrect: 0, totalAnswered: 0 },
    ipas: { completedMissions: 0, bestScore: 0, starsEarned: 0, totalCorrect: 0, totalAnswered: 0 },
    bahasa: { completedMissions: 0, bestScore: 0, starsEarned: 0, totalCorrect: 0, totalAnswered: 0 },
    pancasila: { completedMissions: 0, bestScore: 0, starsEarned: 0, totalCorrect: 0, totalAnswered: 0 },
  },
};

export function loadProgress(): PlayerProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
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
  checkAndAdd('rantai_hebat', progress.bestStreak >= 5);

  const totalStars = (Object.keys(progress.subjects) as SubjectId[]).reduce(
    (sum, key) => sum + progress.subjects[key].starsEarned,
    0
  );
  checkAndAdd('juara_kelas_4', totalStars >= 10);

  // Ensure badge IDs exist in BADGES
  return newlyUnlocked.filter((id) => BADGES.some((b) => b.id === id));
}

export function getTotalStars(progress: PlayerProgress): number {
  return (Object.keys(progress.subjects) as SubjectId[]).reduce(
    (sum, key) => sum + progress.subjects[key].starsEarned,
    0
  );
}
