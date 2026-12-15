import { identity, socials, nav } from "@/site.config";
import { getAllNotes } from "@/lib/notes";

// Serves /llms.txt — the emerging convention (llmstxt.org) that gives LLMs and
// AI answer engines a clean, link-mapped overview of the site so they can read
// and cite it accurately (GEO/AEO). Rebuilt hourly so new notes appear.
export const revalidate = 3600;

export function GET() {
  const base = identity.siteUrl;
  const notes = getAllNotes();

  const lines: string[] = [
    `# ${identity.name}`,
    "",
    `> ${identity.tagline} ${identity.roles.join(", ")}.`,
    "",
    `${identity.name} is a machine learning engineer working on ${identity.domains}. ` +
      `This site is a personal workshop of projects, technical writing, and researcher-grade paper notes.`,
    "",
    "## Paper notes (summaries)",
    "",
    "In-depth, easy-to-understand reconstructions of key papers across ML, systems, inference, computer vision, and robotics:",
    "",
    ...notes.map(
      (n) =>
        `- [${n.title}](${base}/notes/${n.slug})${n.summary ? `: ${n.summary}` : ""}`,
    ),
    "",
    "## Site",
    "",
    `- [Home](${base}): overview, projects, milestones, and timeline`,
    `- [Notes index](${base}/notes): all paper notes`,
    ...nav
      .filter((s) => !s.href)
      .map((s) => `- [${s.label}](${base}/#${s.id})`),
    "",
    "## Writing & profiles",
    "",
    `- [GitHub](${socials.github})`,
    `- [LinkedIn](${socials.linkedin})`,
    `- [Google Scholar](${socials.scholar})`,
    `- [dev.to](${socials.devtoUrl})`,
    `- [Substack](${socials.substackUrl})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
