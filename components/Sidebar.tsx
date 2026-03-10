"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-64 fixed left-0 top-[64px] bottom-0 hidden md:block px-3 py-4 bg-[#f8f8f5]">
      <nav className="space-y-1">
        <Link
          href="/"
          className={`flex items-center gap-5 px-4 py-3 rounded-full font-medium transition-colors ${isActive("/") ? "bg-[#fbbd04]/20 text-slate-900" : "hover:bg-slate-200/50 text-slate-600"}`}
        >
          <span
            className={`material-symbols-outlined ${isActive("/") ? "text-[#fbbd04] fill-current" : ""}`}
          >
            lightbulb
          </span>
          Notes
        </Link>
        <Link
          href="/archive"
          className={`flex items-center gap-5 px-4 py-3 rounded-full transition-colors ${isActive("/archive") ? "bg-[#fbbd04]/20 text-slate-900 font-medium" : "hover:bg-slate-200/50 text-slate-600"}`}
        >
          <span
            className={`material-symbols-outlined ${isActive("/archive") ? "text-[#fbbd04] fill-current" : ""}`}
          >
            archive
          </span>
          Archive
        </Link>
      </nav>
    </aside>
  );
}
