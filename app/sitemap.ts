import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/courses",
    "/apply",
    "/talk",
    "/join",
    "/about",
    "/curriculum",
    "/faq",
    "/privacy",
    "/terms",
    "/refund",
    ...courses.map((course) => `/courses/${course.slug}`),
  ];

  return paths.map((path) => ({
    url: new URL(path || "/", site.url).toString(),
    lastModified: new Date("2026-10-01"),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
