import type { Metadata } from "next";
import Link from "next/link";
import { MarketingShell } from "@/components/landing/marketing-shell";

export const metadata: Metadata = {
  title: "Gizlilik",
};

export default function PrivacyPage() {
  return (
    <MarketingShell tone="light">
      <main className="mx-auto max-w-lg px-4 py-12 text-sm leading-6 text-neutral-700">
        <h1 className="text-2xl font-semibold text-neutral-950">Gizlilik</h1>
        <p className="mt-2 text-xs text-neutral-500">Son güncelleme: Aralık 2026</p>

        <p className="mt-4">
          SanayiDesk, oto sanayi dükkanlarının iş emri, müşteri iletişim bilgisi,
          tahsilat ve stok kayıtlarını yönetmesi için bir yazılım hizmetidir.
          Bu metin soft-launch döneminde uygulanan özet gizlilik bilgisidir.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">
          Hangi veriler işlenir?
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>Hesap: e-posta, ad soyad, telefon, dükkan adı ve adresi</li>
          <li>
            İşletme verisi: plaka, müşteri adı/telefon, iş emri, ödemeler, stok,
            usta ataması
          </li>
          <li>Teknik: oturum çerezleri, güvenlik ve hata günlükleri</li>
        </ul>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">
          Veri sorumlusu
        </h2>
        <p className="mt-2">
          Dükkanınızın müşteri ve iş kayıtları sizin işletmenize aittir. Platform
          altyapısı (Supabase vb.) üzerinden saklanır; SanayiDesk bu verileri
          üçüncü kişilere satmaz.
        </p>

        <h2 className="mt-6 text-base font-semibold text-neutral-950">Haklarınız</h2>
        <p className="mt-2">
          KVKK kapsamında erişim, düzeltme ve silme talepleriniz için{" "}
          <a
            href="mailto:destek@sanayidesk.com"
            className="font-medium text-neutral-950 underline-offset-4 hover:underline"
          >
            destek@sanayidesk.com
          </a>{" "}
          adresine yazabilirsiniz.
        </p>

        <p className="mt-6 text-xs text-neutral-500">
          Ayrıntılı sözleşme metinleri büyüdükçe güncellenebilir.{" "}
          <Link href="/terms" className="underline-offset-4 hover:underline">
            Kullanım şartları
          </Link>
        </p>
      </main>
    </MarketingShell>
  );
}
