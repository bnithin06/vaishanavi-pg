"use client";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";

import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import {
  dashboardNavigation,
  getDashboardBasePath,
  isActiveNavigationPath,
} from "@/lib/dashboard/navigation";
import type { DashboardRole } from "@/lib/dashboard/types";

export function DashboardLayout({
  role,
  children,
}: {
  role: DashboardRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigation = dashboardNavigation[role];
  const basePath = getDashboardBasePath(role);

  const activeItem = useMemo(
    () =>
      navigation.find((item) =>
        isActiveNavigationPath(pathname, item.href, basePath),
      ),
    [basePath, navigation, pathname],
  );

  const activeHref = activeItem?.href ?? basePath;
  const title = activeItem?.label ?? "Dashboard";

  return (
    <div className="min-h-svh overflow-x-hidden bg-slate-50">
      <DashboardSidebar
        role={role}
        navigation={navigation}
        activeHref={activeHref}
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
      <div className="min-w-0 lg:pl-72">
        <DashboardHeader
          role={role}
          title={title}
          onMenuToggle={() => setIsMobileOpen(true)}
        />
        <DashboardContent>{children}</DashboardContent>
      </div>
    </div>
  );
}
