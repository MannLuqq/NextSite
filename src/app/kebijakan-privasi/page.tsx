import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteContent } from "@/content/site-content";

export const metadata: Metadata = {
  title: `Kebijakan Privasi — ${siteContent.brand.name}`,
  description: `Informasi bagaimana ${siteContent.brand.name} mengumpulkan dan menjaga data pendaftar daftar tunggu sesuai UU PDP.`,
};

export default function PrivacyPolicyPage() {
  const { brand } = siteContent;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-semibold text-[#1B4332] hover:underline"
        >
          ← Kembali ke Halaman Utama
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-[#1C1917]">
          Kebijakan Privasi
        </h1>
        <p className="mt-2 text-sm text-[#57534E]">
          Berlaku untuk pengumpulan data daftar tunggu {brand.name}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-[#1C1917]">
          <section className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">
              1. Data Apa yang Kami Kumpulkan?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Saat kamu mendaftar di daftar tunggu {brand.name}, kami hanya
              meminta data yang benar-benar diperlukan, yaitu:{" "}
              <strong>nama lengkap</strong>, <strong>nomor WhatsApp</strong>,{" "}
              <strong>jenis usaha</strong>, dan <strong>kota/kabupaten</strong>.
              Kami juga mencatat sumber tautan (parameter UTM) untuk mengetahui
              konten media sosial mana yang paling membantu.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">
              2. Untuk Apa Data Tersebut Digunakan?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Data kamu hanya digunakan untuk mengabari lewat WhatsApp saat
              aplikasi {brand.name} siap dicoba, serta memahami kebutuhan
              pemilik usaha kecil agar aplikasi yang kami bangun tepat guna.
              Kami <strong>tidak pernah menjual, menyewakan, atau membagikan</strong>{" "}
              nomor WhatsApp kamu ke pihak ketiga.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">
              3. Hak Kamu Sesuai UU PDP
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Sesuai Undang-Undang Pelindungan Data Pribadi (UU PDP) di
              Indonesia, kamu berhak meminta kami untuk melihat, memperbarui,
              atau menghapus data dirimu dari daftar tunggu kapan saja.
            </p>
          </section>

          <section className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6">
            <h2 className="text-lg font-bold text-[#1B4332]">
              4. Kontak Permintaan Hapus Data
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
              Jika ingin menghapus atau mengubah data yang sudah dikirimkan,
              kamu bisa menghubungi kami melalui WhatsApp resmi atau email di{" "}
              <span className="font-semibold text-[#1C1917]">
                {brand.contactEmail}
              </span>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
