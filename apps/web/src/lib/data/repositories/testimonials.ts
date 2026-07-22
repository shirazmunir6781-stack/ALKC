import { testimonials as localTestimonials, type Testimonial } from "@/content/testimonials";
import { client, isSanityConfigured, sanityFetchOptions } from "@/lib/sanity/client";
import { mapSanityTestimonial, type SanityTestimonial } from "@/lib/sanity/mappers";
import { TESTIMONIALS_QUERY } from "@/lib/sanity/queries";

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured) {
    return localTestimonials;
  }

  try {
    const docs = await client.fetch<SanityTestimonial[]>(TESTIMONIALS_QUERY, {}, sanityFetchOptions);
    const mapped = docs.map(mapSanityTestimonial);
    return mapped.length > 0 ? mapped : localTestimonials;
  } catch {
    return localTestimonials;
  }
}
