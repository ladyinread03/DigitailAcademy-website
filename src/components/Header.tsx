"use client";

import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { ROLES } from "@/lib/content-map";

export default function Header() {
  const { progress, changeRole } = useProgress();

  return (
    <header className="bg-[#0D3B44] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2">
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="28" height="28" rx="6" fill="white" />
            <rect x="4" y="6" width="8" height="3" rx="1.5" fill="#0D3B44" />
            <rect x="4" y="12" width="12" height="3" rx="1.5" fill="#0D3B44" />
            <rect x="4" y="18" width="10" height="3" rx="1.5" fill="#0D3B44" />
            <rect x="16" y="6" width="8" height="3" rx="1.5" fill="#0D3B44" />
          </svg>
          <span className="text-lg font-semibold tracking-tight">
            Digitail
          </span>
          <span className="text-sm font-normal opacity-75 ml-1">Academy</span>
        </Link>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-1.5">
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="currentColor"
              opacity="0.7"
            >
              <path d="M8 8a3 3 0 100-6 3 3 0 000 6zm0 2c-3.3 0-6 1.3-6 3v1h12v-1c0-1.7-2.7-3-6-3z" />
            </svg>
            <select
              value={progress.currentRole}
              onChange={(e) => changeRole(e.target.value)}
              className="bg-transparent text-sm text-white border-none outline-none cursor-pointer appearance-none pr-4"
            >
              {ROLES.map((role) => (
                <option
                  key={role.value}
                  value={role.value}
                  className="text-gray-900"
                >
                  {role.label}
                </option>
              ))}
            </select>
          </div>
          <button className="opacity-70 hover:opacity-100 transition-opacity">
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 4.25A2.25 2.25 0 015.25 2h5.5A2.25 2.25 0 0113 4.25v2a.75.75 0 01-1.5 0v-2a.75.75 0 00-.75-.75h-5.5a.75.75 0 00-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 00.75-.75v-2a.75.75 0 011.5 0v2A2.25 2.25 0 0110.75 18h-5.5A2.25 2.25 0 013 15.75V4.25z"
              />
              <path
                fillRule="evenodd"
                d="M6 10a.75.75 0 01.75-.75h9.546l-1.048-1.047a.75.75 0 111.06-1.06l2.353 2.353a.75.75 0 010 1.06l-2.353 2.354a.75.75 0 11-1.06-1.06l1.048-1.048H6.75A.75.75 0 016 10z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
