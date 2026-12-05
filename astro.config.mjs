// @ts-check
import { defineConfig, envField, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Canonical origin used for <link rel="canonical">, Open Graph URLs, robots.txt and the sitemap.
const site = process.env.SITE_URL ?? "https://www.avalonfurniture.com";

// Third-party endpoint that receives contact-form submissions and emails them.
const FORM_ORIGIN = "https://formspree.io";

export default defineConfig({
  site,
  output: "static",
  trailingSlash: "never",
  integrations: [sitemap({ filter: (page) => !page.endsWith("/404") })],
  build: { format: "file", inlineStylesheets: "auto" },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  fonts: [
    {
      name: "Figtree",
      cssVariable: "--font-figtree",
      provider: fontProviders.npm(),
      weights: ["400 700"],
      styles: ["normal"],
      subsets: ["latin"],
      fallbacks: ["ui-sans-serif", "system-ui", "sans-serif"],
    },
  ],
  security: {
    // Emitted as a <meta> CSP with SHA-256 hashes for every script and style Astro generates.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' ${FORM_ORIGIN}`,
        "frame-src https://www.google.com",
        `form-action 'self' ${FORM_ORIGIN}`,
        "base-uri 'self'",
        "object-src 'none'",
        "upgrade-insecure-requests",
      ],
    },
  },
  env: {
    schema: {
      // Formspree form ID (the part after /f/ in the form endpoint). Public by design.
      PUBLIC_FORMSPREE_ID: envField.string({ context: "client", access: "public" }),
    },
  },
  vite: { plugins: [tailwindcss()] },
});
