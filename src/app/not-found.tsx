import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The page you're looking for doesn't exist. It might have been moved or deleted.",
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Page Not Found - Hitesh Shetty",
    description:
      "The page you're looking for doesn't exist. It might have been moved or deleted.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Page Not Found - Hitesh Shetty",
    description:
      "The page you're looking for doesn't exist. It might have been moved or deleted.",
  },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[70vh] bg-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-brand-navy md:text-6xl">
          This page doesn't exist
        </h1>
        <p className="mb-8 max-w-xl text-lg text-brand-navy">
          404. The link may be old, or the address has a typo.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link
            href="/"
            className="px-6 py-3 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors"
          >
            Home page
          </Link>
          <Link
            href="/projects"
            className="font-medium text-brand-navy underline underline-offset-4"
          >
            Projects
          </Link>
          <Link
            href="/blogs"
            className="font-medium text-brand-navy underline underline-offset-4"
          >
            Blog posts
          </Link>
        </div>
      </div>
    </main>
  );
}
