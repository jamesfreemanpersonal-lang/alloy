"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";
import { VariantPicker } from "./variant-picker";

const chapters = [
  {
    tag: "01 — Start here",
    title: "Welcome to Nexus.",
    lede: "A small, opinionated tool for small teams that don't want a 14-screen setup wizard.",
    bullets: [
      "No config, no Docker, no team invite fatigue.",
      "SQLite under the hood, ready in seconds.",
      "Designed for teams of 2–20 shipping real work.",
    ],
  },
  {
    tag: "02 — Projects",
    title: "Group the work that belongs together.",
    lede: "Projects hold status, priority, ownership, and a rolling progress number so you always know where things stand.",
    bullets: [
      "Active, review, completed — clear lifecycle.",
      "Priority flags keep the important stuff visible.",
      "Progress updates as tasks close out.",
    ],
  },
  {
    tag: "03 — Tasks",
    title: "Break it down, assign it, close it out.",
    lede: "Every task has an owner, a project, a priority, and a status. No surprise who's doing what.",
    bullets: [
      "Drag through todo → in progress → done.",
      "Filter by assignee, project, or priority.",
      "Per-task activity log for the receipts.",
    ],
  },
  {
    tag: "04 — Activity",
    title: "Nothing happens in secret.",
    lede: "Every create, update, complete, and comment lands in a single feed. Stand-ups practically write themselves.",
    bullets: [
      "Real-time audit trail across the whole workspace.",
      "Filter by person or project.",
      "Notifications for the things that touch you.",
    ],
  },
];

export function VariantB() {
  const [active, setActive] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const formRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isNaN(i)) setActive(i);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const progress = ((active + 1) / (chapters.length + 1)) * 100;

  const scrollToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="grid min-h-screen grid-cols-1 bg-zinc-950 text-zinc-100 lg:grid-cols-[380px_1fr]">
      {/* Sticky left pane */}
      <aside className="hidden border-r border-zinc-800 bg-zinc-950 lg:block">
        <div className="sticky top-0 flex h-screen flex-col px-10 py-12">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              N
            </div>
            <span className="text-base font-semibold text-zinc-100">Nexus</span>
          </Link>

          <div className="mt-12">
            <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
              A quick tour
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-zinc-50">
              Scroll through what
              <br />
              you'll actually use.
            </h1>
          </div>

          <div className="mt-10 flex flex-col gap-3">
            {chapters.map((c, i) => (
              <button
                key={c.tag}
                type="button"
                onClick={() =>
                  sectionRefs.current[i]?.scrollIntoView({ behavior: "smooth" })
                }
                className={`flex items-start gap-3 rounded-lg border px-3 py-2 text-left text-xs transition-all ${
                  active === i
                    ? "border-indigo-500/50 bg-indigo-500/10 text-zinc-100"
                    : "border-transparent text-zinc-500 hover:text-zinc-300"
                }`}
              >
                <span
                  className={`mt-0.5 font-mono ${
                    active === i ? "text-indigo-400" : "text-zinc-600"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">
                  {c.tag.replace(/^\d+\s?—\s?/, "")}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <div className="h-1 w-full rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <button
              type="button"
              onClick={scrollToForm}
              className="rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Skip tour, sign in →
            </button>
          </div>
        </div>
      </aside>

      {/* Scrolling right pane */}
      <main className="relative">
        {/* Mobile header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-6 py-4 lg:hidden">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              N
            </div>
            <span className="text-sm font-semibold text-zinc-100">Nexus</span>
          </Link>
          <button
            type="button"
            onClick={scrollToForm}
            className="text-xs text-zinc-400 hover:text-zinc-100"
          >
            Skip →
          </button>
        </div>

        {chapters.map((c, i) => (
          <section
            key={c.tag}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            data-index={i}
            className="flex min-h-screen items-center border-b border-zinc-900 px-6 py-20 lg:px-20"
          >
            <div className="max-w-2xl">
              <p className="mb-6 font-mono text-xs uppercase tracking-widest text-indigo-400">
                {c.tag}
              </p>
              <h2 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-zinc-50">
                {c.title}
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-zinc-400">
                {c.lede}
              </p>
              <ul className="flex flex-col gap-3">
                {c.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-sm text-zinc-300"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        {/* Final sign-in chapter */}
        <section
          ref={formRef}
          className="flex min-h-screen items-center justify-center px-6 py-20"
        >
          <div className="w-full max-w-md">
            <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-indigo-400">
              05 — Your turn
            </p>
            <h2 className="mb-8 text-center text-4xl font-bold tracking-tight text-zinc-50">
              Sign in and have a look.
            </h2>
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 px-8 py-8 shadow-xl backdrop-blur">
              <LoginForm tone="dark" />
            </div>
          </div>
        </section>
      </main>

      <VariantPicker current="b" tone="dark" />
    </div>
  );
}
