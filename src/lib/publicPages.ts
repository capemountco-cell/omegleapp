// Every indexable URL. The sitemap and llms.txt are both generated from this.
//
// There is no public user-generated content: guest sessions, matches, reports
// and wallets are private, so nothing from the database belongs here.
import { PT_PAGE } from "@/data/portuguese";
import { ANSWER_PAGE_LIST, CONTENT_UPDATED } from "@/data/siteContent";
import { USE_CASES, landingPath } from "@/data/useCases";
import { BRAND } from "@/lib/seo";

export interface PublicPage {
  path: string;
  label: string;
  summary: string;
  lastmod: string;
}

const lastmod = CONTENT_UPDATED;

export const PUBLIC_PAGES: PublicPage[] = [
  { path: "/", label: "Start a video chat", summary: "The app itself, plus a short FAQ.", lastmod },
  {
    path: "/how-it-works",
    label: "How it works",
    summary: "The six steps from opening the page to talking to someone, and how matching works.",
    lastmod,
  },
  {
    path: "/why-omegle-health",
    label: `Why ${BRAND}`,
    summary: "What is free, and how it compares with typical random chat sites.",
    lastmod,
  },
  {
    path: "/mic-check",
    label: "Mic test",
    summary: "A free tool to check microphone level and audio processing in the browser.",
    lastmod,
  },
  { path: PT_PAGE.path, label: PT_PAGE.label, summary: PT_PAGE.description, lastmod },
  ...ANSWER_PAGE_LIST.map((p) => ({
    path: p.path,
    label: p.label,
    summary: p.answer,
    lastmod,
  })),
  ...USE_CASES.map((u) => ({
    path: landingPath(u.slug),
    label: u.label,
    summary: u.description,
    lastmod,
  })),
];
