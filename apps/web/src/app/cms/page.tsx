import Link from "next/link";

import { CmsLayout, CmsStatusBadge } from "@/components/cms/CmsLayout";
import { CMS_LIST_QUERY, writeClient } from "@/lib/sanity/cms";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "ALKC Content Manager",
  robots: { index: false, follow: false },
};

type CmsData = {
  services: Array<{
    _id: string;
    title?: string;
    slug?: string;
    active?: boolean;
    order?: number;
  }>;
  projects: Array<{
    _id: string;
    title?: string;
    featured?: boolean;
    prestigious?: boolean;
    location?: string;
    year?: string;
  }>;
  testimonials: Array<{
    _id: string;
    clientName?: string;
    service?: string;
    active?: boolean;
  }>;
  gallery: Array<{
    _id: string;
    alt?: string;
    category?: string;
    featured?: boolean;
    active?: boolean;
  }>;
};

export default async function CmsPage() {
  if (!process.env.SANITY_API_WRITE_TOKEN) {
    return (
      <CmsLayout title="CMS unavailable">
        <p className="text-sm leading-7 text-[var(--color-text)]">
          Add <code>SANITY_API_WRITE_TOKEN</code> to <code>.env.local</code> and restart the server.
        </p>
      </CmsLayout>
    );
  }

  const data = await writeClient.fetch<CmsData>(CMS_LIST_QUERY);

  const stats = [
    { label: "Services", value: data.services.length, href: "#services" },
    { label: "Projects", value: data.projects.length, href: "#projects" },
    { label: "Testimonials", value: data.testimonials.length, href: "#testimonials" },
    { label: "Gallery", value: data.gallery.length, href: "#gallery" },
  ];

  return (
    <CmsLayout
      title="Website content"
      subtitle="Add, edit, and publish ALKC services, projects, testimonials, and gallery images. Changes appear on the site within about a minute."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map((stat) => (
          <a
            key={stat.label}
            href={stat.href}
            className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_94%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_96%,white))] p-5 transition-transform hover:-translate-y-0.5"
          >
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              {stat.label}
            </div>
            <div className="pt-3 font-serif text-3xl font-semibold tracking-tight text-[var(--color-primary)]">
              {stat.value}
            </div>
          </a>
        ))}
        <Link
          href="/cms/send-quote"
          className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[linear-gradient(180deg,rgba(27,58,45,0.92),rgba(27,58,45,1))] p-5 text-[var(--color-bg)] transition-transform hover:-translate-y-0.5"
        >
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Quotes
          </div>
          <div className="pt-3 font-serif text-3xl font-semibold tracking-tight">Send</div>
          <div className="pt-2 text-xs leading-5 text-[rgba(244,240,232,0.72)]">
            Email a quote PDF to a client
          </div>
        </Link>
      </div>

      <div className="mt-4 rounded-[24px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.04)] px-5 py-4 text-sm leading-6 text-[rgba(26,26,26,0.72)]">
        Tip: click any row to edit. Use <span className="font-medium text-[var(--color-primary)]">Add new</span> to
        create content. For gallery and featured projects, upload images on the edit page. To email a finished quote
        PDF to a client, open{" "}
        <Link href="/cms/send-quote" className="font-medium text-[var(--color-primary)] underline-offset-2 hover:underline">
          Send Quote
        </Link>
        .
      </div>

      <ContentSection
        id="services"
        title="Services"
        description="What appears on the Services page and homepage preview."
        createHref="/cms/services/new"
        rows={data.services.map((item) => ({
          href: `/cms/services/${item._id}`,
          title: item.title ?? "Untitled",
          meta: item.slug ?? "no slug",
          badges: [
            {
              label: item.active === false ? "Hidden" : "Visible",
              tone: item.active === false ? ("warn" as const) : ("good" as const),
            },
            { label: `Order ${item.order ?? "—"}`, tone: "muted" as const },
          ],
        }))}
      />

      <ContentSection
        id="projects"
        title="Projects"
        description="Featured project stories shown on the Projects page."
        createHref="/cms/projects/new"
        rows={data.projects.map((item) => ({
          href: `/cms/projects/${item._id}`,
          title: `${item.prestigious ? "⭐ " : ""}${item.title ?? "Untitled"}`,
          meta: [item.location, item.year].filter(Boolean).join(" · ") || "No location",
          badges: [
            {
              label: item.featured ? "Featured" : "Standard",
              tone: item.featured ? ("accent" as const) : ("muted" as const),
            },
          ],
        }))}
      />

      <ContentSection
        id="testimonials"
        title="Testimonials"
        description="Client quotes shown on the homepage."
        createHref="/cms/testimonials/new"
        rows={data.testimonials.map((item) => ({
          href: `/cms/testimonials/${item._id}`,
          title: item.clientName ?? "Untitled",
          meta: item.service ?? "No service tagged",
          badges: [
            {
              label: item.active === false ? "Hidden" : "Visible",
              tone: item.active === false ? ("warn" as const) : ("good" as const),
            },
          ],
        }))}
      />

      <ContentSection
        id="gallery"
        title="Gallery"
        description="Photos added here appear with the existing website gallery."
        createHref="/cms/gallery/new"
        emptyText="No CMS gallery images yet. Add one to upload a new photo."
        rows={data.gallery.map((item) => ({
          href: `/cms/gallery/${item._id}`,
          title: item.alt ?? "No alt text",
          meta: item.category ?? "Uncategorized",
          badges: [
            {
              label: item.featured ? "Homepage" : "Gallery",
              tone: item.featured ? ("accent" as const) : ("muted" as const),
            },
            {
              label: item.active === false ? "Hidden" : "Visible",
              tone: item.active === false ? ("warn" as const) : ("good" as const),
            },
          ],
        }))}
      />
    </CmsLayout>
  );
}

