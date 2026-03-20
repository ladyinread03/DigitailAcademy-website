"use client";

import { useState, useEffect, useCallback } from "react";
import { UserProgress } from "@/lib/types";
import { getProgress, toggleLesson, setRole } from "@/lib/progress";

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    currentRole: "general-user",
  });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProgress(getProgress());
    setLoaded(true);
  }, []);

  const toggle = useCallback((lessonId: string) => {
    const updated = toggleLesson(lessonId);
    setProgress({ ...updated });
  }, []);

  const changeRole = useCallback((role: string) => {
    const updated = setRole(role);
    setProgress({ ...updated });
  }, []);

  const isComplete = useCallback(
    (lessonId: string) => progress.completedLessons.includes(lessonId),
    [progress.completedLessons]
  );

  const completedCount = useCallback(
    (lessonIds: string[]) =>
      lessonIds.filter((id) => progress.completedLessons.includes(id)).length,
    [progress.completedLessons]
  );

  return { progress, loaded, toggle, changeRole, isComplete, completedCount };
}
