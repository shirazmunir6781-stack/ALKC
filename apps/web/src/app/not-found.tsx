import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="font-serif text-4xl font-semibold tracking-tight text-[var(--color-primary)]">Page not found</div>
      <div className="mt-3 max-w-xl text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_82%,transparent)] sm:text-base">
        The page you’re looking for doesn’t exist. Use the navigation or return to the home page.
      </div>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-bg)]"
      >
        Back to Home
      </Link>
    </div>
  );
}

