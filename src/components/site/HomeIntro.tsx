import { PT_PAGE } from "@/data/portuguese";
import { landingPath } from "@/data/useCases";
import { PillLinks, Section } from "./SitePage";

/** Short crawlable introduction under the home screen. */
export function HomeIntro() {
  return (
    <Section title="Omegle live video chat">
      <p className="text-[16px] leading-relaxed text-white/75">
        Omegle is live again. Talk to strangers in a free online video call, one person at a time.
        There is nothing to download and no account to create: tap Start Chatting, choose who you
        want to meet, and skip whenever you like.
      </p>
      <PillLinks
        links={[
          { to: landingPath("with-strangers"), label: "Tips for talking to strangers" },
          { to: landingPath("free-online-video-call"), label: "Omegle video call" },
          { to: "/how-it-works", label: "How it works" },
          { to: PT_PAGE.path, label: PT_PAGE.label },
        ]}
      />
    </Section>
  );
}
