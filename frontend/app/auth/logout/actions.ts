"use server";

import {
  signOut,
  type AuthResult,
} from "@/services/auth.service";

export async function logoutAction(): Promise<AuthResult<null>> {
  return signOut();
}
