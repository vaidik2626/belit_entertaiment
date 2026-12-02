import { NextResponse, type NextRequest } from "next/server";
import { projects } from "@/content/projects";
import { roster } from "@/content/talent";

/**
 * Real 404s for unknown case studies and talent profiles.
 *
 * Detail pages read their slug inside <Suspense> (required for Partial
 * Prefetching), so the response has already started with a 200 by the
 * time the page could call notFound(). Checking the slug here, before
 * rendering begins, returns a proper 404 status instead of a soft 404.
 */
const known = {
  work: new Set(projects.map((p) => p.slug)),
  talent: new Set(roster.map((t) => t.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const set = known[section as keyof typeof known];
  if (set && slug && !set.has(decodeURIComponent(slug))) {
    return NextResponse.rewrite(new URL("/_not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/work/:slug", "/talent/:slug"],
};
