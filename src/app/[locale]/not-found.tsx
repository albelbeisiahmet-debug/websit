import Link from "next/link";

export default function LocaleNotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="relative mb-8">
          <div className="text-[8rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-gold/30 to-gold/5 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-gold/15 bg-gold/5 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-gold/60" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="h-px w-8 bg-gold/40" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/70">
            Page Not Found
          </span>
          <span className="h-px w-8 bg-gold/40" />
        </div>

        <h1 className="font-display font-bold text-2xl sm:text-3xl mb-3 tracking-tight">
          This page doesn&apos;t exist
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-sm mx-auto">
          The page you&apos;re looking for may have moved, been deleted, or never existed.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-gold text-black font-semibold text-sm hover:shadow-[0_0_28px_rgba(212,175,55,0.4)] hover:scale-[1.02] transition-all duration-300"
          >
            Back to Home
          </Link>
          <Link
            href="/en/contact"
            className="px-6 py-3 rounded-xl border border-white/10 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-white/20 transition-all duration-200"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
