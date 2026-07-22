import { NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { writeClient, type CmsDocType } from "@/lib/sanity/cms";

export const runtime = "nodejs";

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(request: Request) {
  if (!(await isCmsAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.SANITY_API_WRITE_TOKEN) {
    return NextResponse.json({ error: "Missing SANITY_API_WRITE_TOKEN" }, { status: 500 });
  }

  try {
    const body = (await request.json()) as {
      type: CmsDocType;
      id?: string;
      fields: Record<string, unknown>;
    };

    if (!body?.type || !body?.fields) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const fields = { ...body.fields };

    if (body.type === "service") {
      const title = String(fields.title ?? "");
      const slugValue = String(fields.slug || slugify(title));
      fields.slug = { _type: "slug", current: slugValue };
      fields.active = Boolean(fields.active);
      fields.order = Number(fields.order ?? 0);
    }

    if (body.type === "project") {
      fields.featured = Boolean(fields.featured);
      fields.prestigious = Boolean(fields.prestigious);
      fields.order = Number(fields.order ?? 0);
    }

    if (body.type === "testimonial") {
      fields.active = Boolean(fields.active);
      fields.order = Number(fields.order ?? 0);
      fields.rating = Number(fields.rating ?? 5);
    }

    if (body.type === "galleryImage") {
      fields.active = Boolean(fields.active);
      fields.featured = Boolean(fields.featured);
      fields.order = Number(fields.order ?? 0);
    }

    if (body.id) {
      const unsetKeys = Object.entries(fields)
        .filter(([, value]) => value === "" || value === null || value === undefined)
        .map(([key]) => key);

      const setFields = Object.fromEntries(
        Object.entries(fields).filter(([, value]) => value !== "" && value !== null && value !== undefined),
      );

      let patch = writeClient.patch(body.id).set(setFields);
      if (unsetKeys.length > 0) {
        patch = patch.unset(unsetKeys);
      }
      const result = await patch.commit();
      return NextResponse.json({ ok: true, id: result._id });
    }

    const created = await writeClient.create({
      _type: body.type,
      ...fields,
    });

    return NextResponse.json({ ok: true, id: created._id });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Save failed" },
      { status: 500 },
    );
  }
}
