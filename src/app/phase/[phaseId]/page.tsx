import Link from "next/link";
import { notFound } from "next/navigation";
import { getPhase } from "@/lib/content-map";
import PhasePageClient from "@/components/PhasePageClient";

export default async function PhasePage({
  params,
}: {
  params: Promise<{ phaseId: string }>;
}) {
  const { phaseId } = await params;
  const phase = getPhase(Number(phaseId));
  if (!phase) notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#0D3B44] transition-colors mb-6"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M10.354 3.354a.5.5 0 00-.708-.708l-5 5a.5.5 0 000 .708l5 5a.5.5 0 00.708-.708L5.707 8l4.647-4.646z" />
        </svg>
        Back to Dashboard
      </Link>

      <p className="text-xs font-bold tracking-widest uppercase text-[#0D3B44] mb-2">
        Phase {phase.id}
      </p>
      <h1 className="text-4xl font-bold text-[#0D3B44] mb-3">{phase.title}</h1>
      <p className="text-gray-500 mb-10 max-w-xl">{phase.description}</p>

      <PhasePageClient phase={phase} />
    </main>
  );
}
