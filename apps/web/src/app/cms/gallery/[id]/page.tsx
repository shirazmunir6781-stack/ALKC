import { notFound } from "next/navigation";

import { CmsForm } from "@/components/cms/CmsForm";
import { CmsShell } from "@/components/cms/CmsShell";
import { GALLERY_BY_ID_QUERY, writeClient } from "@/lib/sanity/cms";

export const dynamic = "force-dynamic";

const categories = [
  "doors",
  "pergolas",
  "cabinets",
  "wardrobes",
  "tvwalls",
  "majlis",
  "cladding",
  "tables",
];

export default async function EditGalleryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "new") {
    return (
      <CmsShell
        title="New gallery image"
        description="Save first, then upload the photo. Alt text is required for SEO."
      >
        <CmsForm
          type="galleryImage"
          redirectTo="/cms/gallery"
          imageField="image"
          initial={{
            alt: "",
            category: "doors",
            featured: false,
            active: true,
            order: 99,
          }}
          fields={[
            { name: "alt", label: "Alt text (SEO)", type: "text" },
            { name: "category", label: "Category", type: "select", options: categories },
            { name: "order", label: "Display order", type: "number" },
            { name: "featured", label: "Feature on homepage", type: "checkbox" },
            { name: "active", label: "Show in gallery", type: "checkbox" },
          ]}
        />
      </CmsShell>
    );
  }

  const doc = await writeClient.fetch(GALLERY_BY_ID_QUERY, { id });
  if (!doc) notFound();

  return (
    <CmsShell title={`Edit gallery image`}>
      <CmsForm
        type="galleryImage"
        id={doc._id}
        redirectTo="/cms/gallery"
        imageField="image"
        initial={{
          alt: doc.alt ?? "",
          category: doc.category ?? "doors",
          featured: Boolean(doc.featured),
          active: doc.active !== false,
          order: doc.order ?? 0,
        }}
        fields={[
          { name: "alt", label: "Alt text (SEO)", type: "text" },
          { name: "category", label: "Category", type: "select", options: categories },
          { name: "order", label: "Display order", type: "number" },
          { name: "featured", label: "Feature on homepage", type: "checkbox" },
          { name: "active", label: "Show in gallery", type: "checkbox" },
        ]}
      />
    </CmsShell>
  );
}
