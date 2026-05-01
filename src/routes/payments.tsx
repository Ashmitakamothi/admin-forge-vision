import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/admin/pages/PlaceholderPage";

export const Route = createFileRoute("/payments")({
  head: () => ({
    meta: [
      { title: "Payments — Amberon LMS Admin" },
      { name: "description", content: "Track payments, invoices, and refunds." },
    ],
  }),
  component: () => <PlaceholderPage title="Payments" description="Track payments, invoices, and refunds." />,
});
