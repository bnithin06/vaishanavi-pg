import { EnvVarWarning } from "@/components/env-var-warning";
import { AuthButton } from "@/components/auth-button";
import { hasEnvVars } from "@/lib/utils";
import Link from "next/link";
import { Suspense } from "react";

export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-gray-900 transition-colors hover:text-gray-700"
        >
          Vaishanavi PG
        </Link>

        {/* Authentication */}
        <div className="flex items-center">
          {!hasEnvVars ? (
            <EnvVarWarning />
          ) : (
            <Suspense
              fallback={
                <div className="h-9 w-20 animate-pulse rounded-md bg-gray-100" />
              }
            >
              <AuthButton />
            </Suspense>
          )}
        </div>
      </nav>
    </header>
  );
}