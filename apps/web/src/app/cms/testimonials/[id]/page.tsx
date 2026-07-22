import { notFound } from "next/navigation";

import { CmsForm } from "@/components/cms/CmsForm";
import { CmsShell } from "@/components/cms/CmsShell";
import { TESTIMONIAL_BY_ID_QUERY, writeClient } from "@/lib/sanity/cms";

export const dynamic = "force-dynamic";

const serviceOptions = [
  "Wooden Doors",
  "Pergola",
  "Kitchen Cabinets",
  "Wardrobes",
  "TV Wall Unit",
  "Majlis Woodwork",
  "Wall Cladding",
  "Meeting Table",
  "Multiple Services",
];

export default async function EditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (id === "new") {
    return (
      <CmsShell title="New testimonial">
        <CmsForm
          type="testimonial"
          redirectTo="/cms/testimonials"
          initial={{
            clientName: "",
            location: "",
            service: "Multiple Services",
            quote: "",
            rating: 5,
            active: true,
            order: 99,
          }}
          fields={[
            { name: "clientName", label: "Client name", type: "text" },
            { name: "location", label: "Location", type: "text" },
            { name: "service", label: "Service used", type: "select", options: serviceOptions },
            { name: "quote", label: "Testimonial", type: "textarea", rows: 4 },
            { name: "rating", label: "Rating (3-5)", type: "number" },
            { name: "order", label: "Display order", type: "number" },
            { name: "active", label: "Show on website", type: "checkbox" },
          ]}
        />
      </CmsShell>
    );
  }

  const doc = await writeClient.fetch(TESTIMONIAL_BY_ID_QUERY, { id });
  if (!doc) notFound();

  return (
    <CmsShell title={`Edit: ${doc.clientName ?? "Testimonial"}`}>
      <CmsForm
        type="testimonial"
        id={doc._id}
        redirectTo="/cms/testimonials"
        initial={{
          clientName: doc.clientName ?? "",
          location: doc.location ?? "",
          service: doc.service ?? "",
          quote: doc.quote ?? "",
          rating: doc.rating ?? 5,
          active: doc.active !== false,
          order: doc.order ?? 0,
        }}
        fields={[
          { name: "clientName", label: "Client name", type: "text" },
          { name: "location", label: "Location", type: "text" },
          { name: "service", label: "Service used", type: "select", options: serviceOptions },
          { name: "quote", label: "Testimonial", type: "textarea", rows: 4 },
          { name: "rating", label: "Rating (3-5)", type: "number" },
          { name: "order", label: "Display order", type: "number" },
          { name: "active", label: "Show on website", type: "checkbox" },
        ]}
      />
    </CmsShell>
  );
}
