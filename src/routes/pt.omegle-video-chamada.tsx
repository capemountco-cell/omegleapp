import { createFileRoute } from "@tanstack/react-router";
import { FaqList } from "@/components/site/FaqList";
import { PageIntro, Section, SitePage, StartCta, Steps, TipList } from "@/components/site/SitePage";
import { PT_PAGE, VIDEO_CALL_ALTERNATES } from "@/data/portuguese";
import { breadcrumbSchema, faqSchema, pageHead } from "@/lib/seo";

const CRUMB = "Vídeo chamada";

export const Route = createFileRoute("/pt/omegle-video-chamada")({
  head: () =>
    pageHead({
      title: PT_PAGE.title,
      description: PT_PAGE.description,
      path: PT_PAGE.path,
      alternates: VIDEO_CALL_ALTERNATES,
      schema: [
        faqSchema(PT_PAGE.faqs),
        breadcrumbSchema([
          { name: "Início", path: "/" },
          { name: CRUMB, path: PT_PAGE.path },
        ]),
      ],
    }),
  component: PortuguesePage,
});

function PortuguesePage() {
  return (
    <SitePage crumb={CRUMB} home="Início" start="Começar">
      <PageIntro title={PT_PAGE.h1}>{PT_PAGE.intro}</PageIntro>
      <StartCta label="Começar a conversar" note="Grátis · Sem cadastro · Só para maiores de 18" />
      <Section title="Como funciona">
        <Steps steps={PT_PAGE.steps} />
      </Section>
      <Section title="Dicas para uma boa conversa">
        <TipList tips={PT_PAGE.tips} />
      </Section>
      <FaqList faqs={PT_PAGE.faqs} heading="Perguntas frequentes" />
    </SitePage>
  );
}
