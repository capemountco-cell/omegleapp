import { createFileRoute } from "@tanstack/react-router";
import { VideoChatPage } from "@/components/chat/VideoChatPage";
import { HOME_FAQS } from "@/data/siteContent";
import { BRAND, faqSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: `Free Random Video Chat, No Sign-Up | ${BRAND}`,
      description:
        "Free random video chat for adults. Meet someone new face to face in your browser, with no account and a camera blur for privacy. 18+ only.",
      path: "/",
      schema: [faqSchema(HOME_FAQS)],
    }),
  component: Index,
});

function Index() {
  return <VideoChatPage />;
}
