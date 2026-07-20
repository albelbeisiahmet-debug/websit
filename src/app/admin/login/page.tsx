"use client";

import { useState, FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid credentials. Please try again.");
      } else {
        router.push("/admin/dashboard");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0A0A0A] px-4">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gold/3 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-sm">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 border border-gold/20 mb-4">
            <div className="h-4 w-4 rounded-full bg-gold shadow-[0_0_16px_rgba(212,175,55,0.5)]" />
          </div>
          <h1 className="text-xl font-bold font-display tracking-tight">
            Target Agency
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Sign in to your admin panel
          </p>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-white/8 bg-[#111111] p-7">
          {error && (
            <div className="mb-5 flex items-center gap-2.5 rounded-lg bg-red-500/10 border border-red-500/20 px-3.5 py-2.5 text-sm text-red-400">
              <AlertCircle size={14} className="shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                placeholder="admin@targetagency.com.tr"
                className={cn(
                  "w-full rounded-lg border border-white/8 bg-white/4 px-3.5 py-2.5",
                  "text-sm text-foreground placeholder:text-muted-foreground/50",
                  "outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20",
                  "transition-colors"
                )}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className={cn(
                    "w-full rounded-lg border border-white/8 bg-white/4 px-3.5 py-2.5 pr-10",
                    "text-sm text-foreground placeholder:text-muted-foreground/50",
                    "outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20",
                    "transition-colors"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full rounded-lg bg-gold py-2.5 text-sm font-semibold text-black",
                "hover:bg-gold-light hover:shadow-[0_0_24px_rgba(212,175,55,0.35)]",
                "disabled:opacity-60 disabled:cursor-not-allowed",
                "transition-all duration-200 mt-2"
              )}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Target Agency Admin Panel · Restricted Access
        </p>
      </div>
    </div>
  );
}
