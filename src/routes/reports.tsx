import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Reports — Amberon LMS Admin" },
      { name: "description", content: "Generate exports across all modules." },
    ],
  }),
  component: () => <PlaceholderPage title="Reports" description="Generate exports across all modules." />,
});
