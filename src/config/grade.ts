export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6;

function resolveActiveGrade(): GradeLevel {
  if (typeof window !== 'undefined') {
    const param = new URLSearchParams(window.location.search).get('kelas');
    const parsedParam = param ? parseInt(param, 10) : NaN;
    if (parsedParam >= 1 && parsedParam <= 6) {
      return parsedParam as GradeLevel;
    }
  }
  const envRaw = import.meta.env.VITE_GRADE;
  const parsedEnv = envRaw ? parseInt(String(envRaw), 10) : NaN;
  if (parsedEnv >= 1 && parsedEnv <= 6) {
    return parsedEnv as GradeLevel;
  }
  return 4;
}

export const ACTIVE_GRADE: GradeLevel = resolveActiveGrade();
export const SCHOOL_NAME = 'SDN 4 PUTRAJAWA';
export const APP_TITLE = `Arena Cerdas ${ACTIVE_GRADE}`;
export const FULL_APP_NAME = `${APP_TITLE} - ${SCHOOL_NAME}`;
export const GRADE_LABEL = `Kelas ${ACTIVE_GRADE} SD`;
export const DEFAULT_PLAYER_NAME = `Siswa Kelas ${ACTIVE_GRADE}`;
export const APK_ASSET_NAME = `Arena-Cerdas-${ACTIVE_GRADE}.apk`;
