"use server";

import { signIn } from "@/services/auth.service";
import {
  getDashboardPath,
  getUserRole,
  type DashboardPath,
} from "@/services/authorization.service";

export type LoginState = {
  error?: string;
  fieldErrors?: {
    email?: string;
    password?: string;
  };
  dashboardPath?: DashboardPath;
};

function getAuthenticationErrorMessage(code?: string): string {
  switch (code) {
    case "invalid_credentials":
      return "Invalid email or password.";
    case "email_not_confirmed":
      return "Confirm your email before logging in.";
    case "too_many_requests":
      return "Too many login attempts. Please try again later.";
    default:
      return "Unable to log in. Please try again.";
  }
}

export async function loginAction(
  previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  void previousState;

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fieldErrors: LoginState["fieldErrors"] = {};

  if (!email) {
    fieldErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (!password) {
    fieldErrors.password = "Password is required.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { fieldErrors };
  }

  const signInResult = await signIn(email, password);

  if (signInResult.error || !signInResult.data) {
    return {
      error: getAuthenticationErrorMessage(signInResult.error?.code),
    };
  }

  const roleResult = await getUserRole();

  if (roleResult.error || !roleResult.data) {
    if (roleResult.error?.code === "missing_role") {
      return {
        error:
          "Your account does not have an assigned role. Contact an administrator.",
      };
    }

    return {
      error: "Unable to verify your account role. Please try again.",
    };
  }

  const dashboardPath = getDashboardPath(roleResult.data);

  if (!dashboardPath) {
    return {
      error: "Your account has an invalid role. Contact an administrator.",
    };
  }

  return { dashboardPath };
}
