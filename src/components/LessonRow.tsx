"use client";

import Link from "next/link";
import type { Priority } from "@/lib/types";

function PriorityBadge({ priority }: { priority: Priority }) {
  if (priority === "must-know") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8564A]">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5 4.5 4z" />
        </svg>
        Must Know
      </span>
    );
  }
  if (priority === "good-to-know") {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gray-400">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
          <path d="M6 1l1.5 3 3.5.5-2.5 2.5.5 3.5L6 9l-3 1.5.5-3.5L1 4.5 4.5 4z" />
        </svg>
        Good to Know
      </span>
    );
  }
  return null;
}

export default function LessonRow({
  href,
  index,
  title,
  priority,
  isComplete,
  onToggle,
}: {
  href: string;
  index: number;
  title: string;
  priority: Priority;
  isComplete: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="flex items-center bg-white border border-gray-200 rounded-xl px-6 py-4 hover:shadow-sm hover:border-gray-300 transition-all duration-200 group">
      <button
        onClick={(e) => {
          e.preventDefault();
          onToggle();
        }}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
          isComplete
            ? "bg-[#0D3B44] border-[#0D3B44]"
            : "border-gray-300 hover:border-[#0D3B44]"
        }`}
      >
        {isComplete && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="white">
            <path
              d="M2.5 6l2.5 2.5 4.5-5"
              stroke="white"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <Link href={href} className="flex-1 flex items-center gap-3 ml-4">
        <span className="text-xs text-gray-400 font-medium min-w-[4rem]">
          Lesson {index}
        </span>
        <PriorityBadge priority={priority} />
        <h4 className="text-sm font-semibold text-[#0D3B44] group-hover:text-[#1A5C6B] transition-colors">
          {title}
        </h4>
      </Link>
    </div>
  );
}
