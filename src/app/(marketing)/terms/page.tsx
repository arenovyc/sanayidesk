import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/landing/marketing-shell";
import {
  MONTHLY_PRICE_LABEL,
  PRICE_NOTE,
  TRIAL_DAYS,
} from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Kullanım şartları",
};

export default function TermsPage() {
  return (
    <MarketingShell tone="light">
      <main className="mx-auto max-w-lg px-4 py-12 text-sm leading-6 text-neutral-700">
        <h1 className="text-2xl font-semibold text-neutral-950">
          Kullanım şartları
        </h1>
        <p className="mt-2 text-xs text-neutral-500">Son güncelleme: Aralık 2026</p>

        <p className="mt-4">
          SanayiDesk’i kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız.
          Hizmet, oto sanayi esnafına yönelik dükkan içi iş takibi içindir;
          resmi muhasebe veya e-fatura yerine geçmez.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">Hesap</h2>
        <p className="mt-2">
          Kayıt sırasında verdiğiniz bilgilerin doğru olmasından siz
          sorumlusunuz. Dükkan hesabınızı ve usta PIN’lerini güvende tutun.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">
          Deneme ve ücret
        </h2>
        <p className="mt-2">
          Yeni dükkanlar {TRIAL_DAYS} gün ücretsiz deneme ile başlar. Sonrasında
          kurucu fiyatı {MONTHLY_PRICE_LABEL}/ay ({PRICE_NOTE}) uygulanır. Fiyat
          ve ödeme koşulları{" "}
          <Link href="/fiyat" className="font-medium text-neutral-950 underline-offset-4 hover:underline">
            Fiyat
          </Link>{" "}
          sayfasında ve iletişim kanallarında duyurulur.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">
          Kullanım ve sorumluluk
        </h2>
        <p className="mt-2">
          Yazılım “olduğu gibi” sunulur. İş kararları, müşteri ilişkileri ve
          tahsilattan dükkan işletmecisi sorumludur. Hizmeti yasalara aykırı
          amaçlarla kullanamazsınız.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">İletişim</h2>
        <p className="mt-2">
          Sorularınız için{" "}
          <a
            href="mailto:destek@sanayidesk.com"
            className="font-medium text-neutral-950 underline-offset-4 hover:underline"
          >
            destek@sanayidesk.com
          </a>
        </p>

        <p className="mt-6 text-xs text-neutral-500">
          <Link href="/privacy" className="underline-offset-4 hover:underline">
            Gizlilik
          </Link>
        </p>
      </main>
    </MarketingShell>
  );
}
