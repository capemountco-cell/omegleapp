import type { AnswerPageData } from "@/data/siteContent";
import { ANSWER_PAGE_LIST } from "@/data/siteContent";
import { FaqList } from "./FaqList";
import { PageIntro, PillLinks, Section, SitePage, StartCta } from "./SitePage";

export function AnswerPage({ page }: { page: AnswerPageData }) {
  return (
    <SitePage crumb={page.label}>
      <PageIntro title={page.question}>{page.answer}</PageIntro>
      {page.sections.map((s) => (
        <Section key={s.heading} title={s.heading}>
          {s.body.map((p) => (
            <p key={p} className="text-[16px] leading-relaxed text-white/75">
              {p}
            </p>
          ))}
        </Section>
      ))}
      {page.sources && (
        <Section title="Sources">
          <ul className="space-y-2 text-[15px]">
            {page.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  rel="noopener"
                  className="text-white/75 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}
      <StartCta />
      <FaqList faqs={page.faqs} heading="Related questions" />
      <Section title="More answers">
        <PillLinks
          links={[
            ...ANSWER_PAGE_LIST.filter((p) => p.path !== page.path).map((p) => ({
              to: p.path,
              label: p.label,
            })),
            { to: "/how-it-works", label: "How it works" },
          ]}
        />
      </Section>
    </SitePage>
  );
}
