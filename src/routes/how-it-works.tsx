import { createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/site/FaqList";
import {
  PageIntro,
  PillLinks,
  Section,
  SitePage,
  StartCta,
  Steps,
} from "@/components/site/SitePage";
import { HOW_IT_WORKS_FAQS, HOW_IT_WORKS_STEPS } from "@/data/siteContent";
import { USE_CASES, useCasePath } from "@/data/useCases";
import { BRAND, breadcrumbSchema, faqSchema, howToSchema, pageHead } from "@/lib/seo";

const PATH = "/how-it-works";
const H1 = "How random video chat works";
const INTRO = `${BRAND} pairs you with another adult for a one-to-one video call in your browser. From opening the page to searching for a match takes six short steps.`;

export const Route = createFileRoute("/how-it-works")({
  head: () =>
    pageHead({
      title: `How Random Video Chat Works | ${BRAND}`,
      description:
        "How random video chat works, in six steps: allow your camera, set your filters, choose how visible you are, and meet someone new for free.",
      path: PATH,
      schema: [
        howToSchema(H1, INTRO, HOW_IT_WORKS_STEPS),
        faqSchema(HOW_IT_WORKS_FAQS),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "How it works", path: PATH },
        ]),
      ],
    }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <SitePage crumb="How it works">
      <PageIntro title={H1}>{INTRO}</PageIntro>
      <Steps steps={HOW_IT_WORKS_STEPS} />
      <StartCta />
      <FaqList faqs={HOW_IT_WORKS_FAQS} />
      <Section title="Ways to use it">
        <PillLinks links={USE_CASES.map((u) => ({ to: useCasePath(u.slug), label: u.label }))} />
      </Section>
    </SitePage>
  );
}
