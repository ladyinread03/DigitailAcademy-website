import Link from "next/link";

export default function ModuleCard({
  href,
  title,
  description,
  lessonCount,
}: {
  href: string;
  title: string;
  description: string;
  lessonCount: number;
}) {
  return (
    <Link
      href={href}
      className="block bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200 group"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 bg-[#0D3B44]/5 rounded-lg flex items-center justify-center">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="14"
              height="14"
              rx="3"
              stroke="#0D3B44"
              strokeWidth="1.5"
            />
            <rect x="6" y="7" width="5" height="1.5" rx="0.75" fill="#0D3B44" />
            <rect x="6" y="10" width="8" height="1.5" rx="0.75" fill="#0D3B44" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-[#0D3B44] group-hover:text-[#1A5C6B] transition-colors">
            {title}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{description}</p>
          <p className="text-xs text-gray-400 mt-2">
            {lessonCount} lessons for your role
          </p>
        </div>
      </div>
    </Link>
  );
}
