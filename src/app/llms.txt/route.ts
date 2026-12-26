import achievementsData from "@/data/achievements.json";
import blogsData from "@/data/blogs.json";
import educationData from "@/data/education.json";
import experienceData from "@/data/experience.json";
import impactData from "@/data/impact.json";
import opensourceData from "@/data/opensource.json";
import profileData from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import recommendationsData from "@/data/recommendations.json";
import skillsData from "@/data/skills.json";
import workflowData from "@/data/workflow.json";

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

type ProjectLinks = {
  docs?: string;
  demo?: string;
  github?: string;
  npm?: string;
};

export async function GET() {
  const posts = blogsData.toSorted(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const roles = experienceData.flatMap((job) =>
    job.roles.map((role) =>
      [
        `- ${role.title}, ${job.company} (${role.period})`,
        ...role.achievements.map(
          (item) => `  - ${oneLine(item.replaceAll("**", ""))}`,
        ),
      ].join("\n"),
    ),
  );

  const results = impactData.map(
    (item) =>
      `- ${item.delta} ${item.title}: ${item.before.display} before, ${item.after.display} after. ${sentence(item.how)}`,
  );

  const workflow = `${sentence(workflowData.description)} It takes a feature from ${workflowData.start.toLowerCase()} to ${workflowData.end.toLowerCase()}, with human approval at every stage. Stages: ${workflowData.stages.join(", ")}. ${workflowData.results.map((item) => sentence(`${item.value} ${item.label}`)).join(" ")}`;

  const recommendations = recommendationsData.map(
    (item) =>
      `- "${oneLine(item.excerpt)}" ${item.recommenderName}, ${item.recommenderTitle}, ${item.recommenderCompany} (${item.relationship})`,
  );

  const awards = achievementsData.map(
    (item) => `- ${item.title} (${item.year}): ${sentence(item.description)}`,
  );

  const education = educationData.map(
    (item) =>
      `- ${item.degree} in ${item.field}, ${item.institution} (${item.period}), CGPA ${item.cgpa}/10`,
  );

  const skills = skillsData.categories.map(
    (category) =>
      `- ${category.name}: ${[...category.skills.map((skill) => skill.name), ...(category.more ?? [])].join(", ")}`,
  );

  const projects = projectsData.map((project) => {
    const links = ("links" in project ? project.links : {}) as ProjectLinks;
    const url =
      links.docs ??
      links.demo ??
      links.github ??
      links.npm ??
      `${SITE_URL}/projects#${project.uuid}`;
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

Measured results:

${results.join("\n")}

AI delivery workflow:

${workflow}

Experience:

${roles.join("\n")}

Skills:

${skills.join("\n")}

Recommendations from LinkedIn:

${recommendations.join("\n")}

Awards:

${awards.join("\n")}

Education:

${education.join("\n")}

## Pages

${link("Home", `${SITE_URL}/`, "About, experience, featured projects, skills, open source work, recommendations and achievements")}
${link("Projects", `${SITE_URL}/projects`, "All professional and personal projects")}
${link("Blog", `${SITE_URL}/blogs`, "All blog posts")}
${link("Resume (PDF)", `${SITE_URL}/documents/resume.pdf`)}

## Blog posts

Each link is a Markdown copy. Remove ".md" for the web page.

${posts.map((post) => link(post.title, `${SITE_URL}/blogs/${post.slug}.md`, `${post.description} (${post.date})`)).join("\n")}

## Projects

${projects.join("\n")}

## Open source contributions

${opensourceData.map((repo) => link(repo.name, repo.url, `${sentence(repo.role)} ${sentence(repo.description)} ${repo.stars ? `${repo.stars} GitHub stars.` : `${repo.weeklyDownloads} weekly npm downloads.`}`)).join("\n")}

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
