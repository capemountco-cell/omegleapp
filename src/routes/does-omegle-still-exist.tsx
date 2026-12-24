import { createFileRoute } from "@tanstack/react-router";
import { AnswerPage } from "@/components/site/AnswerPage";
import { ANSWER_PAGES } from "@/data/siteContent";
import { answerHead } from "@/lib/answerHead";

const page = ANSWER_PAGES.stillExist;

export const Route = createFileRoute("/does-omegle-still-exist")({
  head: () => answerHead(page),
  component: () => <AnswerPage page={page} />,
});
