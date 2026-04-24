"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const features = [
  {
    icon: "◈",
    title: "Project Tracking",
    description: "Organize work across projects with status, priority, and progress tracking built in.",
  },
  {
    icon: "⬡",
    title: "Team Collaboration",
    description: "Assign tasks to team members, track ownership, and keep everyone aligned.",
  },
  {
    icon: "◎",
    title: "Activity Feed",
    description: "Full audit trail of every action — see what changed, when, and by who.",
  },
];

const STORAGE_KEY = "nexus-home-theme";

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (stored === "dark") setIsDark(true);
    else if (stored === "light") setIsDark(false);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY, isDark ? "dark" : "light");
  }, [isDark, mounted]);

  const toggle = () => setIsDark((v) => !v);

  return (
    <div className={`min-h-screen transition-colors ${isDark ? "bg-zinc-950" : "bg-white"}`}>
      <header
        className={`border-b px-6 py-4 transition-colors ${
          isDark ? "border-zinc-800" : "border-zinc-100"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              N
            </div>
            <span
              className={`text-sm font-semibold transition-colors ${
                isDark ? "text-zinc-100" : "text-zinc-900"
              }`}
            >
              Nexus
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? "border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {isDark ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <Link
              href="/login"
              className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <section className="px-6 py-28 text-center">
        <div className="mx-auto max-w-2xl">
          <div
            className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              isDark
                ? "border-indigo-900 bg-indigo-950/50 text-indigo-300"
                : "border-indigo-100 bg-indigo-50 text-indigo-700"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            Demo app — SQLite-backed, no Docker needed
          </div>
          <h1
            className={`mb-5 text-5xl font-bold tracking-tight transition-colors ${
              isDark ? "text-zinc-50" : "text-zinc-900"
            }`}
          >
            Your projects,
            <br />
            <span className={isDark ? "text-indigo-400" : "text-indigo-600"}>
              finally organized
            </span>
          </h1>
          <p
            className={`mb-8 text-lg leading-relaxed transition-colors ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            Nexus is a lightweight project management tool for small teams. Track
            tasks, ship faster, and keep everyone on the same page.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              href="/login"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Get started →
            </Link>
            <Link
              href="/dashboard"
              className={`rounded-xl border px-6 py-3 text-sm font-semibold transition-colors ${
                isDark
                  ? "border-zinc-800 text-zinc-300 hover:bg-zinc-900"
                  : "border-zinc-200 text-zinc-700 hover:bg-zinc-50"
              }`}
            >
              View dashboard
            </Link>
          </div>
          <p
            className={`mt-4 text-xs transition-colors ${
              isDark ? "text-zinc-500" : "text-zinc-400"
            }`}
          >
            Sign in with{" "}
            <code
              className={`rounded px-1.5 py-0.5 font-mono transition-colors ${
                isDark ? "bg-zinc-800 text-zinc-300" : "bg-zinc-100 text-zinc-700"
              }`}
            >
              admin / password
            </code>
          </p>
        </div>
      </section>

      <section
        className={`border-t px-6 py-20 transition-colors ${
          isDark
            ? "border-zinc-800 bg-zinc-900/50"
            : "border-zinc-100 bg-zinc-50"
        }`}
      >
        <div className="mx-auto max-w-4xl">
          <h2
            className={`mb-12 text-center text-2xl font-bold transition-colors ${
              isDark ? "text-zinc-50" : "text-zinc-900"
            }`}
          >
            Everything your team needs
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className={`rounded-2xl border p-6 transition-colors ${
                  isDark
                    ? "border-zinc-800 bg-zinc-900"
                    : "border-zinc-200 bg-white"
                }`}
              >
                <div
                  className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-xl transition-colors ${
                    isDark
                      ? "bg-indigo-950/60 text-indigo-400"
                      : "bg-indigo-50 text-indigo-600"
                  }`}
                >
                  {f.icon}
                </div>
                <h3
                  className={`mb-2 font-semibold transition-colors ${
                    isDark ? "text-zinc-100" : "text-zinc-900"
                  }`}
                >
                  {f.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed transition-colors ${
                    isDark ? "text-zinc-400" : "text-zinc-500"
                  }`}
                >
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer
        className={`border-t px-6 py-8 text-center transition-colors ${
          isDark ? "border-zinc-800" : "border-zinc-100"
        }`}
      >
        <p
          className={`text-xs transition-colors ${
            isDark ? "text-zinc-500" : "text-zinc-400"
          }`}
        >
          Nexus — a demo application.{" "}
          <Link
            href="/login"
            className={`hover:underline ${
              isDark ? "text-indigo-400" : "text-indigo-600"
            }`}
          >
            Sign in to explore
          </Link>
        </p>
      </footer>
    </div>
  );
}
