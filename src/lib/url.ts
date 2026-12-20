/**
 * Turns a site path into a URL that respects the deploy base path.
 *
 *   url()                -> "/" locally, "/esukunzu/" on a GitHub project site
 *   url("about/")        -> "/about/" or "/esukunzu/about/"
 *   url("/project/x.html") -> same idea, leading slash is fine
 *
 * Absolute URLs (https://…, mailto:…, #anchors) are returned untouched, so it
 * is safe to run any link through it.
 */
export function url(path = ""): string {
  if (/^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;

  const base = import.meta.env.BASE_URL;
  const root = base.endsWith("/") ? base : `${base}/`;
  return root + path.replace(/^\/+/, "");
}
