"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function JobSearch({ placeholder }: { placeholder?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();
  const current = searchParams.get("q") ?? "";

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const fd = new FormData(event.currentTarget);
        const q = String(fd.get("q") ?? "").trim();
        const next = new URLSearchParams(searchParams.toString());
        if (q) next.set("q", q);
        else next.delete("q");
        startTransition(() => {
          router.push(`${pathname}?${next.toString()}`);
        });
      }}
    >
      <Input
        name="q"
        defaultValue={current}
        placeholder={placeholder ?? "Plaka veya iş no"}
        className="min-h-11 flex-1"
      />
      <Button
        type="submit"
        variant="outline"
        disabled={pending}
        className="min-h-11 rounded-xl"
      >
        Ara
      </Button>
    </form>
  );
}
