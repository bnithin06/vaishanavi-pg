import { Card, CardContent } from "@/components/ui/card";

import { DashboardPageHeader } from "@/components/dashboard/dashboard-ui";

export function DashboardSectionPlaceholder({ title }: { title: string }) {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title={title}
        description="Static section preview for the role-based dashboard."
      />
      <Card className="border-slate-200/80 shadow-sm">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            This navigation destination is ready for future Supabase data and
            management actions. No database data is loaded on this page.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
