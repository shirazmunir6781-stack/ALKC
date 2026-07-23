import { notFound } from "next/navigation";

import { CmsForm } from "@/components/cms/CmsForm";
import { CmsShell } from "@/components/cms/CmsShell";
import { PROJECT_BY_ID_QUERY, writeClient } from "@/lib/sanity/cms";

export const dynamic = "force-dynamic";

const projectTypes = [
  "Private Villa",
  "Villa Complex",
  "Commercial Building",
  "Government / PWD",
  "Royal Residence",
  "International Commission",
  "Educational Institution",
  "Mosque",
  "Retail / Commercial",
  "Other",
];

const projectFields = [
  { name: "title", label: "Project title", type: "text" as const },
  { name: "client", label: "Client", type: "text" as const },
  { name: "projectType", label: "Project type", type: "select" as const, options: projectTypes },
  { name: "location", label: "Location", type: "text" as const },
  { name: "year", label: "Year", type: "text" as const },
  { name: "contractor", label: "Contractor", type: "text" as const },
  { name: "consultant", label: "Consultant", type: "text" as const },
  { name: "scope", label: "Scope", type: "textarea" as const, rows: 3 },
  { name: "summary", label: "Summary", type: "textarea" as const, rows: 4 },
  { name: "order", label: "Display order", type: "number" as const },
  { name: "featured", label: "Featured project", type: "checkbox" as const },
  { name: "prestigious", label: "Prestigious badge", type: "checkbox" as const },
];

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "new") {
    return (
      <CmsShell
        title="New project"
        description="Create a project with a cover image and multiple gallery photos."
      >
        <CmsForm
          type="project"
          redirectTo="/cms/projects"
          imageField="mainImage"
          galleryField="gallery"
          initial={{
            title: "",
            featured: true,
            prestigious: false,
            client: "",
            projectType: "Private Villa",
            location: "",
            year: "",
            contractor: "",
            consultant: "",
            scope: "",
            summary: "",
            order: 99,
          }}
          fields={projectFields}
        />
      </CmsShell>
    );
  }

  const doc = await writeClient.fetch(PROJECT_BY_ID_QUERY, { id });
  if (!doc) notFound();

  const existingGallery = (doc.gallery ?? [])
    .filter((image: { key?: string; _key?: string; url?: string }) => Boolean(image?.url))
    .map((image: { key?: string; _key?: string; url?: string }) => ({
      key: image._key ?? image.key ?? image.url!,
      url: image.url!,
    }));

  return (
    <CmsShell title={`Edit: ${doc.title ?? "Project"}`}>
      <CmsForm
        type="project"
        id={doc._id}
        redirectTo="/cms/projects"
        imageField="mainImage"
        galleryField="gallery"
        existingGallery={existingGallery}
        initial={{
          title: doc.title ?? "",
          featured: Boolean(doc.featured),
          prestigious: Boolean(doc.prestigious),
          client: doc.client ?? "",
          projectType: doc.projectType ?? "",
          location: doc.location ?? "",
          year: doc.year ?? "",
          contractor: doc.contractor ?? "",
          consultant: doc.consultant ?? "",
          scope: doc.scope ?? "",
          summary: doc.summary ?? "",
          order: doc.order ?? 0,
        }}
        fields={projectFields}
      />
    </CmsShell>
  );
}
