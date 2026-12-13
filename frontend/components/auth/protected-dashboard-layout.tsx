import { Suspense } from "react";

import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import {
  requireRole,
  type UserRole,
} from "@/services/authorization.service";

type ProtectedDashboardLayoutProps = Readonly<{
  role: UserRole;
  children: React.ReactNode;
}>;

export function ProtectedDashboardLayout({
  role,
  children,
}: ProtectedDashboardLayoutProps) {
  return (
    <Suspense fallback={<DashboardLoading />}>
      <ProtectedDashboard role={role}>{children}</ProtectedDashboard>
    </Suspense>
  );
}

async function ProtectedDashboard({
  role,
  children,
}: ProtectedDashboardLayoutProps) {
  const authorizedRole = await requireRole([role]);

  return (
    <DashboardLayout role={authorizedRole}>
      {children}
    </DashboardLayout>
  );
}

function DashboardLoading() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <p className="text-sm text-muted-foreground">Loading dashboard...</p>
    </main>
  );
}
