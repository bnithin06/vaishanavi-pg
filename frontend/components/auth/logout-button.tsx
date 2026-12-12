"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "@/app/auth/logout/actions";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const logout = async () => {
    setError(null);
    setIsLoading(true);

    const result = await logoutAction();

    if (result.error) {
      setError(result.error.message);
      setIsLoading(false);
      return;
    }

    router.replace("/auth/login");
    router.refresh();
  };

  return (
    <div className="flex flex-col items-end gap-2">
      <Button onClick={logout} disabled={isLoading}>
        {isLoading ? "Logging out..." : "Logout"}
      </Button>
      {error && (
        <p className="text-sm text-red-500" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
