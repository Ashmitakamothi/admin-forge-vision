import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/questions")({
  head: () => ({
    meta: [
      { title: "Question Bank — Amberon LMS Admin" },
      { name: "description", content: "Manage exam questions and difficulty." },
    ],
  }),
  component: () => <PlaceholderPage title="Question Bank" description="Manage exam questions and difficulty." />,
});
