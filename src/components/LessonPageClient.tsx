"use client";

import { useProgress } from "@/hooks/useProgress";

export default function LessonPageClient({
  articleId,
}: {
  articleId: string;
}) {
  const { isComplete, toggle } = useProgress();
  const completed = isComplete(articleId);

  return (
    <div className="mt-10 flex justify-center">
      <button
        onClick={() => toggle(articleId)}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm transition-colors ${
          completed
            ? "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100"
            : "bg-[#0D3B44] text-white hover:bg-[#1A5C6B]"
        }`}
      >
        {completed ? (
          <>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M13.854 3.646a.5.5 0 010 .708l-7 7a.5.5 0 01-.708 0l-3.5-3.5a.5.5 0 01.708-.708L6.5 10.293l6.646-6.647a.5.5 0 01.708 0z" />
            </svg>
            Completed
          </>
        ) : (
          "Mark as Complete"
        )}
      </button>
    </div>
  );
}
