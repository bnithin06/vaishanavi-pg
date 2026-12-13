import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BedDouble,
  CreditCard,
  DoorOpen,
  FileText,
  Megaphone,
  Plus,
  Settings,
  User,
  UserPlus,
  Users,
  Wrench,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type {
  DashboardAnnouncement,
  DashboardDetail,
  DashboardIconName,
  DashboardOccupancyItem,
  DashboardQuickAction,
  DashboardStat,
  DashboardTableColumn,
  DashboardTableRow,
  DashboardTone,
} from "@/lib/dashboard/types";

const iconMap: Record<DashboardIconName, LucideIcon> = {
  announcements: Megaphone,
  bed: BedDouble,
  chart: BarChart3,
  "credit-card": CreditCard,
  door: DoorOpen,
  file: FileText,
  maintenance: Wrench,
  plus: Plus,
  settings: Settings,
  user: User,
  "user-plus": UserPlus,
  users: Users,
};

const toneStyles: Record<
  DashboardTone,
  { icon: string; bar: string; dot: string }
> = {
  amber: {
    icon: "bg-amber-50 text-amber-700",
    bar: "bg-amber-500",
    dot: "bg-amber-500",
  },
  blue: {
    icon: "bg-blue-50 text-blue-700",
    bar: "bg-blue-600",
    dot: "bg-blue-600",
  },
  emerald: {
    icon: "bg-emerald-50 text-emerald-700",
    bar: "bg-emerald-500",
    dot: "bg-emerald-500",
  },
  purple: {
    icon: "bg-purple-50 text-purple-700",
    bar: "bg-purple-600",
    dot: "bg-purple-600",
  },
  rose: {
    icon: "bg-rose-50 text-rose-700",
    bar: "bg-rose-500",
    dot: "bg-rose-500",
  },
  sky: {
    icon: "bg-sky-50 text-sky-700",
    bar: "bg-sky-500",
    dot: "bg-sky-500",
  },
};

export function DashboardPageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-1 text-sm text-slate-500 sm:text-base">{description}</p>
    </div>
  );
}

export function DashboardStatGrid({
  stats,
}: {
  stats: readonly DashboardStat[];
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} stat={stat} />
      ))}
    </div>
  );
}

function StatCard({ stat }: { stat: DashboardStat }) {
  const Icon = iconMap[stat.icon];
  const tone = toneStyles[stat.tone];

  return (
    <Card className="border-slate-200/80 shadow-sm">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">{stat.label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
            {stat.value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{stat.helper}</p>
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
            tone.icon,
          )}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
      </CardContent>
    </Card>
  );
}

export function DashboardSection({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card className={cn("border-slate-200/80 shadow-sm", className)}>
      <CardHeader className="p-5 pb-4">
        <CardTitle className="text-base text-slate-950">{title}</CardTitle>
        {description && (
          <CardDescription className="text-slate-500">
            {description}
          </CardDescription>
        )}
      </CardHeader>
      <CardContent className="p-5 pt-0">{children}</CardContent>
    </Card>
  );
}

export function DashboardTable({
  columns,
  rows,
}: {
  columns: readonly DashboardTableColumn[];
  rows: readonly DashboardTableRow[];
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
            {columns.map((column) => (
              <th key={column.key} className="px-3 py-3 font-medium">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => (
            <tr key={`${row[columns[0]?.key ?? "name"]}-${index}`}>
              {columns.map((column) => (
                <td key={column.key} className="px-3 py-3 text-slate-600">
                  {column.key === "status" ||
                  column.key === "priority" ? (
                    <StatusBadge value={row[column.key]} />
                  ) : (
                    row[column.key]
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const style =
    normalized === "paid" ||
    normalized === "active" ||
    normalized === "low"
      ? "bg-emerald-50 text-emerald-700"
      : normalized === "pending" ||
          normalized === "medium" ||
          normalized === "assigned"
        ? "bg-amber-50 text-amber-700"
        : normalized === "overdue" ||
            normalized === "high" ||
            normalized === "open"
          ? "bg-rose-50 text-rose-700"
          : "bg-blue-50 text-blue-700";

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-1 text-xs font-medium",
        style,
      )}
    >
      {value}
    </span>
  );
}

export function OccupancyOverview({
  items,
}: {
  items: readonly DashboardOccupancyItem[];
}) {
  return (
    <div className="space-y-5">
      {items.map((item) => {
        const tone = toneStyles[item.tone];

        return (
          <div key={item.label}>
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="font-medium text-slate-700">{item.label}</span>
              <span className="text-slate-500">{item.value}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className={cn("h-full rounded-full", tone.bar)}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function QuickActions({
  actions,
}: {
  actions: readonly DashboardQuickAction[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {actions.map((action) => {
        const Icon = iconMap[action.icon];

        return (
          <Link
            key={action.label}
            href={action.href}
            className="flex items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-medium text-slate-900">
                {action.label}
              </span>
              <span className="block text-xs text-slate-500">
                {action.description}
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function DetailList({ details }: { details: readonly DashboardDetail[] }) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2">
      {details.map((detail) => {
        const Icon = iconMap[detail.icon];

        return (
          <div
            key={detail.label}
            className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs text-slate-500">{detail.label}</dt>
              <dd className="mt-0.5 text-sm font-medium text-slate-900">
                {detail.value}
              </dd>
            </div>
          </div>
        );
      })}
    </dl>
  );
}

export function AnnouncementList({
  announcements,
}: {
  announcements: readonly DashboardAnnouncement[];
}) {
  return (
    <div className="divide-y divide-slate-100">
      {announcements.map((announcement) => (
        <article key={announcement.title} className="py-4 first:pt-0 last:pb-0">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-sm font-medium text-slate-900">
              {announcement.title}
            </h3>
            <time className="shrink-0 text-xs text-slate-500">
              {announcement.date}
            </time>
          </div>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            {announcement.message}
          </p>
        </article>
      ))}
    </div>
  );
}
