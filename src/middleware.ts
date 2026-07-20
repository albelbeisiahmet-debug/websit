import { auth } from "@/auth";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";
import type { NextRequest } from "next/server";

const handleI18n = createMiddleware(routing);

export default auth((req) => {
  const { nextUrl } = req;
  const pathname = nextUrl.pathname;
  const isAdmin = pathname.startsWith("/admin");
  const isLogin = pathname === "/admin/login";

  if (isAdmin) {
    if (!req.auth && !isLogin) {
      const url = new URL("/admin/login", req.url);
      return Response.redirect(url);
    }
    if (req.auth && isLogin) {
      return Response.redirect(new URL("/admin/dashboard", req.url));
    }
    return;
  }

  return handleI18n(req as unknown as NextRequest);
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon\\.ico|robots\\.txt|sitemap\\.xml|feed\\.xml|manifest\\.webmanifest|browserconfig\\.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|avif|ico|woff|woff2|ttf|otf|eot)$).*)",
  ],
};
