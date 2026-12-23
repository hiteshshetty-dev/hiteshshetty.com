import path from "node:path";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";

const nextConfig: NextConfig = {
  output: "export",
  // page.dev.tsx routes (the OG image generator) exist only under `next dev`,
  // so they are never published.
  pageExtensions: [
    ...(process.env.NODE_ENV === "development" ? ["dev.tsx"] : []),
    "js",
    "jsx",
    "md",
    "mdx",
    "ts",
    "tsx",
  ],
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    optimizePackageImports: ["react-icons"],
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [],
    rehypePlugins: [
      // Heading ids for the table of contents (see src/lib/blog-toc.ts).
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: "dark-plus",
          keepBackground: false,
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
