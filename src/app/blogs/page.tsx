import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  HiArrowLeft,
  HiArrowRight,
  HiCalendar,
  HiExternalLink,
  HiRss,
} from "react-icons/hi";
import JsonLd from "@/components/ui/JsonLd";
import blogsData from "@/data/blogs.json";
import profileData from "@/data/profile.json";
import { formatBlogDate, getBlogCoverImage } from "@/lib/blog-utils";
import { generateBreadcrumbSchema } from "@/lib/structured-data";

const url = "https://hiteshshetty.com/blogs";
const title = "Blog Posts - Hitesh Shetty";
const description =
  "Posts by Hitesh Shetty on real engineering problems: CI speed, a MongoDB transaction that kept retrying, SEO, GitHub Pages and two-factor authentication.";

export const metadata: Metadata = {
  title: "Blog Posts",
  description,
  alternates: {
    canonical: url,
    types: {
      "application/rss+xml": [
        { url: "/rss.xml", title: "Hitesh Shetty's Blog" },
      ],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url,
    siteName: "Hitesh Shetty",
    title,
    description,
    images: [
      {
        url: "/images/og-image-blogs.jpg",
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image-blogs.jpg"],
    creator: "@hiteshshettydev",
    site: "@hiteshshettydev",
  },
};

export default function BlogsPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://hiteshshetty.com/" },
    { name: "Blogs" },
  ];

  return (
    <>
      <JsonLd data={generateBreadcrumbSchema(breadcrumbs)} />
      <main
        id="main-content"
        tabIndex={-1}
        className="min-h-screen bg-brand-beige"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-steel-dark mb-8 transition-colors"
          >
            <HiArrowLeft size={20} aria-hidden />
            <span>Back to Home</span>
          </Link>

          <div className="mb-10 md:mb-16">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h1 className="text-4xl md:text-6xl font-bold text-brand-navy font-sora">
                Blog posts
              </h1>
              <a
                href="/rss.xml"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe via RSS"
                title="Subscribe via RSS"
                data-umami-event="RSS Click"
                className="inline-flex items-center gap-2 flex-shrink-0 px-3 py-2 rounded-lg border border-brand-navy/15 text-brand-navy hover:border-brand-navy transition-colors"
              >
                <HiRss size={20} aria-hidden />
                <span className="hidden sm:inline text-sm font-medium">
                  RSS
                </span>
              </a>
            </div>
            <p className="text-lg text-brand-navy max-w-2xl">
              Notes from real problems: what broke, what I tried, and what fixed
              it. Also on Medium.
            </p>
          </div>

          <div className="space-y-6 mb-12">
            {blogsData.map((blog, index) => (
              <Link
                key={blog.slug}
                href={`/blogs/${blog.slug}`}
                className="group block bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-brand-navy/10 hover:border-brand-amber/50 [will-change:transform,box-shadow]"
                data-umami-event="Blog Click"
                data-umami-event-blog-title={blog.title}
              >
                <div className="flex flex-col md:flex-row">
                  <div className="relative w-full md:w-96 h-64 md:h-auto md:min-h-[280px] flex-shrink-0 bg-brand-navy/5 flex items-center justify-center">
                    <Image
                      src={getBlogCoverImage(blog.slug)}
                      alt={blog.title}
                      fill
                      className="object-contain p-4"
                      sizes="(max-width: 768px) 100vw, 384px"
                      preload={index === 0}
                      fetchPriority={index === 0 ? "high" : "low"}
                    />
                  </div>

                  <div className="flex-1 p-6 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-brand-steel-dark text-sm mb-3">
                      <HiCalendar size={16} aria-hidden />
                      <time dateTime={blog.date}>
                        {formatBlogDate(blog.date)}
                      </time>
                    </div>

                    <h2 className="text-2xl font-bold text-brand-navy font-sora mb-3 group-hover:text-brand-steel-dark transition-colors">
                      {blog.title}
                    </h2>

                    <p className="text-brand-navy leading-relaxed mb-4">
                      {blog.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {blog.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-brand-navy/5 text-brand-navy text-sm rounded-md font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div
                      className="flex items-center gap-2 text-brand-steel-dark font-medium self-start"
                      data-hover-sound="rise"
                    >
                      <span>Read post</span>
                      <HiArrowRight
                        aria-hidden
                        className="group-hover:translate-x-1 transition-transform [will-change:transform]"
                        size={18}
                      />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center">
            <a
              href={profileData.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 bg-brand-navy text-brand-beige font-medium rounded-lg hover:bg-brand-navy/90 transition-colors shadow-lg"
            >
              All posts on Medium
              <HiExternalLink size={20} aria-hidden />
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
