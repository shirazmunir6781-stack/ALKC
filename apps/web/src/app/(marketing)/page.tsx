import { preload } from "react-dom";

import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { HomeCtaSection } from "@/components/sections/HomeCtaSection";
import { HeroBanner } from "@/components/sections/HeroBanner";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoldDivider } from "@/components/ui/GoldDivider";
import { getSite } from "@/lib/data/repositories/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildOrganizationSchema, buildWebsiteSchema } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Al Khazna Carpentry | Custom Woodwork UAE",
  description:
    "Al Khazna Carpentry — UAE's trusted carpentry workshop since 1990. Custom wooden doors, pergolas, kitchen cabinets, wardrobes & more across Abu Dhabi, Dubai & all UAE. Free quote today.",
  pathname: "/",
});

export const revalidate = 60;

export default async function HomePage() {
  const site = getSite();
  const organizationSchema = buildOrganizationSchema();
  const websiteSchema = buildWebsiteSchema();
  const heroSlides = [
    {
      src: "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-01.webp",
      alt: "Pergola installation by Al Khazna Carpentry in Abu Dhabi",
      eyebrow: "OUTDOOR LIVING · ABU DHABI",
      headline: "Pergolas crafted for outdoor living.",
      supportingText:
        "Custom handcrafted pergolas designed for the UAE climate — built for private villas, gardens, and outdoor majlis spaces across Abu Dhabi and the UAE since 1990.",
    },
    {
      src: "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-02.webp",
      alt: "Kitchen cabinets by Al Khazna Carpentry in Abu Dhabi",
      eyebrow: "BESPOKE KITCHEN CABINETRY · UAE",
      headline: "Kitchen cabinets fitted to perfection.",
      supportingText:
        "Floor-to-ceiling custom kitchen cabinets precision-built in our Musaffah workshop — designed around your exact space, your taste, and your standard of finish.",
    },
    {
      src: "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-04.webp",
      alt: "Wall cladding by Al Khazna Carpentry in Abu Dhabi",
      eyebrow: "INTERIOR WOODWORK · UAE",
      headline: "Wall cladding that transforms spaces.",
      supportingText:
        "Architectural wooden wall cladding that transforms any interior into a statement space — installed across homes, offices, and commercial properties throughout the UAE.",
    },
    {
      src: "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-05.webp",
      alt: "TV wall and cladding by Al Khazna Carpentry in Abu Dhabi",
      eyebrow: "CUSTOM TV WALLS · ABU DHABI",
      headline: "TV walls designed around your room.",
      supportingText:
        "Bespoke TV wall units and feature walls that elevate your living space — custom designed with concealed cable management and built to your exact dimensions.",
    },
  ];

  preload(heroSlides[0]?.src ?? "/images/hero/alkc-abu-dhabi-custom-carpentry-hero-01.webp", { as: "image" });

  return (
    <div className="w-full">
      <JsonLd data={[organizationSchema, websiteSchema]} />
      <HeroBanner
        locationLabel={site.location.cityCountry}
        slides={heroSlides}
        stats={site.stats}
      />
      <GoldDivider />
      <ServicesPreview />
      <GoldDivider />
      <FeaturedProjects />
      <GoldDivider />
      <TestimonialsSection />
      <HomeCtaSection />
    </div>
  );
}
