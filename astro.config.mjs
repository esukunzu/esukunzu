import { defineConfig } from "astro/config";

// On GitHub Pages the deploy workflow (.github/workflows/deploy.yml) passes in
// SITE_URL and BASE_PATH, so this works both for a project site
// (https://<user>.github.io/<repo>/) and for a custom domain, without edits.
// Locally, `npm run dev` serves the site from "/".
const base = process.env.BASE_PATH || "/";
const prefix = base.replace(/\/+$/, "");

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base,
  trailingSlash: "always",
  redirects: {
    // The old /focus/ page now lives at /portfolio/. Astro adds the base path
    // to the page being redirected but not to where it points, so add it here.
    "/focus": `${prefix}/portfolio/`,
  },
});
