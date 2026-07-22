import { projects as localProjects, type Project } from "@/content/projects";
import { client, isSanityConfigured, sanityFetchOptions } from "@/lib/sanity/client";
import { mapSanityProject, type SanityProject } from "@/lib/sanity/mappers";
import { ALL_PROJECTS_QUERY, FEATURED_PROJECTS_QUERY } from "@/lib/sanity/queries";

function hasSanityImage(project: Project): boolean {
  return Boolean(project.coverImage && project.coverImage.startsWith("https://cdn.sanity.io"));
}

export async function getProjects(): Promise<Project[]> {
  if (!isSanityConfigured) {
    return localProjects;
  }

  try {
    const docs = await client.fetch<SanityProject[]>(ALL_PROJECTS_QUERY, {}, sanityFetchOptions);
    const mapped = docs.map(mapSanityProject);
    return mapped.length > 0 ? mapped : localProjects;
  } catch {
    return localProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  if (!isSanityConfigured) {
    return localProjects.filter((p) => p.featured);
  }

  try {
    const docs = await client.fetch<SanityProject[]>(FEATURED_PROJECTS_QUERY, {}, sanityFetchOptions);
    const mapped = docs.map(mapSanityProject).filter(hasSanityImage);
    return mapped.length > 0 ? mapped : localProjects.filter((p) => p.featured);
  } catch {
    return localProjects.filter((p) => p.featured);
  }
}
