import { services as localServices, type Service } from "@/content/services";
import { client, isSanityConfigured, sanityFetchOptions } from "@/lib/sanity/client";
import { mapSanityService, type SanityService } from "@/lib/sanity/mappers";
import { SERVICES_QUERY } from "@/lib/sanity/queries";

export async function getServices(): Promise<Service[]> {
  if (!isSanityConfigured) {
    return localServices;
  }

  try {
    const docs = await client.fetch<SanityService[]>(SERVICES_QUERY, {}, sanityFetchOptions);
    const mapped = docs.map(mapSanityService).filter((service): service is Service => Boolean(service));
    return mapped.length > 0 ? mapped : localServices;
  } catch {
    return localServices;
  }
}

export async function getServiceBySlug(slug: Service["slug"]): Promise<Service | undefined> {
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}
