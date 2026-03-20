"use client";

import { useProgress } from "@/hooks/useProgress";
import { getLessonsForRole } from "@/lib/content-map";
import type { RoleValue } from "@/lib/content-map";
import type { Phase } from "@/lib/types";
import ModuleCard from "./ModuleCard";

export default function PhasePageClient({ phase }: { phase: Phase }) {
  const { progress } = useProgress();
  const role = progress.currentRole as RoleValue;

  return (
    <div className="space-y-4">
      {phase.modules.map((mod) => {
        const lessons = getLessonsForRole(mod.lessons, role);
        return (
          <ModuleCard
            key={mod.id}
            href={`/phase/${phase.id}/module/${mod.id}`}
            title={mod.title}
            description=""
            lessonCount={lessons.length}
          />
        );
      })}
    </div>
  );
}
