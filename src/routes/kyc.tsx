import { createFileRoute } from "@tanstack/react-router";
import { KycPage as Page } from "@/components/admin/pages/KycPage";

export const Route = createFileRoute("/kyc")({
  head: () => ({
    meta: [
      { title: "KYC — Amberon LMS Admin" },
      { name: "description", content: "Review and approve identity verification." },
    ],
  }),
  component: Page,
});
