"use client";

import { useEffect, useState } from "react";
import { adminFetch } from "@/lib/adminApi";

type Stat = { key: string; label: string; value: number | string; suffix: string | null };

export default function SiteNumbersPage() {
  const [stats, setStats] = useState<Stat[]>([]);
  const [message, setMessage] = useState("Loading…");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminFetch<Stat[]>("stats").then(({ ok, data }) => {
      if (ok) setStats(data);
      setMessage(ok ? "" : "Couldn't load the numbers. Check that the server is running.");
    });
  }, []);

  const change = (key: string, patch: Partial<Stat>) =>
    setStats((all) => all.map((s) => (s.key === key ? { ...s, ...patch } : s)));

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { ok } = await adminFetch("stats", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stats }),
    });
    setMessage(ok ? "Numbers saved." : "Couldn't save. Use whole numbers only.");
    setSaving(false);
  }

  const input = "rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink";

  return (
    <form onSubmit={save} className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold text-ink">Site numbers</h1>
      <p className="mt-1 text-sm text-muted">Each number updates everywhere it appears on the website.</p>
      <div className="mt-6 divide-y divide-line rounded-xl border border-line bg-white">
        {stats.map((s) => (
          <div key={s.key} className="flex items-center gap-3 p-4">
            <span className="flex-1 text-sm font-semibold text-ink">{s.label}</span>
            <input type="number" min={0} required aria-label={s.label} value={s.value}
              onChange={(e) => change(s.key, { value: e.target.value })} className={`${input} w-32`} />
            <input aria-label={`${s.label} suffix`} maxLength={5} value={s.suffix ?? ""}
              onChange={(e) => change(s.key, { suffix: e.target.value })} className={`${input} w-16`} />
          </div>
        ))}
      </div>
      <p role="status" className="mt-3 text-sm text-muted">{message}</p>
      <button disabled={saving || !stats.length} className="mt-3 rounded-xl bg-brand px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
        {saving ? "Saving…" : "Save numbers"}
      </button>
    </form>
  );
}
