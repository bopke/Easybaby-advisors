import type { MetadataRoute } from "next";

// Production: everything may be crawled.
//
// Staging: nothing may be indexed. Every response carries
// `X-Robots-Tag: noindex, nofollow` (next.config.ts + scripts/staging-headers.mjs)
// and a robots meta tag. Crawlers known to honour that must still be allowed
// in — if robots.txt blocked them they'd never see the noindex and could index
// bare URLs found via links. Every other crawler is blocked here outright.
const NOINDEX_AWARE = ["Googlebot", "Bingbot", "YandexBot", "Applebot"];

export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_APP_ENV !== "staging") {
    return { rules: { userAgent: "*", allow: "/" } };
  }
  return {
    rules: [
      { userAgent: NOINDEX_AWARE, allow: "/" },
      { userAgent: "*", disallow: "/" },
    ],
  };
}
