import type {
  DashboardAnnouncement,
  DashboardDetail,
  DashboardQuickAction,
  DashboardStat,
  DashboardTableColumn,
  DashboardTableRow,
} from "@/lib/dashboard/types";

export const residentDashboardData = {
  stats: [
    {
      label: "Room Number",
      value: "A-102",
      helper: "Second floor",
      icon: "door",
      tone: "blue",
    },
    {
      label: "Sharing Type",
      value: "2 Sharing",
      helper: "Twin occupancy",
      icon: "users",
      tone: "purple",
    },
    {
      label: "Monthly Rent",
      value: "₹6,000",
      helper: "Due on 5th",
      icon: "credit-card",
      tone: "amber",
    },
    {
      label: "Payment Status",
      value: "Paid",
      helper: "December 2026",
      icon: "chart",
      tone: "emerald",
    },
  ] satisfies readonly DashboardStat[],
  accommodation: [
    {
      label: "Room",
      value: "A-102",
      icon: "door",
    },
    {
      label: "Floor",
      value: "Second floor",
      icon: "bed",
    },
    {
      label: "Sharing",
      value: "2 Sharing",
      icon: "users",
    },
    {
      label: "Roommate",
      value: "Sneha Reddy",
      icon: "user",
    },
  ] satisfies readonly DashboardDetail[],
  paymentHistory: {
    columns: [
      { key: "month", label: "Month" },
      { key: "amount", label: "Amount" },
      { key: "paidOn", label: "Paid on" },
      { key: "status", label: "Status" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        month: "December 2026",
        amount: "₹6,000",
        paidOn: "04 Dec 2026",
        status: "Paid",
      },
      {
        month: "November 2026",
        amount: "₹6,000",
        paidOn: "03 Nov 2026",
        status: "Paid",
      },
      {
        month: "October 2026",
        amount: "₹6,000",
        paidOn: "02 Oct 2026",
        status: "Paid",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  announcements: [
    {
      title: "December maintenance schedule",
      message:
        "Water tank cleaning is scheduled for Sunday between 10:00 AM and 12:00 PM.",
      date: "12 Dec 2026",
    },
    {
      title: "Visitor timing update",
      message:
        "Visitors are allowed until 8:00 PM. Please register them at reception.",
      date: "08 Dec 2026",
    },
  ] satisfies readonly DashboardAnnouncement[],
  maintenanceAction: {
    label: "Raise Maintenance Request",
    description: "Report a room or facility issue",
    href: "/dashboard/resident/maintenance-requests",
    icon: "maintenance",
  } satisfies DashboardQuickAction,
};
