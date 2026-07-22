"use client";

import { useEffect, useState } from "react";
import { IntentLink } from "sanity/router";
import { useClient } from "sanity";

type DocRow = {
  _id: string;
  _type: string;
  title?: string;
  clientName?: string;
  alt?: string;
  featured?: boolean;
  prestigious?: boolean;
  active?: boolean;
  order?: number;
};

type DocumentTypeKey = "service" | "project" | "galleryImage" | "testimonial";

const TYPE_CONFIG: Record<
  DocumentTypeKey,
  {
    label: string;
    query: string;
    titleField: keyof DocRow;
  }
> = {
  service: {
    label: "Services",
    query: `*[_type == "service"] | order(order asc) {
      _id, _type, title, active, order
    }`,
    titleField: "title",
  },
  project: {
    label: "Projects",
    query: `*[_type == "project"] | order(order asc) {
      _id, _type, title, featured, prestigious, order
    }`,
    titleField: "title",
  },
  galleryImage: {
    label: "Gallery",
    query: `*[_type == "galleryImage"] | order(order asc) {
      _id, _type, alt, featured, active, order
    }`,
    titleField: "alt",
  },
  testimonial: {
    label: "Testimonials",
    query: `*[_type == "testimonial"] | order(order asc) {
      _id, _type, clientName, active, order
    }`,
    titleField: "clientName",
  },
};

export function FetchDocumentList(props: { documentType?: DocumentTypeKey }) {
  const documentType = props.documentType ?? "service";
  const client = useClient({ apiVersion: "2024-01-01" });
  const config = TYPE_CONFIG[documentType];
  const [docs, setDocs] = useState<DocRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const result = await client.fetch<DocRow[]>(config.query);
        if (!cancelled) setDocs(result);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load documents");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    const interval = window.setInterval(() => {
      void load();
    }, 15000);

    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [client, config.query]);

  if (loading && docs.length === 0) {
    return <div style={{ padding: 24 }}>Loading {config.label.toLowerCase()}…</div>;
  }

  if (error) {
    return <div style={{ padding: 24, color: "#b42318" }}>{error}</div>;
  }

  if (docs.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <strong>No {config.label.toLowerCase()} yet.</strong>
        <div style={{ marginTop: 8, opacity: 0.7 }}>
          Use the + button in the top bar to create one.
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ fontSize: 12, opacity: 0.7 }}>
        Loaded with API fetch (no EventSource). Click an item to edit.
      </div>
      {docs.map((doc) => {
        const title = String(doc[config.titleField] || "Untitled");
        return (
          <div
            key={doc._id}
            style={{
              border: "1px solid rgba(0,0,0,0.12)",
              borderRadius: 10,
              padding: 14,
              background: "#fff",
            }}
          >
            <IntentLink
              intent="edit"
              params={{ id: doc._id, type: doc._type }}
              style={{ textDecoration: "none", color: "inherit", fontWeight: 600 }}
            >
              {doc.prestigious ? "⭐ " : ""}
              {title}
            </IntentLink>
            <div style={{ marginTop: 6, fontSize: 12, opacity: 0.65 }}>{doc._id}</div>
            <div style={{ marginTop: 8, display: "flex", gap: 8, flexWrap: "wrap", fontSize: 11 }}>
              {doc.featured ? <span>Featured</span> : null}
              {doc.active === false ? <span>Hidden</span> : null}
              {typeof doc.order === "number" ? <span>Order {doc.order}</span> : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ServicesList() {
  return <FetchDocumentList documentType="service" />;
}

export function ProjectsList() {
  return <FetchDocumentList documentType="project" />;
}

export function GalleryList() {
  return <FetchDocumentList documentType="galleryImage" />;
}

export function TestimonialsList() {
  return <FetchDocumentList documentType="testimonial" />;
}
