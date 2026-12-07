import { Suspense } from "react";
import { HomeContent } from "@/components/landing/home-content";
import {
  getAuthUser,
  getSessionContext,
  isPlatformAdminEmail,
} from "@/lib/auth/get-membership";
import { homeForRole } from "@/lib/auth/roles";

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string; msg?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-[#09090b] text-sm text-zinc-500">
          Yükleniyor…
        </div>
      }
    >
      <HomeBody searchParams={searchParams} />
    </Suspense>
  );
}

async function HomeBody({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string; msg?: string }>;
}) {
  const query = await searchParams;
  const [ctx, authUser] = await Promise.all([
    getSessionContext(),
    getAuthUser(),
  ]);

  const sessionLoggedIn = Boolean(authUser);
  const panelHref = ctx ? homeForRole(ctx.membership.role) : null;
  const showPlatformAdmin = isPlatformAdminEmail(authUser?.email ?? null);

  const demoAlert =
    query.demo === "missing"
      ? "Demo hesabı henüz hazır değil. Kayıt olup dükkanını açabilir veya sonra tekrar deneyebilirsin."
      : query.demo === "error"
        ? query.msg?.trim() ||
          "Demo girişi şu an açılamadı. Biraz sonra tekrar dene veya kayıt ol."
        : null;

  return (
    <HomeContent
      sessionLoggedIn={sessionLoggedIn}
      panelHref={panelHref}
      showPlatformAdmin={showPlatformAdmin}
      demoAlert={demoAlert}
    />
  );
}
