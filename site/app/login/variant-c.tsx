"use client";

import { useState } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";
import { VariantPicker } from "./variant-picker";

type Hotspot = {
  id: string;
  title: string;
  body: string;
  top: string;
  left: string;
  anchor: "left" | "right";
};

const hotspots: Hotspot[] = [
  {
    id: "stats",
    title: "Live workspace stats",
    body: "Active projects, open tasks, completion rate — updated the moment anything changes.",
    top: "24%",
    left: "30%",
    anchor: "right",
  },
  {
    id: "projects",
    title: "Projects, at a glance",
    body: "Each card shows status, owner, and progress. Click to drill into tasks and the project's activity log.",
    top: "56%",
    left: "28%",
    anchor: "right",
  },
  {
    id: "activity",
    title: "What happened, and when",
    body: "Every create, update, complete, and comment streams into the activity feed with a timestamp.",
    top: "40%",
    left: "78%",
    anchor: "left",
  },
  {
    id: "nav",
    title: "Everything, one click away",
    body: "Dashboard, projects, todos, activity, members. The sidebar is the whole app — no deep menus.",
    top: "50%",
    left: "8%",
    anchor: "right",
  },
];

export function VariantC() {
  const [opened, setOpened] = useState<Record<string, boolean>>({});
  const [active, setActive] = useState<string | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  const openedCount = Object.values(opened).filter(Boolean).length;
  const allOpened = openedCount === hotspots.length;

  const markOpen = (id: string) => {
    setOpened((o) => ({ ...o, [id]: true }));
    setActive(id);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-100">
      {/* Fake dashboard background */}
      <MockDashboard />

      {/* Dim overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: "rgba(9, 9, 11, 0.75)", zIndex: 10 }}
      />

      {/* Top bar */}
      <div className="absolute left-0 right-0 top-0 z-30 flex items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 backdrop-blur"
        >
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-[10px] font-bold text-white">
            N
          </div>
          <span className="text-xs font-semibold text-zinc-900">Nexus</span>
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-medium text-zinc-700 backdrop-blur">
            {openedCount} of {hotspots.length} explored
          </div>
          <button
            type="button"
            onClick={() => setShowLogin(true)}
            className="rounded-full bg-indigo-600 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            {allOpened ? "Sign in to continue →" : "Skip tour →"}
          </button>
        </div>
      </div>

      {/* Intro card (before any hotspot clicked) */}
      {openedCount === 0 && !showLogin && (
        <div className="absolute left-1/2 top-1/2 z-20 w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white/95 p-6 shadow-2xl backdrop-blur">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-xl">
            👋
          </div>
          <h2 className="mb-2 text-xl font-bold text-zinc-900">
            Take a look around
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-600">
            Here's the Nexus dashboard. Click each glowing dot to learn what
            the main areas do — then sign in to try it for real.
          </p>
          <div className="flex items-center justify-between">
            <span className="text-xs text-zinc-500">
              {hotspots.length} things to discover
            </span>
            <button
              type="button"
              onClick={() => markOpen(hotspots[0].id)}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Start →
            </button>
          </div>
        </div>
      )}

      {/* Hotspots */}
      {!showLogin &&
        hotspots.map((h) => {
          const isOpen = active === h.id;
          const isDone = opened[h.id];
          return (
            <div
              key={h.id}
              className="absolute z-20"
              style={{ top: h.top, left: h.left }}
            >
              <button
                type="button"
                onClick={() => (isOpen ? setActive(null) : markOpen(h.id))}
                aria-label={h.title}
                className="relative flex h-8 w-8 items-center justify-center -translate-x-1/2 -translate-y-1/2"
              >
                {!isDone && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-4 w-4 items-center justify-center rounded-full border-2 border-white shadow-lg ${
                    isDone ? "bg-emerald-500" : "bg-indigo-500"
                  }`}
                >
                  {isDone && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="9"
                      height="9"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-white"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </span>
              </button>

              {isOpen && (
                <div
                  className={`absolute top-1/2 w-[260px] -translate-y-1/2 rounded-xl bg-white p-4 shadow-2xl ring-1 ring-zinc-200 ${
                    h.anchor === "left"
                      ? "left-6"
                      : "right-6"
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-zinc-900">
                      {h.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setActive(null)}
                      aria-label="Close"
                      className="text-zinc-400 hover:text-zinc-700"
                    >
                      ×
                    </button>
                  </div>
                  <p className="mb-3 text-xs leading-relaxed text-zinc-600">
                    {h.body}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const next = hotspots.find((x) => !opened[x.id] && x.id !== h.id);
                      if (next) markOpen(next.id);
                      else setActive(null);
                    }}
                    className="w-full rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                  >
                    {allOpened ? "Got it" : "Got it — next →"}
                  </button>
                </div>
              )}
            </div>
          );
        })}

      {/* Completion prompt */}
      {allOpened && !showLogin && !active && (
        <div className="absolute left-1/2 top-1/2 z-20 w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 shadow-2xl">
          <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl">
            🎉
          </div>
          <h2 className="mb-2 text-xl font-bold text-zinc-900">
            That's the tour.
          </h2>
          <p className="mb-4 text-sm leading-relaxed text-zinc-600">
            Now the real thing — sign in with a demo account and have a
            poke around.
          </p>
          <button
            type="button"
            onClick={() => setShowLogin(true)}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Sign in →
          </button>
        </div>
      )}

      {/* Login modal */}
      {showLogin && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center bg-zinc-950/70 px-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowLogin(false);
          }}
        >
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-2xl">
            <div className="mb-6 text-center">
              <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                N
              </div>
              <h2 className="text-lg font-semibold text-zinc-900">
                Welcome to Nexus
              </h2>
              <p className="mt-1 text-xs text-zinc-500">
                Sign in to get started.
              </p>
            </div>
            <LoginForm />
            <button
              type="button"
              onClick={() => setShowLogin(false)}
              className="mt-4 block w-full text-center text-xs text-zinc-500 hover:text-zinc-900"
            >
              ← Back to tour
            </button>
          </div>
        </div>
      )}

      <VariantPicker current="c" />
    </div>
  );
}

