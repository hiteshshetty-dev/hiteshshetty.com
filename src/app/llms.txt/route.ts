import blogsData from "@/data/blogs.json";
import experienceData from "@/data/experience.json";
import opensourceData from "@/data/opensource.json";
import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";

export const dynamic = "force-static";

const SITE_URL = "https://hiteshshetty.com";

/**
 * /llms.txt — a Markdown summary of the site for AI assistants and crawlers,
 * following the llms.txt convention (https://llmstxt.org/): an H1 title, a
 * blockquote summary, free-form details, then H2 sections of links.
 *
 * Built at build time from the same JSON data the pages use, so it stays in
 * sync when posts or projects change.
 */

/** Keep generated text on one line inside list items. */
function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

/** End a fragment with exactly one full stop, so joined sentences never get "..". */
function sentence(value: string): string {
  return `${oneLine(value).replace(/[.\s]+$/, "")}.`;
}

function link(label: string, url: string, note?: string): string {
  return `- [${oneLine(label)}](${url})${note ? `: ${oneLine(note)}` : ""}`;
}

type ProjectLinks = { demo?: string; github?: string; npm?: string };

export async function GET() {
  const posts = [...blogsData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const roles = experienceData.flatMap((job) =>
    job.roles.map((role) => `- ${role.title}, ${job.company} (${role.period})`),
  );

  const skills = skillsData.categories.map(
    (category) =>
      `- ${category.name}: ${category.skills.map((s) => s.name).join(", ")}`,
  );

  const projects = projectsData.map((project) => {
    const links = ("links" in project ? project.links : {}) as ProjectLinks;
    const url =
      links.demo ?? links.github ?? links.npm ?? `${SITE_URL}/projects`;
    const kind = project.type === "professional" ? "Professional" : "Personal";
    return link(
      `${project.title}: ${project.subtitle}`,
      url,
      `${kind} project. ${sentence(project.description)} Tech: ${project.tech.join(", ")}.`,
    );
  });

  const body = `# ${profileData.name}

> ${oneLine(profileData.description)}

This is the personal website and blog of ${profileData.name}, a ${profileData.title} based in ${profileData.location}. ${oneLine(profileData.bio)}

Experience:

${roles.join("\n")}

Skills:

${skills.join("\n")}

## Pages

${link("Home", `${SITE_URL}/`, "About, experience, featured projects, skills, open source work, recommendations and achievements")}
${link("Projects", `${SITE_URL}/projects`, "All professional and personal projects")}
${link("Blog", `${SITE_URL}/blogs`, "All blog posts")}
${link("Resume (PDF)", `${SITE_URL}/documents/resume.pdf`)}

## Blog posts

${posts.map((post) => link(post.title, `${SITE_URL}/blogs/${post.slug}`, `${post.description} (${post.date})`)).join("\n")}

## Projects

${projects.join("\n")}

## Open source contributions

${opensourceData.map((repo) => link(repo.name, repo.url, `${sentence(repo.description)} ${sentence(repo.contributions)}`)).join("\n")}

## Contact and profiles

${link("Email", `mailto:${profileData.email}`)}
${link("GitHub", profileData.github)}
${link("LinkedIn", profileData.linkedin)}
${link("Medium", profileData.medium)}
${link("X", profileData.x)}

## Optional

${link("RSS feed", `${SITE_URL}/rss.xml`, "Blog posts as RSS 2.0")}
${link("Sitemap", `${SITE_URL}/sitemap.xml`)}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
