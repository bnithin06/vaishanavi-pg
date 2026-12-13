"use client";

import { Menu } from "lucide-react";

import {
  dashboardRoleLabels,
} from "@/lib/dashboard/navigation";
import type { DashboardRole } from "@/lib/dashboard/types";

type DashboardHeaderProps = {
  role: DashboardRole;
  title: string;
  onMenuToggle: () => void;
};

export function DashboardHeader({
  role,
  title,
  onMenuToggle,
}: DashboardHeaderProps) {
  const roleLabel = dashboardRoleLabels[role];
  const avatarInitial = roleLabel.charAt(0);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-20 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 lg:hidden"
          onClick={onMenuToggle}
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-slate-500">
            {roleLabel} / {title}
          </p>
          <h2 className="truncate text-lg font-semibold text-slate-950">
            {title}
          </h2>
        </div>

        <div className="hidden items-center gap-3 sm:flex">
          <div className="text-right">
            <p className="text-sm font-medium text-slate-900">Welcome back</p>
            <p className="text-xs text-slate-500">{roleLabel} account</p>
          </div>
          <div
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white"
            aria-label={`${roleLabel} profile`}
          >
            {avatarInitial}
          </div>
        </div>
      </div>
    </header>
  );
}
