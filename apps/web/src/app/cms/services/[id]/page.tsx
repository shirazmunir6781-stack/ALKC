import { notFound } from "next/navigation";

import { CmsForm } from "@/components/cms/CmsForm";
import { CmsShell } from "@/components/cms/CmsShell";
import { SERVICE_BY_ID_QUERY, writeClient } from "@/lib/sanity/cms";

export const dynamic = "force-dynamic";

export default async function EditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "new") {
    return (
      <CmsShell title="New service" description="Create a service, then upload its photo.">
        <CmsForm
          type="service"
          redirectTo="/cms/services"
          imageField="mainImage"
          initial={{
            title: "",
            slug: "",
            description: "",
            longDescription: "",
            ctaText: "Get a Free Quote →",
            order: 99,
            active: true,
          }}
          fields={[
            { name: "title", label: "Service name", type: "text" },
            { name: "slug", label: "Slug (optional)", type: "text" },
            { name: "description", label: "Short description", type: "textarea", rows: 4 },
            { name: "longDescription", label: "Full / SEO description", type: "textarea", rows: 5 },
            { name: "ctaText", label: "CTA button text", type: "text" },
            { name: "order", label: "Display order", type: "number" },
            { name: "active", label: "Show on website", type: "checkbox" },
          ]}
        />
      </CmsShell>
    );
  }

  const doc = await writeClient.fetch(SERVICE_BY_ID_QUERY, { id });
  if (!doc) notFound();

  return (
    <CmsShell title={`Edit: ${doc.title ?? "Service"}`}>
      <CmsForm
        type="service"
        id={doc._id}
        redirectTo="/cms/services"
        imageField="mainImage"
        initial={{
          title: doc.title ?? "",
          slug: doc.slug ?? "",
          description: doc.description ?? "",
          longDescription: doc.longDescription ?? "",
          ctaText: doc.ctaText ?? "Get a Free Quote →",
          order: doc.order ?? 0,
          active: doc.active !== false,
        }}
        fields={[
          { name: "title", label: "Service name", type: "text" },
          { name: "slug", label: "Slug", type: "text" },
          { name: "description", label: "Short description", type: "textarea", rows: 4 },
          { name: "longDescription", label: "Full / SEO description", type: "textarea", rows: 5 },
          { name: "ctaText", label: "CTA button text", type: "text" },
          { name: "order", label: "Display order", type: "number" },
          { name: "active", label: "Show on website", type: "checkbox" },
        ]}
      />
    </CmsShell>
  );
}
