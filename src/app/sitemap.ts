import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://ibrahimdigital.studio";

  // Core static page routes
  const staticRoutes = ["", "/about", "/services", "/portfolio", "/skills", "/blog", "/contact"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic blog post routes
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
