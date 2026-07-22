import { getSite } from "@/lib/data/repositories/site";
import type { Project } from "@/content/projects";
import type { Service } from "@/content/services";

type BreadcrumbItem = {
  name: string;
  pathname: `/${string}` | "/";
};

function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
}

const emirates = [
  "Abu Dhabi",
  "Dubai",
  "Sharjah",
  "Al Ain",
  "Ajman",
  "Ras Al Khaimah",
  "Fujairah",
];

export type FaqItem = {
  question: string;
  answer: string;
};

export function buildLocalBusinessSchema() {
  const site = getSite();
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Al Khazna Carpentry",
    alternateName: "ALKC",
    foundingDate: "1990",
    description:
      "Custom carpentry and woodwork workshop in Musaffah, Abu Dhabi, UAE. Serving clients across all emirates with wooden doors, pergolas, kitchen cabinets, wardrobes, TV walls, majlis woodwork, wall cladding, office furniture, and conference tables.",
    url: siteUrl,
    telephone: "+971569345911",
    email: site.contact.email,
    priceRange: "$$",
    numberOfEmployees: 18,
    areaServed: [
      {
        "@type": "Country",
        name: "United Arab Emirates",
      },
      ...emirates.map((name) => ({
        "@type": "City",
        name,
      })),
    ],
    openingHours: ["Mo-Sa 06:30-12:30", "Mo-Sa 15:00-19:00"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "M-9, Plot 118, Musaffah Industrial Area",
      addressLocality: "Abu Dhabi",
      postalCode: "9297",
      addressCountry: "AE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.376268908392156,
      longitude: 54.50317538566412,
    },
    sameAs: [site.contact.instagramUrl],
  };
}

export function buildOrganizationSchema() {
  const site = getSite();
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Al Khazna Carpentry",
    alternateName: ["ALKC", "Al Khazna"],
    url: siteUrl,
    logo: new URL("/images/brand/alkc-logo-full.webp", siteUrl).toString(),
    foundingDate: "1990",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+971-56-934-5911",
      contactType: "customer service",
      availableLanguage: ["English", "Arabic"],
    },
    sameAs: [site.contact.instagramUrl],
  };
}

export function buildWebsiteSchema() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Al Khazna Carpentry",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.pathname, siteUrl).toString(),
    })),
  };
}

export function buildServiceSchemas(services: Service[]) {
  const siteUrl = getSiteUrl();

  return services.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} UAE`,
    serviceType: service.title,
    description: service.shortDescription,
    areaServed: {
      "@type": "Country",
      name: "United Arab Emirates",
    },
    provider: {
      "@type": "LocalBusiness",
      name: "Al Khazna Carpentry",
      url: siteUrl,
    },
    image: new URL(service.heroImage, siteUrl).toString(),
    url: new URL(`/services#${service.slug}`, siteUrl).toString(),
  }));
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildProjectImageObjectSchemas(project: Project) {
  const siteUrl = getSiteUrl();

  return [project.coverImage, ...project.images].filter(Boolean).map((image, index) => ({
    "@context": "https://schema.org",
    "@type": "ImageObject",
    name: `${project.title} image ${index + 1}`,
    description: `${project.title} — Al Khazna Carpentry, Abu Dhabi UAE`,
    contentUrl: new URL(image, siteUrl).toString(),
    url: new URL("/projects", siteUrl).toString(),
    about: project.title,
    creator: {
      "@type": "Organization",
      name: "Al Khazna Carpentry",
    },
  }));
}
