"use client";

import { useEffect, useState } from "react";

type HelloResponse = {
  hello: string;
};

export default function Home() {
  const [hello, setHello] = useState<string>("");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const res = await fetch("/api/hello");
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        const data = (await res.json()) as HelloResponse;
        if (!cancelled) setHello(data.hello);
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Unknown error");
        }
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl px-6 py-16 sm:px-16">
        <div className="rounded-2xl border border-black/[.08] bg-white p-8 shadow-sm dark:border-white/[.145] dark:bg-black">
          {error ? (
            <div className="text-sm text-red-600 dark:text-red-400">{error}</div>
          ) : hello ? (
            <div className="text-3xl font-semibold tracking-tight">{hello}</div>
          ) : (
            <div className="text-sm text-zinc-600 dark:text-zinc-400">Loading…</div>
          )}
        </div>
      </main>
    </div>
  );
}
