"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setIsLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="bg-[#f8f8f5] font-sans text-slate-900 min-h-screen">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col items-center justify-center px-4 py-10">
          <div className="flex flex-col w-full max-w-[440px] gap-8 bg-white p-8 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-100">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex items-center justify-center size-16 rounded-full bg-[#fbbd04]/20 text-[#fbbd04]">
                <span className="material-symbols-outlined !text-4xl">
                  lightbulb
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black tracking-tight text-slate-900">
                  BrightNotes
                </h1>
                <p className="text-slate-500 text-sm font-medium">
                  Capture your thoughts instantly
                </p>
              </div>
            </div>

            <div className="flex w-full border-b border-slate-100">
              <div className="flex-1 flex flex-col items-center justify-center border-b-2 border-[#fbbd04] pb-3 pt-2">
                <span className="text-sm font-bold text-slate-900">
                  Sign In
                </span>
              </div>
              <Link
                href="/register"
                className="flex-1 flex flex-col items-center justify-center border-b-2 border-transparent pb-3 pt-2"
              >
                <span className="text-sm font-bold text-slate-400">
                  Sign Up
                </span>
              </Link>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-5">
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg font-medium">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-slate-800 ml-1">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-white h-12 px-4 focus:border-[#fbbd04] focus:ring-1 focus:ring-[#fbbd04] focus:outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                  placeholder="name@example.com"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-sm font-semibold text-slate-800">
                    Password
                  </label>
                  <Link
                    href="#"
                    className="text-xs font-bold text-[#fbbd04] hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-white h-12 px-4 focus:border-[#fbbd04] focus:ring-1 focus:ring-[#fbbd04] focus:outline-none transition-colors text-slate-900 placeholder:text-slate-400"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#fbbd04] hover:bg-[#e5a900] text-slate-900 font-bold rounded-lg transition-colors flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
              >
                <span>{isLoading ? "Loading..." : "Continue"}</span>
                <span className="material-symbols-outlined !text-xl">
                  arrow_forward
                </span>
              </button>
            </form>

            <p className="text-center text-xs text-slate-500">
              By continuing, you agree to our{" "}
              <Link href="#" className="underline hover:text-slate-700">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="underline hover:text-slate-700">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#fbbd04]/20 via-[#fbbd04] to-[#fbbd04]/20"></div>
      </div>
    </div>
  );
}
