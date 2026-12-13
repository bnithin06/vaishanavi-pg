export type DashboardRole = "admin" | "manager" | "resident";

export type DashboardIconName =
  | "announcements"
  | "bed"
  | "chart"
  | "credit-card"
  | "door"
  | "file"
  | "maintenance"
  | "plus"
  | "settings"
  | "user"
  | "user-plus"
  | "users";

export type DashboardTone =
  | "amber"
  | "blue"
  | "emerald"
  | "purple"
  | "rose"
  | "sky";

export type DashboardStat = {
  label: string;
  value: string;
  helper: string;
  icon: DashboardIconName;
  tone: DashboardTone;
};

export type DashboardTableColumn = {
  key: string;
  label: string;
};

export type DashboardTableRow = Record<string, string>;

export type DashboardQuickAction = {
  label: string;
  description: string;
  href: string;
  icon: DashboardIconName;
};

export type DashboardDetail = {
  label: string;
  value: string;
  icon: DashboardIconName;
};

export type DashboardAnnouncement = {
  title: string;
  message: string;
  date: string;
};

export type DashboardOccupancyItem = {
  label: string;
  value: string;
  percentage: number;
  tone: DashboardTone;
};
