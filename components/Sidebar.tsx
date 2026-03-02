import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 fixed left-0 top-[64px] bottom-0 hidden md:block px-3 py-4 bg-[#f8f8f5]">
      <nav className="space-y-1">
        <Link
          className="flex items-center gap-5 px-4 py-3 bg-[#fbbd04]/20 text-slate-900 rounded-full font-medium"
          href="/"
        >
          {/* Agregamos fill para que el icono se vea sólido como en el diseño */}
          <span className="material-symbols-outlined text-[#fbbd04] fill-current">
            lightbulb
          </span>
          Notes
        </Link>
        <a
          className="flex items-center gap-5 px-4 py-3 hover:bg-slate-200/50 text-slate-600 rounded-full transition-colors"
          href="#"
        >
          <span className="material-symbols-outlined">archive</span>
          Archive
        </a>
      </nav>
    </aside>
  );
}
