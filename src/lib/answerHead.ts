import type { AnswerPageData } from "@/data/siteContent";
import { breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

/** Head for a brand-question page. The H1 question leads the FAQPage data. */
export const answerHead = (page: AnswerPageData) =>
  pageHead({
    title: page.title,
    description: page.description,
    path: page.path,
    type: "article",
    schema: [
      faqSchema([{ q: page.question, a: page.answer }, ...page.faqs]),
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: page.label, path: page.path },
      ]),
    ],
  });
