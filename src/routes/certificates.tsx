import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — Amberon LMS Admin" },
      { name: "description", content: "Issue, revoke, and verify certificates." },
    ],
  }),
  component: () => <PlaceholderPage title="Certificates" description="Issue, revoke, and verify certificates." />,
});
