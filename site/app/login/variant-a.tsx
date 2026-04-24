"use client";

import { useState } from "react";
import Link from "next/link";
import { LoginForm } from "./login-form";
import { VariantPicker } from "./variant-picker";

type Step = {
  icon: string;
  title: string;
  body: string;
};

const steps: Step[] = [
  {
    icon: "✨",
    title: "Welcome to Nexus",
    body: "A lightweight project management tool for small teams. Let's take a quick 60-second tour.",
  },
  {
    icon: "◈",
    title: "Projects, organized",
    body: "Group work into projects with status, priority, and live progress. One place for everything your team is shipping.",
  },
  {
    icon: "⬡",
    title: "Tasks & ownership",
    body: "Break projects into tasks, assign them, and track status from todo to done. Everyone knows what they own.",
  },
  {
    icon: "◎",
    title: "Full audit trail",
    body: "Every change lands in the activity feed — who did what, when. No more 'who moved this?' mysteries.",
  },
];

export function VariantA() {
  const [index, setIndex] = useState(0);
  const [signingIn, setSigningIn] = useState(false);

  const onLastTourStep = index === steps.length - 1;
  const step = steps[index];

  if (signingIn) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                N
              </div>
              <span className="text-base font-semibold text-zinc-900">
                Nexus
              </span>
            </Link>
            <p className="mt-3 text-sm text-zinc-500">
              Ready when you are — sign in to continue.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white px-8 py-8 shadow-sm">
            <LoginForm />
          </div>

          <button
            type="button"
            onClick={() => setSigningIn(false)}
            className="mt-4 w-full text-center text-xs text-zinc-500 hover:text-zinc-900"
          >
            ← Back to tour
          </button>
        </div>
        <VariantPicker current="a" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-indigo-50/40 px-4">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              N
            </div>
            <span className="text-sm font-semibold text-zinc-900">Nexus</span>
          </Link>
          <button
            type="button"
            onClick={() => setSigningIn(true)}
            className="text-xs text-zinc-500 hover:text-zinc-900"
          >
            Skip tour →
          </button>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white px-8 py-10 shadow-sm">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl text-indigo-600">
            {step.icon}
          </div>
          <h1 className="mb-3 text-2xl font-bold tracking-tight text-zinc-900">
            {step.title}
          </h1>
          <p className="text-sm leading-relaxed text-zinc-500">{step.body}</p>

          <div className="mt-8 flex items-center gap-1.5">
            {steps.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Go to step ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-indigo-600"
                    : i < index
                    ? "w-1.5 bg-indigo-300"
                    : "w-1.5 bg-zinc-200"
                }`}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
              disabled={index === 0}
              className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 disabled:opacity-40 disabled:hover:text-zinc-500"
            >
              ← Back
            </button>
            {onLastTourStep ? (
              <button
                type="button"
                onClick={() => setSigningIn(true)}
                className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Sign in to continue →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(steps.length - 1, i + 1))}
                className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Next →
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-zinc-400">
          Step {index + 1} of {steps.length}
        </p>
      </div>
      <VariantPicker current="a" />
    </div>
  );
}
