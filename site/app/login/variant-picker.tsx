"use client";

import Link from "next/link";

type Tone = "light" | "dark";

export function VariantPicker({
  current,
  tone = "light",
}: {
  current: "a" | "b" | "c";
  tone?: Tone;
}) {
  const variants: { key: "a" | "b" | "c"; label: string; href: string }[] = [
    { key: "a", label: "A · Stepper", href: "/login" },
    { key: "b", label: "B · Narrative", href: "/login?variant=b" },
    { key: "c", label: "C · Hotspots", href: "/login?variant=c" },
  ];

  const wrap =
    tone === "dark"
      ? "border-zinc-800 bg-zinc-900/80 text-zinc-300"
      : "border-zinc-200 bg-white/90 text-zinc-600";
  const activeCls =
    tone === "dark"
      ? "bg-zinc-700 text-white"
      : "bg-zinc-900 text-white";
  const inactiveCls =
    tone === "dark"
      ? "hover:text-zinc-100"
      : "hover:text-zinc-900";

  return (
    <div
      className={`fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border p-1 text-[11px] font-medium shadow-sm backdrop-blur ${wrap}`}
    >
      <span
        className={`px-2 py-1 ${
          tone === "dark" ? "text-zinc-500" : "text-zinc-400"
        }`}
      >
        Flow
      </span>
      {variants.map((v) => (
        <Link
          key={v.key}
          href={v.href}
          className={`rounded-full px-3 py-1 transition-colors ${
            current === v.key ? activeCls : inactiveCls
          }`}
        >
          {v.label}
        </Link>
      ))}
    </div>
  );
}
