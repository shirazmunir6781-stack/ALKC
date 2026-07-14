"use client";

import { useMemo, useState } from "react";

type ServiceOption = { slug: string; title: string };

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export function QuoteRequestForm({ services }: { services: ServiceOption[] }) {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  const defaultService = useMemo(() => services[0]?.title ?? "Service", [services]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state.status === "submitting") return;

    setState({ status: "submitting" });

    try {
      const form = e.currentTarget;
      const fd = new FormData(form);

      const photos = fd.getAll("photos").filter((v) => v instanceof File) as File[];
      if (photos.length > 5) {
        setState({ status: "error", message: "Max 5 images allowed." });
        return;
      }

      for (const file of photos) {
        const okType = ["image/jpeg", "image/png", "image/webp"].includes(file.type);
        if (!okType) {
          setState({ status: "error", message: "Only jpg, png, webp images are allowed." });
          return;
        }
      }

      const res = await fetch("/api/quote", { method: "POST", body: fd });
      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        setState({ status: "error", message: body?.error ?? "Submission failed." });
        return;
      }

      form.reset();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", message: "Submission failed." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">Name</div>
          <input
            name="name"
            required
            minLength={2}
            className="h-12 w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]"
            placeholder="Your name"
          />
        </label>

        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">Phone</div>
          <input
            name="phone"
            required
            minLength={6}
            className="h-12 w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]"
            placeholder="+971..."
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Service
          </div>
          <select
            name="service"
            defaultValue={defaultService}
            className="h-12 w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]"
          >
            {services.map((s) => (
              <option key={s.slug} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Area / Location
          </div>
          <input
            name="area"
            required
            minLength={2}
            className="h-12 w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]"
            placeholder="Musaffah, Khalifa City..."
          />
        </label>
      </div>

      <label className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">Message</div>
        <textarea
          name="message"
          required
          minLength={10}
          rows={5}
          className="w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 py-3 text-sm leading-6 text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-accent)]"
          placeholder="Tell us what you need, sizes, finish preference, and timeline."
        />
      </label>

      <label className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Photos (optional)
          </div>
          <div className="text-xs text-[rgba(26,26,26,0.62)]">Max 5 (jpg, png, webp)</div>
        </div>
        <input
          name="photos"
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="block w-full border border-[rgba(191,160,106,0.26)] bg-[rgba(255,255,255,0.68)] px-4 py-3 text-sm text-[var(--color-text)]"
        />
      </label>

      <div className="mb-[-4px] flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] disabled:opacity-60"
        >
          {state.status === "submitting" ? "Sending..." : "Send Quote Request"}
        </button>

        {state.status === "success" ? (
          <div className="text-sm font-semibold text-[var(--color-primary)]">
            Sent. We’ll contact you shortly.
          </div>
        ) : null}
        {state.status === "error" ? (
          <div className="text-sm font-semibold text-[color-mix(in_srgb,var(--color-primary)_86%,black)]">
            {state.message}
          </div>
        ) : null}
      </div>
    </form>
  );
}
