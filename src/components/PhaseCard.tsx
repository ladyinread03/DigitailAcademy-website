import Link from "next/link";

export default function PhaseCard({
  phaseId,
  title,
  description,
  lessonCount,
  completedCount,
}: {
  phaseId: number;
  title: string;
  description: string;
  lessonCount: number;
  completedCount: number;
}) {
  const pct = lessonCount > 0 ? Math.round((completedCount / lessonCount) * 100) : 0;

  return (
    <Link
      href={`/phase/${phaseId}`}
      className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200 group"
    >
      <div className="mb-3">
        <span className="text-xs font-bold tracking-widest uppercase text-[#0D3B44]">
          Phase {phaseId}
        </span>
      </div>
      <h3 className="text-lg font-bold text-[#0D3B44] mb-2 group-hover:text-[#1A5C6B] transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{description}</p>
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-400">{lessonCount} lessons</span>
        <span className="font-semibold text-[#0D3B44]">{pct}%</span>
      </div>
      <div className="mt-2 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#0D3B44] rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  );
}
