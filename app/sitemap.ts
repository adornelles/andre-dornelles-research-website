import type { MetadataRoute } from "next";
import { BRIDGING_WORK_URL, SITE_URL, WORK_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    {
      url: WORK_URL,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: BRIDGING_WORK_URL,
      changeFrequency: "yearly",
      priority: 0.8,
    },
  ];
}
