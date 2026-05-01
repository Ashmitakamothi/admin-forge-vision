import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/sub-admin")({
  head: () => ({
    meta: [
      { title: "Sub-Admin — Amberon LMS Admin" },
      { name: "description", content: "Manage admin roles and permissions." },
    ],
  }),
  component: () => <PlaceholderPage title="Sub-Admin" description="Manage admin roles and permissions." />,
});
