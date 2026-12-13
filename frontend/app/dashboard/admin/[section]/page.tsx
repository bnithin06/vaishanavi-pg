import { notFound } from "next/navigation";

import { DashboardSectionPlaceholder } from "@/components/dashboard/dashboard-section-placeholder";
import {
  dashboardNavigation,
  getDashboardBasePath,
  getDashboardNavigationItem,
} from "@/lib/dashboard/navigation";

export function generateStaticParams() {
  const basePath = getDashboardBasePath("admin");

  return dashboardNavigation.admin
    .filter((item) => item.href !== basePath)
    .map((item) => ({
      section: item.href.split("/").pop()!,
    }));
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = getDashboardNavigationItem("admin", section);

  if (!item) {
    notFound();
  }

  return <DashboardSectionPlaceholder title={item.label} />;
}
