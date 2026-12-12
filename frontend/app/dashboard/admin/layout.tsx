import { ProtectedDashboardLayout } from "@/components/auth/protected-dashboard-layout";

export default function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ProtectedDashboardLayout role="admin">
      {children}
    </ProtectedDashboardLayout>
  );
}
