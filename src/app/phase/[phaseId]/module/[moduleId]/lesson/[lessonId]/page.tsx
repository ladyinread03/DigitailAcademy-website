import Link from "next/link";
import { notFound } from "next/navigation";
import { getPhase, getModule, getLessonsForRole } from "@/lib/content-map";
import { getArticle } from "@/lib/intercom";
import LessonPageClient from "@/components/LessonPageClient";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ phaseId: string; moduleId: string; lessonId: string }>;
}) {
  const { phaseId, moduleId, lessonId } = await params;
  const phaseNum = Number(phaseId);
  const phase = getPhase(phaseNum);
  const mod = getModule(phaseNum, moduleId);
  if (!phase || !mod) notFound();

  const lesson = mod.lessons.find((l) => l.articleId === lessonId);
  if (!lesson) notFound();

  let article;
  try {
    article = await getArticle(lessonId);
  } catch {
    notFound();
  }

  // Use all lessons (not role-filtered) for numbering context
  const allLessons = mod.lessons;
  const lessonIndex = allLessons.findIndex((l) => l.articleId === lessonId) + 1;
  const totalLessons = allLessons.length;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href={`/phase/${phase.id}/module/${mod.id}`}
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-[#0D3B44] transition-colors mb-6"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M10.354 3.354a.5.5 0 00-.708-.708l-5 5a.5.5 0 000 .708l5 5a.5.5 0 00.708-.708L5.707 8l4.647-4.646z" />
        </svg>
        {mod.title}
      </Link>

      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-bold tracking-widest uppercase text-[#0D3B44]">
          Phase {phase.id}
        </span>
        <span className="text-xs text-gray-400">·</span>
        <span className="text-xs text-gray-500 uppercase tracking-wide font-medium">
          Lesson {lessonIndex} of {totalLessons}
        </span>
      </div>

      <h1 className="text-4xl font-bold text-[#0D3B44] mb-8">
        {article.title}
      </h1>

      {article.description && (
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 mb-8">
          <p className="text-gray-600 leading-relaxed">{article.description}</p>
        </div>
      )}

      <div
        className="lesson-content prose prose-slate max-w-none"
        dangerouslySetInnerHTML={{ __html: article.body }}
      />

      <LessonPageClient articleId={article.id} />
    </main>
  );
}
