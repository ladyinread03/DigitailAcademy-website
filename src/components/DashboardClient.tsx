"use client";

import { useProgress } from "@/hooks/useProgress";
import { PHASES, getLessonsForRole } from "@/lib/content-map";
import type { RoleValue } from "@/lib/content-map";
import PhaseCard from "./PhaseCard";
import ProgressBar from "./ProgressBar";

export default function DashboardClient() {
  const { progress, completedCount, loaded } = useProgress();
  const role = progress.currentRole as RoleValue;

  const phaseData = PHASES.map((phase) => {
    const allLessons = phase.modules.flatMap((m) =>
      getLessonsForRole(m.lessons, role)
    );
    const ids = allLessons.map((l) => l.articleId);
    return { phase, ids, total: ids.length };
  });

  const allIds = phaseData.flatMap((p) => p.ids);
  const totalCompleted = loaded ? completedCount(allIds) : 0;
  const completedPhases = phaseData.filter(
    (p) => p.total > 0 && loaded && completedCount(p.ids) === p.total
  ).length;

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-10">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-base font-bold text-[#0D3B44]">
            Overall Progress
          </h2>
        </div>
        {loaded && <ProgressBar value={totalCompleted} max={allIds.length} />}
        <p className="text-sm text-gray-500 mt-2">
          {completedPhases} of {PHASES.length} phases completed
        </p>
      </div>

      <h2 className="text-2xl font-bold text-[#0D3B44] mb-6">Your Phases</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {phaseData.map(({ phase, ids, total }) => (
          <PhaseCard
            key={phase.id}
            phaseId={phase.id}
            title={phase.title}
            description={phase.description}
            lessonCount={total}
            completedCount={loaded ? completedCount(ids) : 0}
          />
        ))}
      </div>
    </>
  );
}
