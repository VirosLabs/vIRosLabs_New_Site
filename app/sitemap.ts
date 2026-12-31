import type { MetadataRoute } from "next";
import { SITE_URL } from "./site-config";
import { APP_ROUTES } from "./routes";

export default function sitemap(): MetadataRoute.Sitemap {
  return APP_ROUTES.map((route) => ({
    url: new URL(route.path, SITE_URL).toString(),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
