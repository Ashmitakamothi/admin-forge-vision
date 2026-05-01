import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/components/admin/pages/DashboardPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — Amberon LMS Admin" },
      { name: "description", content: "Overview of platform performance, learners, courses, and revenue." },
    ],
  }),
  component: DashboardPage,
});
