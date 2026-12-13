import {
  AnnouncementList,
  DashboardPageHeader,
  DashboardSection,
  DashboardStatGrid,
  DashboardTable,
  DetailList,
  QuickActions,
} from "@/components/dashboard/dashboard-ui";
import { residentDashboardData } from "@/lib/dashboard/data/resident";

export function ResidentDashboard() {
  return (
    <div className="space-y-6">
      <DashboardPageHeader
        title="Resident Dashboard"
        description="Your accommodation, payment and property updates."
      />

      <DashboardStatGrid stats={residentDashboardData.stats} />

      <div className="grid gap-6 xl:grid-cols-2">
        <DashboardSection
          title="My Accommodation Details"
          description="Current room allocation information."
        >
          <DetailList details={residentDashboardData.accommodation} />
        </DashboardSection>

        <DashboardSection
          title="Maintenance Request Quick Action"
          description="Report an issue in your room or shared facilities."
        >
          <QuickActions actions={[residentDashboardData.maintenanceAction]} />
        </DashboardSection>
      </div>

      <DashboardSection
        title="Recent Payment History"
        description="Your latest monthly rent payments."
      >
        <DashboardTable
          columns={residentDashboardData.paymentHistory.columns}
          rows={residentDashboardData.paymentHistory.rows}
        />
      </DashboardSection>

      <DashboardSection
        title="Announcements"
        description="Latest notices from Vaishanavi PG."
      >
        <AnnouncementList announcements={residentDashboardData.announcements} />
      </DashboardSection>
    </div>
  );
}
