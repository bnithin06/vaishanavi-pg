import {
  DashboardPageHeader,
  DashboardSection,
  DashboardStatGrid,
  DashboardTable,
  QuickActions,
} from "@/components/dashboard/dashboard-ui";
import { managerDashboardData } from "@/lib/dashboard/data/manager";

export function ManagerDashboard() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Manager Dashboard"
        description="Daily resident, payment and maintenance overview."
      />

      <DashboardStatGrid stats={managerDashboardData.stats} />

      <div className="grid gap-6 xl:grid-cols-2">
        <DashboardSection
          title="Recent Resident Activities"
          description="Latest updates from residents."
        >
          <DashboardTable
            columns={managerDashboardData.activities.columns}
            rows={managerDashboardData.activities.rows}
          />
        </DashboardSection>

        <DashboardSection
          title="Pending Payments"
          description="Rent payments that need follow-up."
        >
          <DashboardTable
            columns={managerDashboardData.pendingPayments.columns}
            rows={managerDashboardData.pendingPayments.rows}
          />
        </DashboardSection>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardSection
          title="Maintenance Requests"
          description="Open requests and current priority."
        >
          <DashboardTable
            columns={managerDashboardData.maintenance.columns}
            rows={managerDashboardData.maintenance.rows}
          />
        </DashboardSection>

        <DashboardSection
          title="Quick Actions"
          description="Common manager tasks."
        >
          <QuickActions actions={managerDashboardData.quickActions} />
        </DashboardSection>
      </div>
    </div>
  );
}
