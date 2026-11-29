import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-metadata";
import { getProjects } from "@/lib/projects-db";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = ["", "/about", "/contact", "/projects", "/projects/opensource", "/projects/school"];
  let projects: { id: number }[] = [];
  try { projects = await getProjects(); } catch (error) { console.error("Unable to load projects for sitemap", error); }
  return [
    ...routes.map((route) => ({ url: `${SITE_URL}${route}`, changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 })),
    ...projects.map((project) => ({ url: `${SITE_URL}/projects/${project.id}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
