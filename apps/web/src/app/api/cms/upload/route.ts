import { NextResponse } from "next/server";
import { isCmsAuthenticated } from "@/lib/cms-auth";
import { writeClient } from "@/lib/sanity/cms";

export const runtime = "nodejs";

function makeKey() {
  return `img${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export async function POST(request: Request) {
  if (!(await isCmsAuthenticated(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.SANITY_API_WRITE_TOKEN) {
    return NextResponse.json({ error: "Missing SANITY_API_WRITE_TOKEN" }, { status: 500 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const documentId = String(formData.get("documentId") ?? "");
    const field = String(formData.get("field") ?? "mainImage");
    const mode = String(formData.get("mode") ?? "replace");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 });
    }
    if (!documentId) {
      return NextResponse.json({ error: "Missing documentId" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const asset = await writeClient.assets.upload("image", buffer, {
      filename: file.name,
      contentType: file.type || "image/jpeg",
    });

    const imageValue = {
      _type: "image" as const,
      _key: makeKey(),
      asset: {
        _type: "reference" as const,
        _ref: asset._id,
      },
    };

    if (mode === "append") {
      await writeClient
        .patch(documentId)
        .setIfMissing({ [field]: [] })
        .append(field, [imageValue])
        .commit();
    } else {
      await writeClient
        .patch(documentId)
        .set({
          [field]: {
            _type: "image",
            asset: {
              _type: "reference",
              _ref: asset._id,
            },
          },
        })
        .commit();
    }

    return NextResponse.json({
      ok: true,
      assetId: asset._id,
      url: asset.url,
      key: imageValue._key,
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed" },
      { status: 500 },
    );
  }
}
