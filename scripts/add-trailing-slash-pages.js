const fs = require("node:fs");
const path = require("node:path");

/**
 * The static export writes /blogs as blogs.html, so GitHub Pages answers
 * /blogs but returns 404 for /blogs/. Copy each page to <route>/index.html so
 * links with a trailing slash work too. The canonical tag in the page still
 * points at the URL without the slash.
 */
const OUT_DIR = path.join(__dirname, "../out");
const SKIP = new Set(["index.html", "404.html", "_not-found.html"]);

function addIndexPages(dir) {
  let count = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "_next") count += addIndexPages(fullPath);
    } else if (entry.name.endsWith(".html") && !SKIP.has(entry.name)) {
      const routeDir = fullPath.slice(0, -".html".length);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.copyFileSync(fullPath, path.join(routeDir, "index.html"));
      count += 1;
    }
  }
  return count;
}

console.log(`Added ${addIndexPages(OUT_DIR)} trailing-slash pages`);
