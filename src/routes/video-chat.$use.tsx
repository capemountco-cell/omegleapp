import { createFileRoute, notFound } from "@tanstack/react-router";
import { FaqList } from "@/components/site/FaqList";
import {
  PageIntro,
  PillLinks,
  Section,
  SitePage,
  StartCta,
  Steps,
} from "@/components/site/SitePage";
import { HOW_IT_WORKS_STEPS } from "@/data/siteContent";
import { USE_CASES, getUseCase, landingPath } from "@/data/useCases";
import { breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/video-chat/$use")({
  loader: ({ params }) => {
    const useCase = getUseCase(params.use);
    if (!useCase) throw notFound();
    return useCase;
  },
  head: ({ loaderData: u }) =>
    u
      ? pageHead({
          title: u.title,
          description: u.description,
          path: landingPath(u.slug),
          schema: [
            faqSchema(u.faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: u.label, path: landingPath(u.slug) },
            ]),
          ],
        })
      : {},
  component: UseCasePage,
});

function UseCasePage() {
  const u = Route.useLoaderData();
  return (
    <SitePage crumb={u.label}>
      <PageIntro title={u.h1}>{u.intro}</PageIntro>
      <StartCta />
      <Section title="Tips for a better chat">
        <ul className="space-y-3">
          {u.tips.map((t) => (
            <li key={t} className="flex gap-3 text-[16px] leading-relaxed text-white/75">
              <span
                aria-hidden
                className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-white/50"
              />
              {t}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Suggested settings">
        <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08] text-[15px]">
          {u.settings.map((s) => (
            <div key={s.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
              <dt className="text-white/60">{s.label}</dt>
              <dd className="text-white/90">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="How to start">
        <Steps steps={HOW_IT_WORKS_STEPS} />
      </Section>
      <FaqList faqs={u.faqs} />
      <Section title="More ways to chat">
        <PillLinks
          links={USE_CASES.filter((o) => o.slug !== u.slug).map((o) => ({
            to: landingPath(o.slug),
            label: o.label,
          }))}
        />
      </Section>
    </SitePage>
  );
}
