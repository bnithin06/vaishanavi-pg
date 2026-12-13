"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

import { logoutAction } from "@/app/auth/logout/actions";
import { Button, type ButtonProps } from "@/components/ui/button";

type LogoutButtonProps = {
  className?: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  showIcon?: boolean;
};

export function LogoutButton({
  className,
  variant,
  size,
  showIcon = false,
}: LogoutButtonProps) {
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
      <Button
        onClick={logout}
        disabled={isLoading}
        variant={variant}
        size={size}
        className={className}
      >
        {showIcon && <LogOut className="h-4 w-4" aria-hidden="true" />}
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
