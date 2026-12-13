import {
  DashboardPageHeader,
  DashboardSection,
  DashboardStatGrid,
  DashboardTable,
  OccupancyOverview,
  QuickActions,
} from "@/components/dashboard/dashboard-ui";
import { adminDashboardData } from "@/lib/dashboard/data/admin";

export function AdminDashboard() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Admin Dashboard"
        description="Overview of residents, rooms, payments and property activity."
      />

      <DashboardStatGrid stats={adminDashboardData.stats} />

      <div className="grid gap-6 xl:grid-cols-2">
        <DashboardSection
          title="Recent Resident Registrations"
          description="Latest residents added to the property."
        >
          <DashboardTable
            columns={adminDashboardData.registrations.columns}
            rows={adminDashboardData.registrations.rows}
          />
        </DashboardSection>

        <DashboardSection
          title="Recent Payments"
          description="Latest rent transactions received."
        >
          <DashboardTable
            columns={adminDashboardData.payments.columns}
            rows={adminDashboardData.payments.rows}
          />
        </DashboardSection>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <DashboardSection
          title="Room Occupancy Overview"
          description="Current room and bed utilization."
        >
          <OccupancyOverview items={adminDashboardData.occupancy} />
        </DashboardSection>

        <DashboardSection
          title="Quick Actions"
          description="Frequently used admin tasks."
        >
          <QuickActions actions={adminDashboardData.quickActions} />
        </DashboardSection>
      </div>
    </div>
  );
}
