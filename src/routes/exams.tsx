import { createFileRoute } from "@tanstack/react-router";
import { ExamsPage } from "@/components/admin/pages/ExamsPage";

export const Route = createFileRoute("/exams")({
  head: () => ({
    meta: [
      { title: "Exams — Amberon LMS Admin" },
      { name: "description", content: "Configure exams and review attempts." },
    ],
  }),
  component: ExamsPage,
});
