import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

// Link-preview bots fetch the page to read its Open Graph tags, then the image.
// They are allowed even while the demo is noindex; search engines are kept out
// by the `noindex` meta tag and the catch-all rule below.
const PREVIEW_BOTS = [
  "Twitterbot",
  "Slackbot",
  "LinkedInBot",
  "facebookexternalhit",
  "WhatsApp",
  "Discordbot",
  "TelegramBot",
];

export default function robots(): MetadataRoute.Robots {
  if (!BRAND.indexable) {
    return {
      rules: [
        { userAgent: PREVIEW_BOTS, allow: "/" },
        { userAgent: "*", allow: "/opengraph-image", disallow: "/" },
      ],
    };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
  };
}
