import type { MetadataRoute } from "next";
import { fetchServices } from "@/lib/api-services";
import { fetchPrograms } from "@/lib/api-programs";
import { fetchSpecialists } from "@/lib/api-specialists";
import { fetchNews } from "@/lib/api-news";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Статические страницы
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/programs",
    "/specialists",
    "/gallery",
    "/reviews",
    "/faq",
    "/news",
    "/contacts",
    "/privacy",
    "/consent",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Динамические страницы
  const [services, programs, specialists, news] = await Promise.all([
    fetchServices(),
    fetchPrograms(),
    fetchSpecialists(),
    fetchNews(),
  ]);

  const serviceRoutes = services.map((item) => ({
    url: `${BASE_URL}/services/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const programRoutes = programs.map((item) => ({
    url: `${BASE_URL}/programs/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const specialistRoutes = specialists.map((item) => ({
    url: `${BASE_URL}/specialists/${item.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const newsRoutes = news.map((item) => ({
    url: `${BASE_URL}/news/${item.slug}`,
    lastModified: item.published_at ? new Date(item.published_at) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...programRoutes,
    ...specialistRoutes,
    ...newsRoutes,
  ];
}