import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      { title: "Settings — Amberon LMS Admin" },
      { name: "description", content: "Platform-wide configuration." },
    ],
  }),
  component: () => <PlaceholderPage title="Settings" description="Platform-wide configuration." />,
});
