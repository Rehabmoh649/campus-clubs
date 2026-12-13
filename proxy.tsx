// proxy.ts
import { NextResponse, type NextRequest } from "next/server";
import { users } from "@/lib/users";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionId = request.cookies.get("council_session")?.value;
  const user = sessionId ? users.find((u) => u.id === sessionId) : undefined;
  const isCouncilMember = user?.role === "member" || user?.role === "admin";

  if (pathname.startsWith("/admin") && !isCouncilMember) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/login" && isCouncilMember) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/login"],
};