"use client";

import { useTransition } from "react";
import { logWhatsAppShareAction } from "@/app/(desk)/jobs/money-actions";
import { Button } from "@/components/ui/button";
import { waShareHref } from "@/lib/format/wa-phone";

export function WhatsAppShareButton({
  workOrderId,
  preview,
  phone,
  label = "WhatsApp paylaş",
  emphasized = false,
}: {
  workOrderId: string;
  preview: string;
  phone?: string | null;
  label?: string;
  emphasized?: boolean;
}) {
  const [pending, startTransition] = useTransition();
  const href = waShareHref(preview, phone);

  return (
    <Button
      type="button"
      disabled={pending}
      variant={emphasized ? "default" : "outline"}
      size={emphasized ? "lg" : "default"}
      className={
        emphasized
          ? "min-h-12 w-full rounded-xl bg-emerald-700 text-white hover:bg-emerald-600"
          : "min-h-11 rounded-xl"
      }
      onClick={() => {
        const fd = new FormData();
        fd.set("workOrderId", workOrderId);
        fd.set("preview", preview);
        startTransition(async () => {
          await logWhatsAppShareAction({ error: null }, fd);
          window.open(href, "_blank", "noreferrer");
        });
      }}
    >
      {pending ? "Açılıyor…" : label}
    </Button>
  );
}

export function WhatsAppShareHint() {
  return (
    <p className="text-xs text-neutral-500">
      WhatsApp açılıp mesajı sen gönderirsin.
    </p>
  );
}
