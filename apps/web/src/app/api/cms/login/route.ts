import { NextResponse } from "next/server";

import {
  cmsSessionCookieOptions,
  createCmsSessionToken,
  isCmsPasswordConfigured,
  passwordsMatch,
} from "@/lib/cms-auth";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!isCmsPasswordConfigured()) {
    return NextResponse.json({ error: "CMS password is not configured." }, { status: 503 });
  }

  try {
    const body = (await request.json()) as { password?: string };
    const password = String(body.password ?? "");
    const expected = process.env.CMS_PASSWORD!.trim();

    if (!passwordsMatch(password, expected)) {
      return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
    }

    const token = await createCmsSessionToken();
    if (!token) {
      return NextResponse.json({ error: "Unable to create session." }, { status: 500 });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.set(cmsSessionCookieOptions(token));
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
