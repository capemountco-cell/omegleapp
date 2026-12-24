import { createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/site/FaqList";
import { PageIntro, PillLinks, Section, SitePage, StartCta } from "@/components/site/SitePage";
import { ANSWER_PAGE_LIST, COMPARISON, WHY_FAQS, WHY_POINTS } from "@/data/siteContent";
import { BRAND, INDEPENDENCE_NOTE, breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const PATH = "/why-omegle-health";

export const Route = createFileRoute("/why-omegle-health")({
  head: () =>
    pageHead({
      title: `Free Omegle Alternative, No Sign-Up | ${BRAND}`,
      description:
        "Looking for a free Omegle alternative? Compare what you get: no account, no cap on chats, free filters and a camera blur you control. 18+.",
      path: PATH,
      schema: [
        faqSchema(WHY_FAQS),
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: `Why ${BRAND}`, path: PATH },
        ]),
      ],
    }),
  component: WhyPage,
});

function WhyPage() {
  return (
    <SitePage crumb={`Why ${BRAND}`}>
      <PageIntro title="A free Omegle alternative with no sign-up">
        Free video chat with someone new, no account, and full control over when you're seen.{" "}
        {INDEPENDENCE_NOTE}
      </PageIntro>
      <StartCta />
      <Section title="What you get">
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {WHY_POINTS.map((p) => (
            <div key={p.title}>
              <dt className="text-[16px] font-semibold tracking-tight">{p.title}</dt>
              <dd className="mt-1 text-[15px] leading-relaxed text-white/70">{p.text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title={`${BRAND} and typical random chat sites`}>
        <p className="text-[15px] leading-relaxed text-white/70">
          Random chat sites differ, so the right-hand column describes what is common, not any one
          service.
        </p>
        <table className="w-full table-fixed border-collapse text-left text-[14px] leading-snug">
          <thead>
            <tr className="border-b border-white/15 align-bottom text-white/85">
              <th scope="col" className="w-[28%] py-3 pr-3 font-semibold">
                Feature
              </th>
              <th scope="col" className="py-3 pr-3 font-semibold">
                {BRAND}
              </th>
              <th scope="col" className="py-3 font-semibold">
                Typical site
              </th>
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map((r) => (
              <tr key={r.feature} className="border-b border-white/[0.08] align-top">
                <th scope="row" className="py-3.5 pr-3 font-medium text-white/85">
                  {r.feature}
                </th>
                <td className="py-3.5 pr-3 text-white/85">{r.us}</td>
                <td className="py-3.5 text-white/60">{r.typical}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
      <FaqList faqs={WHY_FAQS} />
      <Section title="Good to know">
        <PillLinks
          links={[
            { to: "/how-it-works", label: "How it works" },
            ...ANSWER_PAGE_LIST.map((p) => ({ to: p.path, label: p.label })),
          ]}
        />
      </Section>
    </SitePage>
  );
}
