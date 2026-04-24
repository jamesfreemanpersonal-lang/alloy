"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";

const demoAccounts = [
  { u: "admin", p: "password", role: "Administrator" },
  { u: "jane", p: "jane123", role: "Designer" },
  { u: "john", p: "john123", role: "Developer" },
];

type Tone = "light" | "dark";

export function LoginForm({
  tone = "light",
  heading,
  subheading,
}: {
  tone?: Tone;
  heading?: string;
  subheading?: string;
}) {
  const { login } = useAuth();
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  const inputCls =
    tone === "dark"
      ? "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
      : "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100";

  const labelCls =
    tone === "dark"
      ? "mb-1.5 block text-xs font-medium text-zinc-300"
      : "mb-1.5 block text-xs font-medium text-zinc-700";

  const demoBoxCls =
    tone === "dark"
      ? "mt-4 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4"
      : "mt-4 rounded-xl border border-zinc-200 bg-white p-4";

  const demoLabelCls =
    tone === "dark"
      ? "mb-2 text-xs font-medium text-zinc-400"
      : "mb-2 text-xs font-medium text-zinc-500";

  const demoRowCls =
    tone === "dark"
      ? "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-zinc-800"
      : "flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-zinc-50";

  const demoMonoCls =
    tone === "dark"
      ? "font-mono font-medium text-zinc-200"
      : "font-mono font-medium text-zinc-700";

  const demoRoleCls = tone === "dark" ? "text-zinc-500" : "text-zinc-400";

  return (
    <div className="w-full max-w-sm">
      {(heading || subheading) && (
        <div className="mb-6 text-center">
          {heading && (
            <h2
              className={`text-xl font-semibold ${
                tone === "dark" ? "text-zinc-50" : "text-zinc-900"
              }`}
            >
              {heading}
            </h2>
          )}
          {subheading && (
            <p
              className={`mt-1 text-sm ${
                tone === "dark" ? "text-zinc-400" : "text-zinc-500"
              }`}
            >
              {subheading}
            </p>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className={labelCls}>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="admin"
            required
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            className={inputCls}
          />
        </div>
        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className={demoBoxCls}>
        <p className={demoLabelCls}>Demo accounts</p>
        <div className="flex flex-col gap-1">
          {demoAccounts.map(({ u, p, role }) => (
            <button
              key={u}
              type="button"
              onClick={() => {
                setUsername(u);
                setPassword(p);
              }}
              className={demoRowCls}
            >
              <span className={demoMonoCls}>
                {u} / {p}
              </span>
              <span className={demoRoleCls}>{role}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
