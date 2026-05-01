import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/emails")({
  head: () => ({
    meta: [
      { title: "Email Notifications — Amberon LMS Admin" },
      { name: "description", content: "Edit transactional email templates." },
    ],
  }),
  component: () => <PlaceholderPage title="Email Notifications" description="Edit transactional email templates." />,
});
