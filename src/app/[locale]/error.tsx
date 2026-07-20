"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";

export default function LocaleError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[LocaleError]", error);
  }, [error]);

  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10 border border-red-500/20">
          <AlertTriangle size={28} className="text-red-400" />
        </div>

        <h1 className="font-display font-bold text-2xl mb-3 tracking-tight">
          Something went wrong
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8">
          An error occurred while loading this page. Please try again or return home.
          {error.digest && (
            <span className="block mt-2 font-mono text-xs text-muted-foreground/50">
              ref: {error.digest}
            </span>
          )}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-all duration-200"
          >
            <RefreshCw size={14} /> Try again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/10 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-white/20 transition-all duration-200"
          >
            <Home size={14} /> Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
