import { createFileRoute } from "@tanstack/react-router";
import { CoursesPage as Page } from "@/components/admin/pages/CoursesPage";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Amberon LMS Admin" },
      { name: "description", content: "Create and manage courses." },
    ],
  }),
  component: Page,
});
