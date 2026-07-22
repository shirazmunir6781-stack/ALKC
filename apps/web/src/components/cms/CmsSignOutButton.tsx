"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function CmsSignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  async function signOut() {
    setPending(true);
    try {
      await fetch("/api/cms/logout", { method: "POST" });
      router.replace("/cms/login");
      router.refresh();
    } finally {
      setPending(false);
    }
  }

  return (
    <button
      type="button"
      onClick={signOut}
      disabled={pending}
      className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)] disabled:opacity-60"
    >
      {pending ? "Signing out…" : "Sign out"}
    </button>
  );
}
