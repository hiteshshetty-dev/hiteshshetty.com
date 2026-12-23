import type { Metadata } from "next";
import Link from "next/link";
import { HiHome } from "react-icons/hi";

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
      className="min-h-[70vh] py-16 flex items-center justify-center bg-gradient-to-br from-brand-beige to-white"
    >
      <div className="text-center px-4 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-brand-navy font-sora mb-4">
            404
          </h1>
          <div className="w-24 h-1 bg-brand-amber mx-auto mb-8"></div>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-brand-navy font-sora mb-4">
          Page Not Found
        </h2>

        <p className="text-lg text-brand-navy mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. It might have been
          moved or deleted.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors shadow-lg"
          >
            <HiHome size={20} aria-hidden />
            Go to Homepage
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

        <div className="mt-12 flex justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-navy"></div>
          <div className="w-2 h-2 rounded-full bg-brand-steel"></div>
          <div className="w-2 h-2 rounded-full bg-brand-amber"></div>
          <div className="w-2 h-2 rounded-full bg-brand-rust"></div>
        </div>
      </div>
    </main>
  );
}
