import { Suspense } from "react";

import CmsLoginPage from "./CmsLoginForm";

export const metadata = {
  title: "CMS Sign In — ALKC",
  robots: { index: false, follow: false },
};

export default function CmsLoginRoute() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--color-bg)] text-sm text-[rgba(26,26,26,0.7)]">
          Loading…
        </div>
      }
    >
      <CmsLoginPage />
    </Suspense>
  );
}
