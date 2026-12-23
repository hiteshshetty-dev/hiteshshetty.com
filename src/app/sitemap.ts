import type { MetadataRoute } from "next";
import blogsData from "@/data/blogs.json";
import { getBlogModifiedDate } from "@/lib/blog-utils";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://hiteshshetty.com";

  const blogPages = blogsData.map((blog) => ({
    url: `${baseUrl}/blogs/${blog.slug}`,
    lastModified: new Date(getBlogModifiedDate(blog)),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Home and projects have no recorded change date, so none is claimed.
  const latestPost = blogsData
    .map(getBlogModifiedDate)
    .toSorted((a, b) => b.localeCompare(a))[0];

  return [
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date(latestPost),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...blogPages,
  ];
}
