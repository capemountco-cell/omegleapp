import { createFileRoute } from "@tanstack/react-router";
import { VideoChatPage } from "@/components/chat/VideoChatPage";
import { HOME_FAQS } from "@/data/siteContent";
import { BRAND, faqSchema, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: `${BRAND}: Talk to Strangers on Live Video Chat`,
      description:
        "Omegle is back and live. Talk to strangers on free one-to-one video chat, right in your browser. No download, no account. 18+ only.",
      path: "/",
      schema: [faqSchema(HOME_FAQS)],
    }),
  component: Index,
});

function Index() {
  return <VideoChatPage />;
}
