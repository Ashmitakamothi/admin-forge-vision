import { AdminLayout } from "@/components/admin/AdminLayout";
import { PageHeader } from "@/components/admin/PageHeader";
import { DataCard } from "@/components/admin/DataTable";
import { Construction } from "lucide-react";

export function PlaceholderPage({ title, description }: { title: string; description?: string }) {
  return (
    <AdminLayout>
      <PageHeader title={title} description={description} breadcrumbs={[{ label: title }]} />
      <DataCard>
        <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold-deep">
            <Construction className="h-5 w-5" />
          </div>
          <h3 className="text-base font-semibold">Module ready to be wired</h3>
          <p className="mt-1.5 max-w-sm text-sm text-muted-foreground">
            This module follows the same data table, filter, and toolbar pattern. Hook it up to your API to populate real records.
          </p>
        </div>
      </DataCard>
    </AdminLayout>
  );
}
