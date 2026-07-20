"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[GlobalError]", error);
  }, [error]);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
        <div className="text-center max-w-lg">
          <div className="relative mb-8">
            <div className="text-[7rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-red-500/30 to-red-500/5 select-none">
              500
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="h-px w-8 bg-red-500/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-red-500/70">Server Error</span>
            <span className="h-px w-8 bg-red-500/40" />
          </div>

          <h1 className="font-bold text-2xl sm:text-3xl mb-3 tracking-tight text-white">
            Something went wrong
          </h1>
          <p className="text-zinc-400 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
            An unexpected error occurred. Our team has been notified.
            {error.digest && (
              <span className="block mt-2 font-mono text-xs text-zinc-600">
                Error ID: {error.digest}
              </span>
            )}
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={reset}
              className="px-6 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-semibold text-sm hover:bg-red-500/30 transition-colors"
            >
              Try again
            </button>
            <Link
              href="/en"
              className="px-6 py-3 rounded-xl border border-white/10 text-sm font-medium text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
