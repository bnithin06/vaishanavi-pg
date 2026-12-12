import { Suspense } from "react";

import { LoginForm } from "@/components/auth/login-form";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string | string[];
  }>;
};

export default function LoginPage({ searchParams }: LoginPageProps) {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginPageContent({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const errorParam = Array.isArray(params.error)
    ? params.error[0]
    : params.error;

  const initialError =
    errorParam === "missing-role"
      ? "Your account does not have an assigned role. Contact an administrator."
      : errorParam === "invalid-role"
        ? "Your account has an invalid role. Contact an administrator."
        : undefined;

  return (
    <main className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm initialError={initialError} />
      </div>
    </main>
  );
}

function LoginLoading() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <p className="text-sm text-muted-foreground">Loading login...</p>
    </main>
  );
}
