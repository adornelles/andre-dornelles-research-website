const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (configuredSiteUrl || "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const WORK_PATH = "/work/food-systems-transformation-archetypes";
