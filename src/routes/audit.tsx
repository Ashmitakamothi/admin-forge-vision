import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/audit")({
  head: () => ({
    meta: [
      { title: "Audit Logs — Amberon LMS Admin" },
      { name: "description", content: "Track admin actions across the platform." },
    ],
  }),
  component: () => <PlaceholderPage title="Audit Logs" description="Track admin actions across the platform." />,
});
