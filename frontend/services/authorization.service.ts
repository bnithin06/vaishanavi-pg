import "server-only";

import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  getCurrentUser,
  type AuthError,
} from "@/services/auth.service";

export type UserRole = "admin" | "manager" | "resident";

export type DashboardPath =
  | "/dashboard/admin"
  | "/dashboard/manager"
  | "/dashboard/resident";

export type AuthorizationResult<T> = {
  data: T | null;
  error: AuthError | null;
};

const VALID_ROLES: readonly UserRole[] = [
  "admin",
  "manager",
  "resident",
];

export async function getUserRole(): Promise<AuthorizationResult<UserRole>> {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_my_role");

  if (error) {
    return {
      data: null,
      error: {
        message: error.message,
        code: error.code,
      },
    };
  }

  if (typeof data !== "string") {
    return {
      data: null,
      error: {
        message: "No role is assigned to this account.",
        code: "missing_role",
      },
    };
  }

  if (!VALID_ROLES.includes(data as UserRole)) {
    return {
      data: null,
      error: {
        message: "The assigned role is invalid.",
        code: "invalid_role",
      },
    };
  }

  return { data: data as UserRole, error: null };
}

export function getDashboardPath(role: string): DashboardPath | null {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "manager":
      return "/dashboard/manager";
    case "resident":
      return "/dashboard/resident";
    default:
      return null;
  }
}

export async function requireAuth() {
  await connection();

  const result = await getCurrentUser();

  if (result.error || !result.data) {
    redirect("/auth/login");
  }

  return result.data;
}

export async function requireRole(allowedRoles: readonly UserRole[]) {
  await connection();
  await requireAuth();

  const roleResult = await getUserRole();

  if (roleResult.error || !roleResult.data) {
    redirect("/auth/login?error=missing-role");
  }

  if (allowedRoles.includes(roleResult.data)) {
    return roleResult.data;
  }

  const ownDashboard = getDashboardPath(roleResult.data);

  if (ownDashboard) {
    redirect(ownDashboard);
  }

  redirect("/auth/login?error=invalid-role");
}