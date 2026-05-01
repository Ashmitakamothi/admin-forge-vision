import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Reward Claims — Amberon LMS Admin" },
      { name: "description", content: "Approve and pay out reward claims." },
    ],
  }),
  component: () => <PlaceholderPage title="Reward Claims" description="Approve and pay out reward claims." />,
});
