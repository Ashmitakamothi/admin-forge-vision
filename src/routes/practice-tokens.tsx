import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/practice-tokens")({
  head: () => ({
    meta: [
      { title: "Practice Tokens — Amberon LMS Admin" },
      { name: "description", content: "Manage practice access tokens." },
    ],
  }),
  component: () => <PlaceholderPage title="Practice Tokens" description="Manage practice access tokens." />,
});
