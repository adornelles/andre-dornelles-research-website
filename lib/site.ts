const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
export const BASE_PATH = configuredBasePath
  ? `/${configuredBasePath.replace(/^\/+|\/+$/g, "")}`
  : "";

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const SITE_URL = (
  configuredSiteUrl || `http://localhost:3000${BASE_PATH}`
).replace(/\/$/, "");

export function withBasePath(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}` || "/";
}

export const WORK_PATH = "/work/food-systems-transformation-archetypes";
export const WORK_URL = `${SITE_URL}${WORK_PATH}`;
export const BRIDGING_WORK_PATH =
  "/work/undesirable-resilience-bridging-concept";
export const BRIDGING_WORK_URL = `${SITE_URL}${BRIDGING_WORK_PATH}`;
export const CV_PATH = withBasePath("/Andre-Zuanazzi-Dornelles-CV-2026.pdf");
export const HERO_IMAGE_PATH = withBasePath("/hero-theme2-v2.png");
export const OG_IMAGE_URL = `${SITE_URL}/og.png`;
