const fs = require("node:fs");
const path = require("node:path");

/**
 * Writes /blogs/<slug>.md next to each post, a plain Markdown copy for AI
 * assistants, as https://llmstxt.org/ suggests. llms.txt and the post's
 * <link rel="alternate" type="text/markdown"> point here.
 */
const ROOT = path.join(__dirname, "..");
const SITE_URL = "https://hiteshshetty.com";
const posts = require("../src/data/blogs.json");

const attribute = (tag, name) =>
  tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? "";

/** Turn the JSX outside code blocks into Markdown. */
function cleanProse(text) {
  return text
    .replace(/^import .*\n/gm, "")
    .replace(/<Image\b[^>]*>/g, (tag) => {
      const src = attribute(tag, "src");
      return `![${attribute(tag, "alt")}](${src.startsWith("/") ? SITE_URL : ""}${src})`;
    })
    .replace(/<video\b[^>]*?(\/>|>[\s\S]*?<\/video>)/g, "")
    .replace(/^[ \t]*<\/?(div|p|span)\b[^>]*>[ \t]*$/gm, "")
    .replace(/(\]\()(\/[^)]*\))/g, `$1${SITE_URL}$2`)
    .replace(/\n{3,}/g, "\n\n");
}

for (const post of posts) {
  const source = fs.readFileSync(
    path.join(ROOT, "src/content/blogs", `${post.slug}.mdx`),
    "utf8",
  );
  // Odd parts are fenced code blocks, which stay exactly as written.
  const body = source
    .split(/(^```[\s\S]*?^```[ \t]*$)/m)
    .map((part, index) => (index % 2 ? part : cleanProse(part)))
    .join("")
    .trim();
  const updated = post.updated ? `, updated ${post.updated}` : "";
  const header = `# ${post.title}

> ${post.description}

By Hitesh Shetty. Published ${post.date}${updated}. Original: ${SITE_URL}/blogs/${post.slug}
`;
  fs.writeFileSync(
    path.join(ROOT, "out/blogs", `${post.slug}.md`),
    `${header}\n${body}\n`,
  );
}

console.log(`Added ${posts.length} Markdown copies of posts`);
