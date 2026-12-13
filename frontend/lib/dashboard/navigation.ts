import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BedDouble,
  CreditCard,
  DoorOpen,
  LayoutDashboard,
  Megaphone,
  Settings,
  UserCog,
  UserRound,
  Users,
  Wrench,
} from "lucide-react";

import type { DashboardRole } from "@/lib/dashboard/types";

export type DashboardNavigationItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const dashboardRoleLabels: Record<DashboardRole, string> = {
  admin: "Admin",
  manager: "Manager",
  resident: "Resident",
};

export const dashboardNavigation: Record<
  DashboardRole,
  readonly DashboardNavigationItem[]
> = {
  admin: [
    {
      label: "Dashboard",
      href: "/dashboard/admin",
      icon: LayoutDashboard,
    },
    {
      label: "Residents",
      href: "/dashboard/admin/residents",
      icon: Users,
    },
    {
      label: "Rooms",
      href: "/dashboard/admin/rooms",
      icon: DoorOpen,
    },
    {
      label: "Managers",
      href: "/dashboard/admin/managers",
      icon: UserCog,
    },
    {
      label: "Payments",
      href: "/dashboard/admin/payments",
      icon: CreditCard,
    },
    {
      label: "Reports",
      href: "/dashboard/admin/reports",
      icon: BarChart3,
    },
    {
      label: "Settings",
      href: "/dashboard/admin/settings",
      icon: Settings,
    },
  ],
  manager: [
    {
      label: "Dashboard",
      href: "/dashboard/manager",
      icon: LayoutDashboard,
    },
    {
      label: "Residents",
      href: "/dashboard/manager/residents",
      icon: Users,
    },
    {
      label: "Rooms",
      href: "/dashboard/manager/rooms",
      icon: DoorOpen,
    },
    {
      label: "Payments",
      href: "/dashboard/manager/payments",
      icon: CreditCard,
    },
    {
      label: "Maintenance",
      href: "/dashboard/manager/maintenance",
      icon: Wrench,
    },
    {
      label: "Announcements",
      href: "/dashboard/manager/announcements",
      icon: Megaphone,
    },
  ],
  resident: [
    {
      label: "Dashboard",
      href: "/dashboard/resident",
      icon: LayoutDashboard,
    },
    {
      label: "My Room",
      href: "/dashboard/resident/my-room",
      icon: BedDouble,
    },
    {
      label: "My Payments",
      href: "/dashboard/resident/my-payments",
      icon: CreditCard,
    },
    {
      label: "Maintenance Requests",
      href: "/dashboard/resident/maintenance-requests",
      icon: Wrench,
    },
    {
      label: "Announcements",
      href: "/dashboard/resident/announcements",
      icon: Megaphone,
    },
    {
      label: "My Profile",
      href: "/dashboard/resident/my-profile",
      icon: UserRound,
    },
  ],
};

export function getDashboardBasePath(role: DashboardRole): string {
  return `/dashboard/${role}`;
}

export function getDashboardNavigationItem(
  role: DashboardRole,
  section: string,
) {
  const basePath = getDashboardBasePath(role);
  return dashboardNavigation[role].find(
    (item) => item.href === `${basePath}/${section}`,
  );
}

export function isActiveNavigationPath(
  pathname: string,
  href: string,
  basePath: string,
): boolean {
  if (pathname === href) {
    return true;
  }

  if (href === basePath) {
    return false;
  }

  return pathname.startsWith(`${href}/`);
}
