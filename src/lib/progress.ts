import { UserProgress } from "./types";

const STORAGE_KEY = "digitail-academy-progress";

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  currentRole: "veterinarian",
};

export function getProgress(): UserProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return DEFAULT_PROGRESS;
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function toggleLesson(lessonId: string): UserProgress {
  const progress = getProgress();
  const idx = progress.completedLessons.indexOf(lessonId);
  if (idx >= 0) {
    progress.completedLessons.splice(idx, 1);
  } else {
    progress.completedLessons.push(lessonId);
  }
  saveProgress(progress);
  return progress;
}

export function isLessonComplete(lessonId: string): boolean {
  return getProgress().completedLessons.includes(lessonId);
}

export function setRole(role: string): UserProgress {
  const progress = getProgress();
  progress.currentRole = role;
  saveProgress(progress);
  return progress;
}
