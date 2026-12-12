import { ProtectedDashboardLayout } from "@/components/auth/protected-dashboard-layout";

export default function ResidentDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedDashboardLayout role="resident">
      {children}
    </ProtectedDashboardLayout>
  );
}
