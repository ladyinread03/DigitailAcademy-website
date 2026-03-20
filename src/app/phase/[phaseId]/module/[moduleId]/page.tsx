import { notFound } from "next/navigation";
import { getPhase, getModule } from "@/lib/content-map";
import Breadcrumb from "@/components/Breadcrumb";
import ModulePageClient from "@/components/ModulePageClient";

export default async function ModulePage({
  params,
}: {
  params: Promise<{ phaseId: string; moduleId: string }>;
}) {
  const { phaseId, moduleId } = await params;
  const phaseNum = Number(phaseId);
  const phase = getPhase(phaseNum);
  const mod = getModule(phaseNum, moduleId);
  if (!phase || !mod) notFound();

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Breadcrumb
        items={[
          { label: "Dashboard", href: "/" },
          {
            label: `Phase ${phase.id}: ${phase.title}`,
            href: `/phase/${phase.id}`,
          },
          { label: mod.title },
        ]}
      />

      <div className="mt-6 mb-8">
        <p className="text-xs font-bold tracking-widest uppercase text-[#0D3B44] mb-2">
          Module
        </p>
        <h1 className="text-4xl font-bold text-[#0D3B44] mb-3">{mod.title}</h1>
      </div>

      <ModulePageClient phaseId={phaseNum} mod={mod} />
    </main>
  );
}
