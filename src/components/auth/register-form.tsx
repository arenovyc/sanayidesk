"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { registerAction, type AuthActionState } from "@/app/(auth)/actions";
import { GoogleAuthButton } from "@/components/auth/google-auth-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  TRADE_KINDS,
  TRADE_KIND_LABELS,
  type TradeKind,
} from "@/lib/trade/kinds";

const initial: AuthActionState = { error: null };

export function RegisterForm({
  defaultEmail = "",
  defaultFullName = "",
  oauthMode = false,
  defaultTradeKind = "tamir",
}: {
  defaultEmail?: string;
  defaultFullName?: string;
  oauthMode?: boolean;
  defaultTradeKind?: TradeKind;
}) {
  const [state, action, pending] = useActionState(registerAction, initial);
  const [tradeKind, setTradeKind] = useState<TradeKind>(defaultTradeKind);

  return (
    <div className="flex flex-col gap-4">
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
        2 dakikada dükkanın hazır — kart yok, kurulum yok.
      </p>

      <form action={action} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label>Dükkan türü</Label>
          <input type="hidden" name="tradeKind" value={tradeKind} />
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Dükkan türü">
            {TRADE_KINDS.map((kind) => {
              const selected = tradeKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setTradeKind(kind)}
                  className={
                    selected
                      ? "rounded-full border border-neutral-950 bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white"
                      : "rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 hover:border-neutral-400"
                  }
                >
                  {TRADE_KIND_LABELS[kind]}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="shopName">Dükkan adı</Label>
          <Input
            id="shopName"
            name="shopName"
            required
            autoComplete="organization"
            placeholder="Öztürk Oto"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="cityDistrict">İl / İlçe</Label>
          <Input
            id="cityDistrict"
            name="cityDistrict"
            required
            placeholder="Ankara / Ostim"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="fullName">Yetkili adı soyadı</Label>
          <Input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            defaultValue={defaultFullName}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="phone">Cep telefonu (WhatsApp)</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="05xx xxx xx xx"
          />
        </div>
        {!oauthMode ? (
          <>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">E-posta</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue={defaultEmail}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">Şifre</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
              />
            </div>
          </>
        ) : (
          <p className="rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-600">
            Google hesabın bağlı.
            {defaultEmail ? (
              <>
                {" "}
                <span className="font-medium text-neutral-950">{defaultEmail}</span>
              </>
            ) : null}
          </p>
        )}
        <label className="flex items-start gap-2.5 text-sm text-neutral-600">
          <input
            type="checkbox"
            name="acceptTerms"
            value="1"
            required
            className="mt-1 size-4 shrink-0 rounded border-neutral-300"
          />
          <span>
            <Link
              href="/terms"
              className="font-medium text-neutral-950 underline-offset-4 hover:underline"
              target="_blank"
            >
              Kullanım şartlarını
            </Link>{" "}
            ve{" "}
            <Link
              href="/privacy"
              className="font-medium text-neutral-950 underline-offset-4 hover:underline"
              target="_blank"
            >
              gizlilik metnini
            </Link>{" "}
            okudum, kabul ediyorum.
          </span>
        </label>
        {state.error ? (
          <div className="space-y-2" role="alert">
            <p className="text-sm text-red-700">{state.error}</p>
            {state.error.toLowerCase().includes("dükkan") ? (
              <p className="text-xs text-neutral-500">
                <Link
                  href="/register/fresh"
                  className="font-medium text-neutral-950 underline-offset-4 hover:underline"
                >
                  Oturumu temizle ve yeniden dene
                </Link>
                {" · "}
                <Link
                  href="/today"
                  className="font-medium text-neutral-950 underline-offset-4 hover:underline"
                >
                  Panele git
                </Link>
              </p>
            ) : null}
          </div>
        ) : null}
        <Button type="submit" size="lg" className="min-h-12 rounded-xl" disabled={pending}>
          {pending ? "Açılıyor…" : "Dükkanı aç"}
        </Button>
      </form>

      {!oauthMode ? (
        <>
          <div className="relative flex items-center gap-3">
            <div className="h-px flex-1 bg-neutral-200" />
            <span className="text-xs text-neutral-400">veya Google</span>
            <div className="h-px flex-1 bg-neutral-200" />
          </div>
          <GoogleAuthButton label="Google ile devam et" />
          <p className="text-center text-sm text-neutral-500">
            Hesabın var mı?{" "}
            <Link
              href="/login"
              className="font-medium text-neutral-950 underline-offset-4 hover:underline"
            >
              Giriş
            </Link>
          </p>
        </>
      ) : null}
    </div>
  );
}
