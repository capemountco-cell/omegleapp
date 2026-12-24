import { createFileRoute } from "@tanstack/react-router";
import { ANSWER_PAGE_LIST, HOME_FAQS, WHY_POINTS } from "@/data/siteContent";
import { PUBLIC_PAGES } from "@/lib/publicPages";
import { BRAND, INDEPENDENCE_NOTE, SITE_DESCRIPTION, absoluteUrl } from "@/lib/seo";

const body = () =>
  [
    `# ${BRAND}`,
    `> ${SITE_DESCRIPTION}`,
    INDEPENDENCE_NOTE,
    "## Key features",
    WHY_POINTS.map((p) => `- ${p.title}: ${p.text}`).join("\n"),
    "## Pages",
    PUBLIC_PAGES.map((p) => `- [${p.label}](${absoluteUrl(p.path)}): ${p.summary}`).join("\n"),
    "## FAQ",
    [...HOME_FAQS, ...ANSWER_PAGE_LIST.map((p) => ({ q: p.question, a: p.answer }))]
      .map((f) => `### ${f.q}\n${f.a}`)
      .join("\n\n"),
  ].join("\n\n") + "\n";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: () =>
        new Response(body(), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        }),
    },
  },
});
