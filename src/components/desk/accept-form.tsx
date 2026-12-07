"use client";

import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { toastError } from "@/lib/ui/toast";
import {
  acceptWorkOrderAction,
  type JobActionState,
} from "@/app/(desk)/jobs/actions";
import { QuickPresets } from "@/components/desk/quick-presets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QUICK_PRESETS, type TradeKind } from "@/lib/trade/kinds";

const initial: JobActionState = { error: null };

export function AcceptForm({
  defaultPlate = "",
  defaultComplaint = "",
  extraFields = false,
  tradeKind,
}: {
  defaultPlate?: string;
  defaultComplaint?: string;
  extraFields?: boolean;
  tradeKind?: TradeKind;
}) {
  const [state, action, pending] = useActionState(acceptWorkOrderAction, initial);
  const [complaint, setComplaint] = useState(defaultComplaint);
  const presets = tradeKind ? QUICK_PRESETS[tradeKind] : [];

  useEffect(() => {
    if (state.error) toastError(state.error);
  }, [state]);

  return (
    <form action={action} className="flex flex-col gap-3">
      {!extraFields && presets.length > 0 ? (
        <QuickPresets
          presets={presets}
          onPick={(text) => setComplaint(text)}
        />
      ) : null}
      {!extraFields && complaint ? (
        <input type="hidden" name="complaint" value={complaint} />
      ) : null}
      <div className={extraFields ? "flex flex-col gap-1.5" : "flex gap-2"}>
        {extraFields ? <Label htmlFor="plate">Plaka</Label> : null}
        <Input
          id="plate"
          name="plate"
          defaultValue={defaultPlate}
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          placeholder="06ABC123"
          aria-label="Plaka"
          required
          className="font-mono text-lg tracking-wider uppercase"
        />
        {extraFields ? null : (
          <Button type="submit" size="lg" className="min-h-12 rounded-xl" disabled={pending}>
            {pending ? "…" : "Kabul"}
          </Button>
        )}
      </div>
      {!extraFields && complaint ? (
        <p className="flex items-center justify-between gap-2 text-xs text-neutral-600">
          <span>
            Etiket: <span className="font-medium text-neutral-900">{complaint}</span>
          </span>
          <button
            type="button"
            className="min-h-10 shrink-0 px-1 font-medium text-neutral-500 underline-offset-4 hover:underline"
            onClick={() => setComplaint("")}
          >
            Kaldır
          </button>
        </p>
      ) : null}
      {extraFields ? (
        <>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="fullName">Müşteri adı (opsiyonel)</Label>
            <Input id="fullName" name="fullName" autoComplete="name" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone">Telefon (opsiyonel)</Label>
            <Input id="phone" name="phone" inputMode="tel" autoComplete="tel" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="complaint">Şikayet (opsiyonel)</Label>
            <textarea
              id="complaint"
              name="complaint"
              defaultValue={defaultComplaint}
              rows={3}
              className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-base text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-neutral-950 focus:ring-2 focus:ring-neutral-950/10"
            />
          </div>
          <Button type="submit" size="lg" className="min-h-12 rounded-xl" disabled={pending}>
            {pending ? "Açılıyor…" : "İş emri aç"}
          </Button>
        </>
      ) : (
        <p className="text-xs text-neutral-500">
          <Link
            href={
              complaint
                ? `/jobs/new?complaint=${encodeURIComponent(complaint)}`
                : "/jobs/new"
            }
            className="font-medium text-neutral-700 underline-offset-4 hover:underline"
          >
            Detaylı kabul
          </Link>
        </p>
      )}
      {state.error ? (
        <p className="text-sm text-red-700" role="alert">
          {state.error}
        </p>
      ) : null}
    </form>
  );
}
