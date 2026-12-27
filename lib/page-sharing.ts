const SITE_ORIGIN = "https://www.onenesstransport.com";

const publicPages = new Set([
  "/", "/about", "/services", "/service-area", "/broker-setup",
  "/contact", "/blog", "/articles", "/tools", "/diesel-prices",
]);

/** Only share public content paths, without query strings, tracking or form data. */
export function getPublicShareUrl(pathname: string | null): string | null {
  if (!pathname) return null;
  const path = pathname.replace(/\/+$/, "") || "/";
  if (!publicPages.has(path) && !/^\/(?:blog|tools|articles)\/[a-z0-9][a-z0-9-]*$/.test(path)) {
    return null;
  }
  return path === "/" ? SITE_ORIGIN : SITE_ORIGIN + path;
}

export function getWhatsAppShareUrl(url: string): string {
  return "https://wa.me/?text=" + encodeURIComponent(url);
}
