import Link from "next/link";

import { CmsLayout } from "@/components/cms/CmsLayout";

export function CmsShell(props: {
  title: string;
  description?: string;
  backHref?: string;
  children: React.ReactNode;
}) {
  return (
    <CmsLayout
      title={props.title}
      subtitle={props.description}
      actions={
        <Link
          href={props.backHref ?? "/cms"}
          className="inline-flex min-h-10 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.4)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
        >
          ← All content
        </Link>
      }
    >
      <div className="rounded-[28px] border border-[rgba(191,160,106,0.22)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_94%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_96%,white))] p-5 shadow-[0_24px_70px_-50px_rgba(27,58,45,0.35)] sm:p-8">
        {props.children}
      </div>
    </CmsLayout>
  );
}
