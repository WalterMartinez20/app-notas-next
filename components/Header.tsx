"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const menuRef = useRef<HTMLDivElement>(null);

  // Cerrar el menú si el usuario hace clic afuera de él
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh(); // Refresca el servidor para proteger la ruta inmediatamente
  };

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 bg-white border-b border-slate-200">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-slate-100 rounded-full flex items-center justify-center transition-colors">
          <span className="material-symbols-outlined text-slate-600">menu</span>
        </button>
        <div className="flex items-center gap-2">
          <div className="bg-[#fbbd04] p-1.5 rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-slate-900 font-bold">
              description
            </span>
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-800">
            Keep
          </h1>
        </div>
      </div>

      <div className="flex-1 max-w-2xl px-4">
        <div className="relative group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
            search
          </span>
          <input
            className="w-full bg-slate-100 border-none rounded-xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-[#fbbd04]/50 focus:bg-white transition-all duration-200 outline-none placeholder:text-slate-500 text-slate-800"
            placeholder="Search your notes"
            type="text"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative" ref={menuRef}>
          {/* Botón del Avatar */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="ml-2 bg-slate-200 h-9 w-9 rounded-full overflow-hidden border border-slate-300 hover:ring-2 hover:ring-[#fbbd04] transition-all focus:outline-none"
          >
            {/* Por ahora usamos ui-avatars, luego lo conectaremos a tu tabla profiles */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt="Profile"
              className="h-full w-full object-cover"
              src="https://ui-avatars.com/api/?name=User&background=fbbd04&color=fff"
            />
          </button>

          {/* Menú Dropdown */}
          {isMenuOpen && (
            <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden py-1">
              <div className="px-4 py-3 border-b border-slate-100 mb-1">
                <p className="text-sm font-semibold text-slate-800">
                  My Account
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 font-medium flex items-center gap-2 transition-colors"
              >
                <span className="material-symbols-outlined text-sm">
                  logout
                </span>
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
