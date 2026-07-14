import { services, type Service } from "@/content/services";

export function getServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: Service["slug"]): Service | undefined {
  return services.find((s) => s.slug === slug);
}

