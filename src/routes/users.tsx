import { createFileRoute } from "@tanstack/react-router";
import { UsersPage as Page } from "@/components/admin/pages/UsersPage";

export const Route = createFileRoute("/users")({
  head: () => ({
    meta: [
      { title: "Users — Amberon LMS Admin" },
      { name: "description", content: "Manage learners and account access." },
    ],
  }),
  component: Page,
});
