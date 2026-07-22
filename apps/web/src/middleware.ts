import { NextResponse, type NextRequest } from "next/server";

import { CMS_SESSION_COOKIE, verifyCmsSessionToken } from "@/lib/cms-auth";

function isPublicCmsPath(pathname: string) {
  return pathname === "/cms/login" || pathname === "/api/cms/login" || pathname === "/api/cms/logout";
}

function isProtectedPath(pathname: string) {
  return pathname.startsWith("/cms") || pathname.startsWith("/api/cms") || pathname.startsWith("/studio");
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (!isProtectedPath(pathname) || isPublicCmsPath(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(CMS_SESSION_COOKIE)?.value;
  const authenticated = await verifyCmsSessionToken(token);

  if (authenticated) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/cms")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = "/cms/login";
  loginUrl.searchParams.set("next", pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/cms", "/cms/:path*", "/api/cms/:path*", "/studio", "/studio/:path*"],
};
