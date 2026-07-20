import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="relative mb-8">
          <div className="text-[9rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-gold/30 to-gold/5 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full border border-gold/15 bg-gold/5 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-gold/60" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="h-px w-8 bg-gold/40" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/70">Page Not Found</span>
          <span className="h-px w-8 bg-gold/40" />
        </div>

        <h1 className="font-display font-bold text-3xl sm:text-4xl mb-4 tracking-tight">
          This page doesn't exist
        </h1>
        <p className="text-muted-foreground text-sm leading-relaxed mb-10 max-w-sm mx-auto">
          The page you're looking for may have moved, been deleted, or never existed. Let us take you somewhere useful instead.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/en"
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

        <div className="mt-12 pt-8 border-t border-white/6 grid grid-cols-3 gap-4 text-center">
          {[
            { label: "Services", href: "/en/services" },
            { label: "Portfolio", href: "/en/portfolio" },
            { label: "Pricing", href: "/en/pricing" },
          ].map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-xs text-muted-foreground hover:text-gold transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
