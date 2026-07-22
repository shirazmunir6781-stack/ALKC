import Link from "next/link";

import { getProjects } from "@/lib/data/repositories/projects";
import { getServices } from "@/lib/data/repositories/services";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = {
  ...buildPageMetadata({
    title: "Search | Al Khazna Carpentry",
    description: "Search Al Khazna Carpentry services, projects, and pages.",
    pathname: "/search",
  }),
  robots: {
    index: false,
    follow: true,
  },
};

const pageResults = [
  { title: "Home", href: "/", keywords: ["home", "alkc", "carpentry uae", "custom woodwork uae"] },
  { title: "About", href: "/about", keywords: ["about", "history", "workshop", "joinery uae"] },
  { title: "Services", href: "/services", keywords: ["services", "doors", "pergolas", "wardrobes", "cabinets"] },
  { title: "Projects", href: "/projects", keywords: ["projects", "embassy", "villas", "commercial"] },
  { title: "Gallery", href: "/gallery", keywords: ["gallery", "photos", "images", "completed work"] },
  { title: "Contact", href: "/contact", keywords: ["contact", "quote", "whatsapp", "location"] },
  { title: "FAQ", href: "/faq", keywords: ["faq", "questions", "cost", "delivery"] },
];

export default async function SearchPage(props: {
  searchParams: Promise<{ q?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = (searchParams.q ?? "").trim().toLowerCase();
  const services = await getServices();
  const projects = await getProjects();

  const allResults = [
    ...pageResults.map((page) => ({
      title: page.title,
      href: page.href,
      excerpt: `Navigate to the ${page.title} page.`,
      haystack: [page.title, ...page.keywords].join(" ").toLowerCase(),
    })),
    ...services.map((service) => ({
      title: service.title,
      href: `/services#${service.slug}`,
      excerpt: service.shortDescription,
      haystack: `${service.title} ${service.shortDescription}`.toLowerCase(),
    })),
    ...projects.map((project) => ({
      title: project.title,
      href: "/projects",
      excerpt: project.summary,
      haystack: `${project.title} ${project.summary} ${project.location} ${project.type}`.toLowerCase(),
    })),
  ];

  const results = query
    ? allResults.filter((item) => item.haystack.includes(query)).slice(0, 12)
    : pageResults.map((page) => ({
        title: page.title,
        href: page.href,
        excerpt: `Navigate to the ${page.title} page.`,
        haystack: "",
      }));

  return (
    <div className="bg-[var(--color-bg)] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-[980px]">
        <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">Search</div>
        <h1 className="pt-4 font-serif text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-primary)]">
          Search Al Khazna Carpentry
        </h1>
        <p className="max-w-[42rem] pt-4 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-8">
          Use the site search query parameter to find services, projects, and pages related to your carpentry UAE
          enquiry.
        </p>

        <div className="mt-8 rounded-[28px] border border-[rgba(191,160,106,0.22)] bg-white/60 p-6 sm:p-7">
          <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-primary)]">
            Query
          </div>
          <div className="pt-2 font-serif text-[1.5rem] text-[var(--color-primary)]">{query || "No search term provided"}</div>
        </div>

        <div className="mt-8 grid gap-4">
          {results.map((result) => (
            <Link
              key={`${result.href}-${result.title}`}
              href={result.href}
              className="rounded-[24px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.03)] px-5 py-4 transition-colors hover:bg-[rgba(191,160,106,0.08)]"
            >
              <div className="font-serif text-[1.25rem] text-[var(--color-primary)]">{result.title}</div>
              <div className="pt-2 text-sm leading-7 text-[rgba(26,26,26,0.76)]">{result.excerpt}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
