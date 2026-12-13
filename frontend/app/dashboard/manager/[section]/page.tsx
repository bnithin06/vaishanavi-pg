import { notFound } from "next/navigation";

import { DashboardSectionPlaceholder } from "@/components/dashboard/dashboard-section-placeholder";
import {
  dashboardNavigation,
  getDashboardBasePath,
  getDashboardNavigationItem,
} from "@/lib/dashboard/navigation";

export function generateStaticParams() {
  const basePath = getDashboardBasePath("manager");

  return dashboardNavigation.manager
    .filter((item) => item.href !== basePath)
    .map((item) => ({
      section: item.href.split("/").pop()!,
    }));
}

export default async function ManagerSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = getDashboardNavigationItem("manager", section);

  if (!item) {
    notFound();
  }

  return <DashboardSectionPlaceholder title={item.label} />;
}
