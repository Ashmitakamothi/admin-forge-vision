import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/cms")({
  head: () => ({
    meta: [
      { title: "CMS Pages — Amberon LMS Admin" },
      { name: "description", content: "Manage marketing and policy pages." },
    ],
  }),
  component: () => <PlaceholderPage title="CMS Pages" description="Manage marketing and policy pages." />,
});
