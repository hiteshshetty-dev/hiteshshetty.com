import { readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Strip inline markdown so the text matches what rehype-slug sees in the
 * rendered heading: `code` -> code, [text](url) -> text, *em* / **strong** -> em / strong.
 */
function toPlainText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .trim();
}

/**
 * Build the table of contents for a blog post from its MDX source.
 *
 * Runs at build time only (static export). The ids come from github-slugger,
 * the same slugger rehype-slug uses for the heading ids in the rendered post,
 * so every entry links to a real heading. Headings inside fenced code blocks
 * are skipped.
 */
export function getBlogToc(slug: string): TocItem[] {
  const file = path.join(process.cwd(), "src/content/blogs", `${slug}.mdx`);
  const source = readFileSync(file, "utf8");
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  let inCodeFence = false;

  for (const line of source.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    const text = toPlainText(match[2]);
    // Slug every heading, so duplicate-heading suffixes (-1, -2) match rehype-slug.
    const id = slugger.slug(text);
    if (level === 2 || level === 3) {
      items.push({ id, text, level });
    }
  }

  return items;
}
