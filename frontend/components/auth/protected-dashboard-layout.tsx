import { Suspense } from "react";

import { LogoutButton } from "@/components/auth/logout-button";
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
  await requireRole([role]);

  return (
    <main className="min-h-svh p-6">
      <div className="mx-auto flex max-w-5xl justify-end">
        <LogoutButton />
      </div>
      {children}
    </main>
  );
}

function DashboardLoading() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <p className="text-sm text-muted-foreground">Loading dashboard...</p>
    </main>
  );
}
