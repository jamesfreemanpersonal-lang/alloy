"use client";

import { useState } from "react";

export type Tweaks = {
  accent: string;
  heroSize: number; // rem
  cardRadius: number; // px
  sectionPadY: number; // px
};

export const defaultTweaks: Tweaks = {
  accent: "#4f46e5", // indigo-600
  heroSize: 3, // text-5xl
  cardRadius: 16, // rounded-2xl
  sectionPadY: 112, // py-28
};

const PRESETS: { label: string; value: string }[] = [
  { label: "Indigo", value: "#4f46e5" },
  { label: "Violet", value: "#7c3aed" },
  { label: "Rose", value: "#e11d48" },
  { label: "Emerald", value: "#059669" },
  { label: "Amber", value: "#d97706" },
  { label: "Sky", value: "#0284c7" },
];

type Props = {
  tweaks: Tweaks;
  setTweaks: (updater: (prev: Tweaks) => Tweaks) => void;
  isDark: boolean;
};

export function DesignTweaker({ tweaks, setTweaks, isDark }: Props) {
  const [open, setOpen] = useState(false);

  const panelBase = isDark
    ? "border-zinc-800 bg-zinc-900/95 text-zinc-200"
    : "border-zinc-200 bg-white/95 text-zinc-700";
  const labelColor = isDark ? "text-zinc-400" : "text-zinc-500";
  const valueColor = isDark ? "text-zinc-200" : "text-zinc-900";
  const divider = isDark ? "border-zinc-800" : "border-zinc-100";
  const inputBg = isDark
    ? "border-zinc-700 bg-zinc-800"
    : "border-zinc-200 bg-zinc-50";

  const update = <K extends keyof Tweaks>(key: K, value: Tweaks[K]) => {
    setTweaks((prev) => ({ ...prev, [key]: value }));
  };

  const reset = () => setTweaks(() => defaultTweaks);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open design tweaks"
        className={`fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full border shadow-lg backdrop-blur transition-all hover:scale-105 ${panelBase}`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="21" x2="4" y2="14" />
          <line x1="4" y1="10" x2="4" y2="3" />
          <line x1="12" y1="21" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12" y2="3" />
          <line x1="20" y1="21" x2="20" y2="16" />
          <line x1="20" y1="12" x2="20" y2="3" />
          <line x1="1" y1="14" x2="7" y2="14" />
          <line x1="9" y1="8" x2="15" y2="8" />
          <line x1="17" y1="16" x2="23" y2="16" />
        </svg>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 w-[280px] rounded-2xl border shadow-xl backdrop-blur ${panelBase}`}
      role="dialog"
      aria-label="Design tweaks"
    >
      <div className={`flex items-center justify-between border-b px-4 py-3 ${divider}`}>
        <div>
          <div className={`text-sm font-semibold ${valueColor}`}>Design tweaks</div>
          <div className={`text-[11px] ${labelColor}`}>Home page · saved in browser</div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={reset}
            className={`rounded-md px-2 py-1 text-[11px] font-medium ${labelColor} hover:${valueColor} transition-colors`}
            title="Reset to defaults"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close design tweaks"
            className={`flex h-6 w-6 items-center justify-center rounded-md ${labelColor} hover:${valueColor} transition-colors`}
          >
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4 px-4 py-4">
        {/* Accent color */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label className={`text-xs font-medium ${labelColor}`}>Accent</label>
            <span className={`font-mono text-[10px] uppercase ${valueColor}`}>
              {tweaks.accent}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            {PRESETS.map((p) => {
              const selected =
                tweaks.accent.toLowerCase() === p.value.toLowerCase();
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => update("accent", p.value)}
                  aria-label={p.label}
                  title={p.label}
                  className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
                    selected
                      ? isDark
                        ? "border-white"
                        : "border-zinc-900"
                      : "border-transparent"
                  }`}
                  style={{ backgroundColor: p.value }}
                />
              );
            })}
            <label
              className={`ml-auto flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border ${inputBg}`}
              title="Custom color"
            >
              <input
                type="color"
                value={tweaks.accent}
                onChange={(e) => update("accent", e.target.value)}
                className="h-6 w-6 cursor-pointer opacity-0"
              />
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`pointer-events-none absolute ${labelColor}`}
              >
                <path d="M12 19l7-7 3 3-7 7-3-3z" />
                <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                <circle cx="6" cy="6" r="1" />
              </svg>
            </label>
          </div>
        </div>

        {/* Hero size */}
        <SliderRow
          label="Hero size"
          value={`${tweaks.heroSize.toFixed(1)}rem`}
          min={2}
          max={6}
          step={0.1}
          current={tweaks.heroSize}
          onChange={(v) => update("heroSize", v)}
          labelColor={labelColor}
          valueColor={valueColor}
          accent={tweaks.accent}
        />

        {/* Card radius */}
        <SliderRow
          label="Card radius"
          value={`${tweaks.cardRadius}px`}
          min={0}
          max={32}
          step={1}
          current={tweaks.cardRadius}
          onChange={(v) => update("cardRadius", v)}
          labelColor={labelColor}
          valueColor={valueColor}
          accent={tweaks.accent}
        />

        {/* Section padding */}
        <SliderRow
          label="Section padding"
          value={`${tweaks.sectionPadY}px`}
          min={40}
          max={180}
          step={4}
          current={tweaks.sectionPadY}
          onChange={(v) => update("sectionPadY", v)}
          labelColor={labelColor}
          valueColor={valueColor}
          accent={tweaks.accent}
        />
      </div>
    </div>
  );
}

function SliderRow({
  label,
  value,
  min,
  max,
  step,
  current,
  onChange,
  labelColor,
  valueColor,
  accent,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  current: number;
  onChange: (v: number) => void;
  labelColor: string;
  valueColor: string;
  accent: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <label className={`text-xs font-medium ${labelColor}`}>{label}</label>
        <span className={`font-mono text-[10px] ${valueColor}`}>{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(e) => onChange(Number(e.target.value))}
        className="design-tweaker-slider h-1.5 w-full cursor-pointer appearance-none rounded-full"
        style={
          {
            accentColor: accent,
            background: `linear-gradient(to right, ${accent} 0%, ${accent} ${
              ((current - min) / (max - min)) * 100
            }%, currentColor ${
              ((current - min) / (max - min)) * 100
            }%, currentColor 100%)`,
            color: "rgb(161 161 170 / 0.3)",
          } as React.CSSProperties
        }
      />
    </div>
  );
}
