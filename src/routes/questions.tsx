import { createFileRoute } from "@tanstack/react-router";
import { QuestionsPage } from "@/components/admin/pages/QuestionsPage";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "Question Bank — Amberon LMS Admin" },
      { name: "description", content: "Manage exam questions and difficulty." },
    ],
  }),
  component: QuestionsPage,
});
