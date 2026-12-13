import type {
  DashboardAnnouncement,
  DashboardOccupancyItem,
  DashboardQuickAction,
  DashboardStat,
  DashboardTableColumn,
  DashboardTableRow,
} from "@/lib/dashboard/types";

export const adminDashboardData = {
  stats: [
    {
      label: "Total Residents",
      value: "48",
      helper: "+4 this month",
      icon: "users",
      tone: "blue",
    },
    {
      label: "Total Rooms",
      value: "30",
      helper: "24 currently occupied",
      icon: "door",
      tone: "purple",
    },
    {
      label: "Available Beds",
      value: "12",
      helper: "Across 6 rooms",
      icon: "bed",
      tone: "emerald",
    },
    {
      label: "Monthly Revenue",
      value: "₹1,20,000",
      helper: "Current month",
      icon: "credit-card",
      tone: "amber",
    },
  ] satisfies readonly DashboardStat[],
  registrations: {
    columns: [
      { key: "name", label: "Resident" },
      { key: "room", label: "Room" },
      { key: "date", label: "Joined" },
      { key: "status", label: "Status" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        name: "Kavya R.",
        room: "B-204",
        date: "12 Dec 2026",
        status: "Active",
      },
      {
        name: "Priya S.",
        room: "A-101",
        date: "10 Dec 2026",
        status: "Active",
      },
      {
        name: "Meghana K.",
        room: "C-303",
        date: "08 Dec 2026",
        status: "Pending",
      },
      {
        name: "Anjali P.",
        room: "B-207",
        date: "05 Dec 2026",
        status: "Active",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  payments: {
    columns: [
      { key: "resident", label: "Resident" },
      { key: "amount", label: "Amount" },
      { key: "date", label: "Paid on" },
      { key: "status", label: "Status" },
    ] satisfies readonly DashboardTableColumn[],
    rows: [
      {
        resident: "Sravani M.",
        amount: "₹6,000",
        date: "12 Dec 2026",
        status: "Paid",
      },
      {
        resident: "Harika V.",
        amount: "₹7,000",
        date: "11 Dec 2026",
        status: "Paid",
      },
      {
        resident: "Nikhila D.",
        amount: "₹6,000",
        date: "10 Dec 2026",
        status: "Paid",
      },
      {
        resident: "Roshini T.",
        amount: "₹6,000",
        date: "09 Dec 2026",
        status: "Pending",
      },
    ] satisfies readonly DashboardTableRow[],
  },
  occupancy: [
    {
      label: "Occupied rooms",
      value: "24 / 30",
      percentage: 80,
      tone: "blue",
    },
    {
      label: "Available rooms",
      value: "6 / 30",
      percentage: 20,
      tone: "emerald",
    },
    {
      label: "Bed occupancy",
      value: "36 / 48",
      percentage: 75,
      tone: "purple",
    },
  ] satisfies readonly DashboardOccupancyItem[],
  quickActions: [
    {
      label: "Add Resident",
      description: "Register a new resident",
      href: "/dashboard/admin/residents",
      icon: "user-plus",
    },
    {
      label: "Add Room",
      description: "Create a room record",
      href: "/dashboard/admin/rooms",
      icon: "plus",
    },
    {
      label: "Record Payment",
      description: "Add a rent payment",
      href: "/dashboard/admin/payments",
      icon: "credit-card",
    },
    {
      label: "Generate Report",
      description: "Review monthly reports",
      href: "/dashboard/admin/reports",
      icon: "file",
    },
  ] satisfies readonly DashboardQuickAction[],
  announcements: [] satisfies readonly DashboardAnnouncement[],
};
