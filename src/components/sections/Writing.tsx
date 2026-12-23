import Image from "next/image";
import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import SectionHeader from "@/components/ui/SectionHeader";
import blogsData from "@/data/blogs.json";
import { formatBlogDate, getBlogCoverImage } from "@/lib/blog-utils";

export default function Writing() {
  const posts = blogsData.filter((post) => post.featured);

  return (
    <section
      id="writing"
      data-testid="writing-section"
      className="bg-brand-beige py-12 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Writing"
          description="Notes from real problems: what broke, what I tried, and what fixed it."
          action={
            <Link
              href="/blogs"
              data-hover-sound="thup"
              data-testid="writing-view-all-link"
              className="group inline-flex items-center gap-2 rounded-lg border border-brand-navy/20 px-5 py-2.5 font-medium text-brand-navy transition-colors hover:border-brand-navy hover:bg-white"
            >
              All posts
              <HiArrowRight
                size={18}
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          }
        />

        <div className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              data-umami-event="Blog Click"
              data-umami-event-blog-title={post.title}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-brand-navy/10 bg-white transition-shadow duration-300 hover:border-brand-amber/50 hover:shadow-lg ${
                // Two columns would leave the third card alone on its row.
                index === 2 ? "md:max-lg:hidden" : ""
              }`}
            >
              <div className="relative hidden aspect-video border-b md:block border-brand-navy/10">
                <Image
                  src={getBlogCoverImage(post.slug)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="mb-4 flex-1 text-lg font-bold leading-snug text-brand-navy transition-colors group-hover:text-brand-steel-dark">
                  {post.title}
                </h3>
                <p className="text-sm text-brand-steel-dark">
                  <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
                  {" · "}
                  {post.readingTime}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
