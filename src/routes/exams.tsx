import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/exams")({
  head: () => ({
    meta: [
      { title: "Exams — Amberon LMS Admin" },
      { name: "description", content: "Configure exams and review attempts." },
    ],
  }),
  component: () => <PlaceholderPage title="Exams" description="Configure exams and review attempts." />,
});