function ContentSection(props: {
  id: string;
  title: string;
  description: string;
  createHref: string;
  emptyText?: string;
  rows: Array<{
    href: string;
    title: string;
    meta: string;
    badges: Array<{ label: string; tone: "good" | "warn" | "muted" | "accent" }>;
  }>;
}) {
  return (
    <section id={props.id} className="scroll-mt-28 pt-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-serif text-[1.7rem] font-semibold tracking-tight text-[var(--color-primary)]">
            {props.title}
          </h2>
          <p className="pt-1 text-sm text-[rgba(26,26,26,0.68)]">{props.description}</p>
        </div>
        <Link
          href={props.createHref}
          className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
        >
          Add new
        </Link>
      </div>

      <div className="mt-5 overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.22)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_94%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_96%,white))] shadow-[0_24px_70px_-52px_rgba(27,58,45,0.4)]">
        {props.rows.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <div className="font-serif text-xl text-[var(--color-primary)]">Nothing here yet</div>
            <p className="mx-auto max-w-md pt-2 text-sm leading-7 text-[rgba(26,26,26,0.68)]">
              {props.emptyText ?? "Create your first item to get started."}
            </p>
            <Link
              href={props.createHref}
              className="mt-5 inline-flex min-h-10 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.45)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)]"
            >
              Create first item
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(191,160,106,0.14)]">
            {props.rows.map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="group flex flex-col gap-3 px-5 py-4 transition-colors hover:bg-[rgba(191,160,106,0.08)] sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="min-w-0">
                  <div className="truncate font-serif text-[1.15rem] font-semibold tracking-tight text-[var(--color-primary)] group-hover:underline group-hover:decoration-[rgba(191,160,106,0.55)] group-hover:underline-offset-4">
                    {row.title}
                  </div>
                  <div className="pt-1 text-sm text-[rgba(26,26,26,0.62)]">{row.meta}</div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {row.badges.map((badge) => (
                    <CmsStatusBadge key={`${row.href}-${badge.label}`} tone={badge.tone}>
                      {badge.label}
                    </CmsStatusBadge>
                  ))}
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                    Edit →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
