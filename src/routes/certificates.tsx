import { createFileRoute } from "@tanstack/react-router";
import { CertificatesPage } from "@/components/admin/pages/CertificatesPage";

export const Route = createFileRoute("/certificates")({
  head: () => ({
    meta: [
      { title: "Certificates — Amberon LMS Admin" },
      { name: "description", content: "Issue, verify, and revoke course certificates with full audit trail." },
    ],
  }),
  component: CertificatesPage,
});
