/**
 * Single source of truth for the brand. Swap these values to rebrand the site.
 * Everything else (footer, metadata, contact form, OG image) reads from here.
 */
export const BRAND = {
  /** Full legal-style name, used in metadata and the OG image. */
  name: "MONOLITH SYSTEMS",
  /** Short wordmark used in page titles. */
  wordmark: "MONOLITH",
  /** Optional public origin, e.g. https://example.com. Leave unset until you have a real domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL,
  email: "solutions@monolith.example",
  tagline: "Data Center & System Integration",
  description:
    "Monolith Systems is an enterprise systems integrator delivering end-to-end architecture, integration and 24/7 operation for hybrid cloud, core networking and mission-critical data centers.",
  /**
   * This is a demo, so search engines are told to stay away by default.
   * Set NEXT_PUBLIC_ALLOW_INDEXING=true on the real production domain.
   */
  indexable: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  copyrightYear: 2026,
} as const;
