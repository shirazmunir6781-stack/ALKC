"use client";

import { useState } from "react";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | { status: "error"; message: string };

export function SendQuoteForm() {
  const [state, setState] = useState<SubmitState>({ status: "idle" });

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === "submitting") return;

    setState({ status: "submitting" });

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      const files = formData.getAll("quotePdfs").filter((value) => value instanceof File) as File[];
      const realFiles = files.filter((file) => file.size > 0);

      if (realFiles.length === 0) {
        setState({ status: "error", message: "Attach at least one quote PDF." });
        return;
      }

      const res = await fetch("/api/cms/send-quote", { method: "POST", body: formData });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;

      if (!res.ok) {
        setState({ status: "error", message: body?.error ?? "Failed to send quote." });
        return;
      }

      form.reset();
      setState({ status: "success" });
    } catch {
      setState({ status: "error", message: "Failed to send quote." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Client name
          </div>
          <input
            name="clientName"
            required
            minLength={2}
            className="h-12 w-full rounded-[14px] border border-[rgba(191,160,106,0.28)] bg-white/70 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="Client full name"
          />
        </label>
        <label className="space-y-2">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Client email
          </div>
          <input
            name="clientEmail"
            type="email"
            required
            className="h-12 w-full rounded-[14px] border border-[rgba(191,160,106,0.28)] bg-white/70 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
            placeholder="client@email.com"
          />
        </label>
      </div>

      <label className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Project summary (optional)
        </div>
        <input
          name="projectSummary"
          className="h-12 w-full rounded-[14px] border border-[rgba(191,160,106,0.28)] bg-white/70 px-4 text-sm outline-none focus:border-[var(--color-accent)]"
          placeholder="Kitchen cabinets + TV wall, Khalifa City"
        />
      </label>

      <label className="space-y-2">
        <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
          Personal note (optional)
        </div>
        <textarea
          name="note"
          rows={4}
          className="w-full rounded-[14px] border border-[rgba(191,160,106,0.28)] bg-white/70 px-4 py-3 text-sm leading-6 outline-none focus:border-[var(--color-accent)]"
          placeholder="Happy to adjust materials or timeline if needed. Looking forward to your confirmation."
        />
      </label>

      <label className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            Quote PDF
          </div>
          <div className="text-xs text-[rgba(26,26,26,0.62)]">Required · PDF · max 5 · 12MB each</div>
        </div>
        <input
          name="quotePdfs"
          type="file"
          multiple
          required
          accept="application/pdf,.pdf"
          className="block w-full rounded-[14px] border border-[rgba(191,160,106,0.28)] bg-white/70 px-4 py-3 text-sm"
        />
      </label>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] disabled:opacity-60"
        >
          {state.status === "submitting" ? "Sending quote..." : "Send quote email"}
        </button>

        {state.status === "success" ? (
          <div className="text-sm font-semibold text-[var(--color-primary)]">Quote email sent.</div>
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
