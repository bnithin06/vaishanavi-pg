
import "server-only";

import { connection } from "next/server";
import type {
  AuthError as SupabaseAuthError,
  Session,
  User,
} from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

export type AuthError = {
  message: string;
  code?: string;
};

export type AuthResult<T> = {
  data: T | null;
  error: AuthError | null;
};

function toAuthError(error: SupabaseAuthError): AuthError {
  return {
    message: error.message,
    code: error.code,
  };
}

function isMissingSessionError(error: SupabaseAuthError): boolean {
  return error.code === "auth_session_missing";
}

export async function signIn(
  email: string,
  password: string,
): Promise<AuthResult<Session>> {
  await connection();

  if (!email.trim() || !password) {
    return {
      data: null,
      error: {
        message: "Email and password are required.",
        code: "invalid_input",
      },
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    return { data: null, error: toAuthError(error) };
  }

  if (!data.session) {
    return {
      data: null,
      error: {
        message: "Authentication did not return a session.",
        code: "missing_session",
      },
    };
  }

  return { data: data.session, error: null };
}

export async function signOut(): Promise<AuthResult<null>> {
  await connection();

  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();

  if (error) {
    return { data: null, error: toAuthError(error) };
  }

  return { data: null, error: null };
}

export async function getCurrentUser(): Promise<AuthResult<User>> {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    if (isMissingSessionError(error)) {
      return { data: null, error: null };
    }

    return { data: null, error: toAuthError(error) };
  }

  return { data: data.user ?? null, error: null };
}

export async function getCurrentSession(): Promise<AuthResult<Session>> {
  await connection();

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    if (isMissingSessionError(error)) {
      return { data: null, error: null };
    }

    return { data: null, error: toAuthError(error) };
  }

  return { data: data.session ?? null, error: null };
}
