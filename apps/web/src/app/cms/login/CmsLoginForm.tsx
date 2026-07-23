"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";

function EyeIcon(props: { open: boolean }) {
  if (props.open) {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M3 12s3.5-6.5 9-6.5S21 12 21 12s-3.5 6.5-9 6.5S3 12 3 12Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M3 12s3.5-6.5 9-6.5S21 12 21 12s-3.5 6.5-9 6.5S3 12 3 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <circle cx="12" cy="12" r="2.6" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 20 20 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export default function CmsLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  const nextPath = useMemo(() => {
    const next = searchParams.get("next");
    if (!next || !next.startsWith("/") || next.startsWith("//")) return "/cms";
    return next;
  }, [searchParams]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);

    try {
      const response = await fetch("/api/cms/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error || "Incorrect password.");
        setPending(false);
        return;
      }

      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Login failed. Please try again.");
      setPending(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-5 py-12 text-[var(--color-text)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(191,160,106,0.18), transparent 60%), radial-gradient(ellipse 40% 40% at 100% 100%, rgba(27,58,45,0.08), transparent 50%)",
        }}
      />

      <div className="relative w-full max-w-md border border-[rgba(191,160,106,0.28)] bg-[color-mix(in_srgb,var(--color-bg)_88%,white)] p-8 shadow-[0_24px_60px_rgba(27,58,45,0.08)] sm:p-10">
        <div className="flex items-center gap-3 text-[var(--color-primary)]">
          <AlkcLogoMark className="h-10 w-10" />
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Private access
            </div>
            <div className="font-serif text-xl font-semibold tracking-tight">ALKC CMS</div>
          </div>
        </div>

        <p className="pt-5 text-sm leading-7 text-[rgba(26,26,26,0.72)]">
          Sign in with the CMS password to manage website content. This area is not public.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-primary)]">
              Password
            </span>
            <div className="relative mt-2">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.35)] bg-white px-4 py-3 pr-12 text-sm outline-none ring-[var(--color-accent)] focus:ring-2"
              />
              <button
                type="button"
                onClick={() => setShowPassword((current) => !current)}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-[var(--color-primary)] transition-opacity hover:opacity-80"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <EyeIcon open={showPassword} />
              </button>
            </div>
          </label>

          {error ? <p className="text-sm text-[rgb(140,40,30)]">{error}</p> : null}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
