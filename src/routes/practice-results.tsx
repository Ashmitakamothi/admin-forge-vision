import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/practice-results")({
  head: () => ({
    meta: [
      { title: "Practice Results — Amberon LMS Admin" },
      { name: "description", content: "Review practice attempt results." },
    ],
  }),
  component: () => <PlaceholderPage title="Practice Results" description="Review practice attempt results." />,
});
