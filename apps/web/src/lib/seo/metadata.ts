import type { Metadata } from "next";

import { getSite } from "@/lib/data/repositories/site";

type MetadataInput = {
  title: string;
  description: string;
  pathname: `/${string}` | "/";
};

export function buildBaseMetadata(): Metadata {
  const site = getSite();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const ogImage = new URL(site.seo.defaultOgImage, siteUrl).toString();

  return {
    metadataBase: new URL(siteUrl),
    title: "Al Khazna Carpentry | Custom Woodwork UAE",
    description: site.seo.defaultDescription,
    applicationName: "Al Khazna Carpentry",
    icons: {
      icon: "/images/brand/alkc-logo-icon.webp",
      shortcut: "/images/brand/alkc-logo-icon.webp",
      apple: "/images/brand/alkc-logo-icon.webp",
    },
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: "Al Khazna Carpentry | Custom Woodwork UAE",
      description: site.seo.defaultDescription,
      type: "website",
      locale: "en_US",
      siteName: "Al Khazna Carpentry",
      url: siteUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
            alt: "Al Khazna Carpentry workshop and custom woodwork across the UAE",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
        title: "Al Khazna Carpentry | Custom Woodwork UAE",
      description: site.seo.defaultDescription,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildPageMetadata(input: MetadataInput): Metadata {
  const site = getSite();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pageUrl = new URL(input.pathname, siteUrl).toString();
  const ogImage = new URL(site.seo.defaultOgImage, siteUrl).toString();

  return {
    title: input.title,
    description: input.description,
    alternates: {
      canonical: input.pathname,
    },
    openGraph: {
      title: input.title,
      description: input.description,
      type: "website",
      locale: "en_US",
      siteName: "Al Khazna Carpentry",
      url: pageUrl,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
            alt: "Al Khazna Carpentry workshop and custom woodwork across the UAE",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImage],
    },
    metadataBase: new URL(siteUrl),
  };
}
