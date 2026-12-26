import { describe, expect, it } from "vitest";
import { ANSWER_PAGE_LIST } from "@/data/siteContent";
import { PT_PAGE } from "@/data/portuguese";
import { USE_CASES } from "@/data/useCases";
import { PUBLIC_PAGES } from "@/lib/publicPages";
import { jsonLd } from "@/lib/seo";

const pages = [...ANSWER_PAGE_LIST, ...USE_CASES, PT_PAGE];

describe("SEO content", () => {
  it.each(pages.map((p) => [p.title, p.description]))("%s fits search limits", (title, desc) => {
    expect(title.length).toBeLessThan(60);
    expect(desc.length).toBeLessThan(155);
  });

  it("has unique titles, descriptions and paths", () => {
    expect(new Set(pages.map((p) => p.title)).size).toBe(pages.length);
    expect(new Set(pages.map((p) => p.description)).size).toBe(pages.length);
    expect(new Set(PUBLIC_PAGES.map((p) => p.path)).size).toBe(PUBLIC_PAGES.length);
  });

  it("cannot break out of the JSON-LD script tag", () => {
    expect(jsonLd({ name: "</script>" }).children).not.toContain("</script>");
  });
});
