"use client";

import { useState } from "react";
import { logoutAction } from "@/app/(auth)/actions";
import { pinLogoutAction } from "@/app/(auth)/pin-actions";
import { Button } from "@/components/ui/button";

export function LogoutButton({
  className,
  mode = "desk",
}: {
  className?: string;
  mode?: "desk" | "staff";
}) {
  const [confirming, setConfirming] = useState(false);
  const action = mode === "staff" ? pinLogoutAction : logoutAction;

  if (!confirming) {
    return (
      <Button
        type="button"
        variant="ghost"
        size="sm"
        className={className}
        onClick={() => setConfirming(true)}
      >
        Çıkış
      </Button>
    );
  }

  return (
    <div className="flex items-center gap-1">
      <form action={action}>
        <Button type="submit" variant="outline" size="sm" className={className}>
          Evet, çık
        </Button>
      </form>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setConfirming(false)}
      >
        Vazgeç
      </Button>
    </div>
  );
}
