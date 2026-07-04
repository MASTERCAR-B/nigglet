import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/tjanster", "/paket", "/projekt", "/om-oss", "/kontakt", "/integritet", "/villkor"];
  return [
    ...routes.map((route) => ({ url: `${site.url}${route}`, lastModified: new Date(), changeFrequency: route === "" ? "weekly" as const : "monthly" as const })),
    ...projects.map((project) => ({ url: `${site.url}/projekt/${project.slug}`, lastModified: new Date(), changeFrequency: "monthly" as const })),
  ];
}
