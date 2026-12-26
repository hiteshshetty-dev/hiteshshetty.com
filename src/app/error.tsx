"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-[70vh] bg-brand-beige"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-28">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-brand-navy md:text-6xl">
          Something went wrong
        </h1>
        <p className="mb-8 max-w-xl text-lg text-brand-navy">
          Try again, or go back to the home page.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <button
            type="button"
            onClick={reset}
            className="px-6 py-3 bg-brand-amber text-brand-charcoal font-medium rounded-lg hover:bg-brand-amber/90 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="font-medium text-brand-navy underline underline-offset-4"
          >
            Home page
          </Link>
        </div>
      </div>
    </main>
  );
}
