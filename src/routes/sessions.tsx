import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/sessions")({
  head: () => ({
    meta: [
      { title: "Sessions — Amberon LMS Admin" },
      { name: "description", content: "Manage video sessions and learning content." },
    ],
  }),
  component: () => <PlaceholderPage title="Sessions" description="Manage video sessions and learning content." />,
});
