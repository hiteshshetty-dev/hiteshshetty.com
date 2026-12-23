import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OpenGraphImage, { OG_PAGES } from "@/components/ui/open-graph-image";

interface Props {
  params: Promise<{ page: string }>;
}

export const metadata: Metadata = { robots: "noindex, nofollow" };

export function generateStaticParams() {
  return Object.keys(OG_PAGES).map((page) => ({ page }));
}

export const dynamicParams = false;

/** Screenshot #og-image-preview to public/images/<file>. */
export default async function PageOGImage({ params }: Props) {
  const { page } = await params;
  if (!(page in OG_PAGES)) notFound();
  return (
    <OpenGraphImage
      headline={OG_PAGES[page as keyof typeof OG_PAGES].headline}
    />
  );
}
