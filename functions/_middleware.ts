/// <reference types="@cloudflare/workers-types" />

import { PAGE_META } from "../src/lib/seo";

const pages = new Set(Object.values(PAGE_META).map((page) => page.path));
const TRAILING_SLASHES_RE = /\/+$/;

// Assign the path separately so a leading "//" cannot change the host.
export const onRequest: PagesFunction = async ({ request, next }) => {
  const url = new URL(request.url);
  if (url.hostname.endsWith(".pages.dev")) {
    const target = new URL("https://heatmap.chingru.com");
    target.pathname = url.pathname;
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }
  const path =
    url.pathname.toLowerCase().replace(TRAILING_SLASHES_RE, "") || "/";
  if (
    (request.method === "GET" || request.method === "HEAD") &&
    path !== url.pathname &&
    pages.has(path)
  ) {
    url.pathname = path;
    return Response.redirect(url.href, 301);
  }
  return next();
};
