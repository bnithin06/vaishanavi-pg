import type {
  DashboardQuickAction,
  DashboardStat,
  DashboardTableColumn,
  DashboardTableRow,
} from "@/lib/dashboard/types";

export const managerDashboardData = {
  stats: [
    {
      label: "Total Residents",
      value: "35",
      helper: "Across 21 rooms",
      icon: "users",
      tone: "blue",
    },
    {
      label: "Available Beds",
      value: "8",
      helper: "Ready to assign",
      icon: "bed",
      tone: "emerald",
    },
    {
      label: "Pending Payments",
      value: "5",
      helper: "₹30,000 outstanding",
      icon: "credit-card",
      tone: "amber",
    },
    {
      label: "Maintenance Requests",
      value: "3",
      helper: "1 high priority",
      icon: "maintenance",
      tone: "rose",
    },
  ] satisfies readonly DashboardStat[],
  activities: {
    columns: [
      { key: "resident", label: "Resident" },
      { key: "activity", label: "Activity" },
      { key: "time", label: "Time" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        resident: "Ayesha Khan",
        activity: "Updated room preference",
        time: "18 min ago",
      },
      {
        resident: "Sneha Reddy",
        activity: "Submitted rent payment",
        time: "1 hr ago",
      },
      {
        resident: "Keerthi Rao",
        activity: "Raised maintenance request",
        time: "3 hrs ago",
      },
      {
        resident: "Divya N.",
        activity: "Completed profile update",
        time: "Yesterday",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  pendingPayments: {
    columns: [
      { key: "resident", label: "Resident" },
      { key: "room", label: "Room" },
      { key: "amount", label: "Amount" },
      { key: "status", label: "Status" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        resident: "Roshini T.",
        room: "A-105",
        amount: "₹6,000",
        status: "Pending",
      },
      {
        resident: "Likhitha S.",
        room: "C-302",
        amount: "₹7,000",
        status: "Overdue",
      },
      {
        resident: "Sai Priya",
        room: "B-206",
        amount: "₹6,000",
        status: "Pending",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  maintenance: {
    columns: [
      { key: "room", label: "Room" },
      { key: "issue", label: "Issue" },
      { key: "priority", label: "Priority" },
      { key: "status", label: "Status" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        room: "B-204",
        issue: "Water leakage",
        priority: "High",
        status: "In progress",
      },
      {
        room: "A-108",
        issue: "Fan not working",
        priority: "Medium",
        status: "Assigned",
      },
      {
        room: "C-301",
        issue: "Door lock repair",
        priority: "Low",
        status: "Open",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  quickActions: [
    {
      label: "Add Resident",
      description: "Register a resident",
      href: "/dashboard/manager/residents",
      icon: "user-plus",
    },
    {
      label: "Review Payments",
      description: "Check pending rent",
      href: "/dashboard/manager/payments",
      icon: "credit-card",
    },
    {
      label: "Maintenance",
      description: "Assign a request",
      href: "/dashboard/manager/maintenance",
      icon: "maintenance",
    },
    {
      label: "Announcement",
      description: "Post a notice",
      href: "/dashboard/manager/announcements",
      icon: "announcements",
    },
  ] satisfies readonly DashboardQuickAction[],
};
