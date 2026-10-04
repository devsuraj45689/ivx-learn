import { NextRequest, NextResponse } from "next/server";
import { adminCookieName, readAdminToken } from "@/lib/admin-session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  const secret = process.env.ADMIN_SECRET ?? "";
  const session = await readAdminToken(request.cookies.get(adminCookieName())?.value, secret);
  if (session) return NextResponse.next();

  const login = new URL("/admin/login", request.url);
  login.searchParams.set("from", pathname);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
