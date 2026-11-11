import type { MetadataRoute } from "next";

import { cursos } from "@/content/cursos";
import { site } from "@/content/site";

export const dynamic = "force-static";

const staticRoutes: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1, changeFrequency: "monthly" },
  { path: "/cursos", priority: 0.9, changeFrequency: "monthly" },
  { path: "/sobre", priority: 0.7, changeFrequency: "yearly" },
  { path: "/professores", priority: 0.7, changeFrequency: "yearly" },
  { path: "/contato", priority: 0.8, changeFrequency: "yearly" },
  { path: "/privacidade", priority: 0.2, changeFrequency: "yearly" },
];

function toUrl(path: string): string {
  return path === "/" ? `${site.url}/` : `${site.url}${path}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-11");

  return [
    ...staticRoutes.map((route) => ({
      url: toUrl(route.path),
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...cursos.map((curso) => ({
      url: toUrl(`/cursos/${curso.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
