// Public site address, used for canonical URLs, the sitemap and social previews
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://abtrims.com.bd"
).replace(/\/$/, "");

export const SITE_NAME = "AB Trims";

// JSON-LD goes into a <script> tag; escaping "<" keeps HTML in product text
// from closing the tag early
export const toJsonLd = (data: object) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