function MockDashboard() {
  return (
    <div className="absolute inset-0 flex">
      {/* Sidebar */}
      <div className="hidden w-56 border-r border-zinc-200 bg-white p-4 lg:block">
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
            N
          </div>
          <span className="text-sm font-semibold text-zinc-900">Nexus</span>
        </div>
        <div className="flex flex-col gap-1">
          {[
            { label: "Dashboard", active: true },
            { label: "Projects" },
            { label: "Tasks" },
            { label: "Activity" },
            { label: "Members" },
          ].map((item) => (
            <div
              key={item.label}
              className={`rounded-lg px-3 py-2 text-xs font-medium ${
                item.active
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-zinc-600"
              }`}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 overflow-hidden p-8">
        <div className="mb-2 text-xs text-zinc-400">Dashboard</div>
        <h1 className="mb-8 text-2xl font-bold text-zinc-900">
          Good afternoon, Alex
        </h1>

        <div className="mb-8 grid grid-cols-4 gap-4">
          {[
            { label: "Active projects", value: "4" },
            { label: "Open tasks", value: "12" },
            { label: "Team members", value: "4" },
            { label: "Completion", value: "71%" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-zinc-200 bg-white p-4"
            >
              <div className="text-[11px] font-medium text-zinc-500">
                {s.label}
              </div>
              <div className="mt-2 text-2xl font-bold text-zinc-900">
                {s.value}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 flex flex-col gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Projects
            </h2>
            {[
              { name: "Website Redesign", prog: 75 },
              { name: "Mobile App v2", prog: 42 },
              { name: "API Platform", prog: 91 },
            ].map((p) => (
              <div
                key={p.name}
                className="rounded-xl border border-zinc-200 bg-white p-4"
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-sm font-semibold text-zinc-900">
                    {p.name}
                  </div>
                  <div className="text-xs text-zinc-500">{p.prog}%</div>
                </div>
                <div className="h-1.5 rounded-full bg-zinc-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: `${p.prog}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Activity
            </h2>
            {[
              "Jane completed a task",
              "John created a project",
              "Sarah commented on API Platform",
              "Alex updated Analytics",
            ].map((a, i) => (
              <div
                key={i}
                className="rounded-lg border border-zinc-200 bg-white p-3 text-xs text-zinc-600"
              >
                {a}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
