"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  DesignTweaker,
  defaultTweaks,
  type Tweaks,
} from "@/components/design-tweaker";

const features = [
  {
    icon: "◈",
    title: "Project Tracking",
    description:
      "Organize work across projects with status, priority, and progress tracking built in.",
  },
  {
    icon: "⬡",
    title: "Team Collaboration",
    description:
      "Assign tasks to team members, track ownership, and keep everyone aligned.",
  },
  {
    icon: "◎",
    title: "Activity Feed",
    description:
      "Full audit trail of every action — see what changed, when, and by who.",
  },
];

const STORAGE_KEY_THEME = "nexus-home-theme";
const STORAGE_KEY_TWEAKS = "nexus-home-tweaks";

export default function HomePage() {
  const [isDark, setIsDark] = useState(false);
  const [tweaks, setTweaks] = useState<Tweaks>(defaultTweaks);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEY_THEME);
    if (storedTheme === "dark") setIsDark(true);
    else if (storedTheme === "light") setIsDark(false);

    const storedTweaks = localStorage.getItem(STORAGE_KEY_TWEAKS);
    if (storedTweaks) {
      try {
        setTweaks({ ...defaultTweaks, ...JSON.parse(storedTweaks) });
      } catch {
        /* ignore malformed saved tweaks */
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY_THEME, isDark ? "dark" : "light");
  }, [isDark, mounted]);

  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem(STORAGE_KEY_TWEAKS, JSON.stringify(tweaks));
  }, [tweaks, mounted]);

  const toggleTheme = () => setIsDark((v) => !v);

  const accent = tweaks.accent;
  // Tinted surfaces derived from the accent — use color-mix so they work on any base color.
  const accentTintBg = `color-mix(in oklch, ${accent} ${isDark ? 18 : 10}%, transparent)`;
  const accentTintBorder = `color-mix(in oklch, ${accent} ${isDark ? 35 : 20}%, transparent)`;
  const accentText = isDark
    ? `color-mix(in oklch, ${accent} 70%, white)`
    : accent;

  const rootStyle: React.CSSProperties = {
    ["--accent" as string]: accent,
    ["--accent-text" as string]: accentText,
    ["--accent-tint-bg" as string]: accentTintBg,
    ["--accent-tint-border" as string]: accentTintBorder,
    ["--hero-size" as string]: `${tweaks.heroSize}rem`,
    ["--card-radius" as string]: `${tweaks.cardRadius}px`,
    ["--section-py" as string]: `${tweaks.sectionPadY}px`,
  };

  const accentBtn: React.CSSProperties = { backgroundColor: "var(--accent)" };

  return (
    <div
      className={`min-h-screen transition-colors ${isDark ? "bg-zinc-950" : "bg-white"}`}
      style={rootStyle}
    >
      <header
        className={`border-b px-6 py-4 transition-colors ${
          isDark ? "border-zinc-800" : "border-zinc-100"
        }`}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white"
              style={accentBtn}
            >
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
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDark}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? "border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                  : "border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50"
              }`}
            >
              {isDark ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
            <Link
              href="/login"
              className="rounded-full px-4 py-1.5 text-sm font-medium text-white transition-all hover:brightness-110"
              style={accentBtn}
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <section
        className="px-6 text-center"
        style={{ paddingTop: "var(--section-py)", paddingBottom: "var(--section-py)" }}
      >
        <div className="mx-auto max-w-2xl">
          <div
            className="mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors"
            style={{
              borderColor: "var(--accent-tint-border)",
              backgroundColor: "var(--accent-tint-bg)",
              color: "var(--accent-text)",
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            Demo app — SQLite-backed, no Docker needed
          </div>
          <h1
            className={`mb-5 font-bold tracking-tight transition-colors ${
              isDark ? "text-zinc-50" : "text-zinc-900"
            }`}
            style={{ fontSize: "var(--hero-size)", lineHeight: 1.1 }}
          >
            Your projects,
            <br />
            <span style={{ color: "var(--accent-text)" }}>finally organized</span>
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
              className="px-6 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
              style={{ ...accentBtn, borderRadius: "var(--card-radius)" }}
            >
              Get started →
            </Link>
            <Link
              href="/dashboard"
              className={`border px-6 py-3 text-sm font-semibold transition-colors ${
                isDark
                  ? "border-zinc-800 text-zinc-300 hover:bg-zinc-900"
                  : "border-zinc-200 text-zinc-700 hover:bg-zinc-50"
              }`}
              style={{ borderRadius: "var(--card-radius)" }}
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
        className={`border-t px-6 transition-colors ${
          isDark ? "border-zinc-800 bg-zinc-900/50" : "border-zinc-100 bg-zinc-50"
        }`}
        style={{ paddingTop: "var(--section-py)", paddingBottom: "var(--section-py)" }}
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
                className={`border p-6 transition-colors ${
                  isDark ? "border-zinc-800 bg-zinc-900" : "border-zinc-200 bg-white"
                }`}
                style={{ borderRadius: "var(--card-radius)" }}
              >
                <div
                  className="mb-3 flex h-10 w-10 items-center justify-center text-xl transition-colors"
                  style={{
                    borderRadius: `calc(var(--card-radius) * 0.7)`,
                    backgroundColor: "var(--accent-tint-bg)",
                    color: "var(--accent-text)",
                  }}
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
            className="hover:underline"
            style={{ color: "var(--accent-text)" }}
          >
            Sign in to explore
          </Link>
        </p>
      </footer>

      <DesignTweaker tweaks={tweaks} setTweaks={setTweaks} isDark={isDark} />
    </div>
  );
}
