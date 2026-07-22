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

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "new") {
    return (
      <CmsShell title="New project" description="Create a project, then upload its main photo.">
        <CmsForm
          type="project"
          redirectTo="/cms/projects"
          imageField="mainImage"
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
          fields={[
            { name: "title", label: "Project title", type: "text" },
            { name: "client", label: "Client", type: "text" },
            { name: "projectType", label: "Project type", type: "select", options: projectTypes },
            { name: "location", label: "Location", type: "text" },
            { name: "year", label: "Year", type: "text" },
            { name: "contractor", label: "Contractor", type: "text" },
            { name: "consultant", label: "Consultant", type: "text" },
            { name: "scope", label: "Scope", type: "textarea", rows: 3 },
            { name: "summary", label: "Summary", type: "textarea", rows: 4 },
            { name: "order", label: "Display order", type: "number" },
            { name: "featured", label: "Featured project", type: "checkbox" },
            { name: "prestigious", label: "Prestigious badge", type: "checkbox" },
          ]}
        />
      </CmsShell>
    );
  }

  const doc = await writeClient.fetch(PROJECT_BY_ID_QUERY, { id });
  if (!doc) notFound();

  return (
    <CmsShell title={`Edit: ${doc.title ?? "Project"}`}>
      <CmsForm
        type="project"
        id={doc._id}
        redirectTo="/cms/projects"
        imageField="mainImage"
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
        fields={[
          { name: "title", label: "Project title", type: "text" },
          { name: "client", label: "Client", type: "text" },
          { name: "projectType", label: "Project type", type: "select", options: projectTypes },
          { name: "location", label: "Location", type: "text" },
          { name: "year", label: "Year", type: "text" },
          { name: "contractor", label: "Contractor", type: "text" },
          { name: "consultant", label: "Consultant", type: "text" },
          { name: "scope", label: "Scope", type: "textarea", rows: 3 },
          { name: "summary", label: "Summary", type: "textarea", rows: 4 },
          { name: "order", label: "Display order", type: "number" },
          { name: "featured", label: "Featured project", type: "checkbox" },
          { name: "prestigious", label: "Prestigious badge", type: "checkbox" },
        ]}
      />
    </CmsShell>
  );
}
