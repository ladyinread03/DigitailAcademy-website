"use client";

import { useProgress } from "@/hooks/useProgress";
import { getLessonsForRole, getPriorityForRole } from "@/lib/content-map";
import type { RoleValue } from "@/lib/content-map";
import type { Module } from "@/lib/types";
import LessonRow from "./LessonRow";

export default function ModulePageClient({
  phaseId,
  mod,
}: {
  phaseId: number;
  mod: Module;
}) {
  const { progress, isComplete, toggle } = useProgress();
  const role = progress.currentRole as RoleValue;
  const lessons = getLessonsForRole(mod.lessons, role);

  return (
    <div className="space-y-3">
      {lessons.map((lesson, i) => (
        <LessonRow
          key={lesson.articleId}
          href={`/phase/${phaseId}/module/${mod.id}/lesson/${lesson.articleId}`}
          index={i + 1}
          title={lesson.title}
          priority={getPriorityForRole(lesson, role)}
          isComplete={isComplete(lesson.articleId)}
          onToggle={() => toggle(lesson.articleId)}
        />
      ))}
    </div>
  );
}
