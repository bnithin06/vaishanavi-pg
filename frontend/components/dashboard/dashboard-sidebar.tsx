"use client";

import Link from "next/link";
import { Building2, X } from "lucide-react";

import { LogoutButton } from "@/components/auth/logout-button";
import { cn } from "@/lib/utils";
import {
  dashboardRoleLabels,
  type DashboardNavigationItem,
} from "@/lib/dashboard/navigation";
import type { DashboardRole } from "@/lib/dashboard/types";

type DashboardSidebarProps = {
  role: DashboardRole;
  navigation: readonly DashboardNavigationItem[];
  activeHref: string;
  isOpen: boolean;
  onClose: () => void;
};

export function DashboardSidebar({
  role,
  navigation,
  activeHref,
  isOpen,
  onClose,
}: DashboardSidebarProps) {
  return (
    <>
      <button
        type="button"
        className={cn(
          "fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition-opacity lg:hidden",
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        onClick={onClose}
        aria-label="Close navigation"
        tabIndex={isOpen ? 0 : -1}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-200 lg:translate-x-0 lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
        aria-label={`${dashboardRoleLabels[role]} dashboard navigation`}
      >
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-5">
          <Link
            href={`/dashboard/${role}`}
            className="flex items-center gap-3"
            onClick={onClose}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-white">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-slate-950">
                Vaishanavi PG
              </span>
              <span className="block text-xs text-slate-500">
                {dashboardRoleLabels[role]} Portal
              </span>
            </span>
          </Link>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-950 lg:hidden"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Navigation
          </p>
          <ul className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === activeHref;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-slate-950 text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                    )}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-slate-200 p-4">
          <LogoutButton
            variant="ghost"
            size="sm"
            className="w-full justify-start px-3 text-slate-600 hover:text-slate-950"
            showIcon
          />
        </div>
      </aside>
    </>
  );
}
