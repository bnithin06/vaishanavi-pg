import { ProtectedDashboardLayout } from "@/components/auth/protected-dashboard-layout";

export default function ManagerDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedDashboardLayout role="manager">
      {children}
    </ProtectedDashboardLayout>
  );
}
