import { createFileRoute } from "@tanstack/react-router";
import { SessionsPage } from "@/components/admin/pages/SessionsPage";

export const Route = createFileRoute("/sessions")({
  head: () => ({
    meta: [
      { title: "Course Sessions — Amberon LMS Admin" },
      { name: "description", content: "Build your course curriculum with sections and lessons." },
    ],
  }),
  component: SessionsPage,
});
