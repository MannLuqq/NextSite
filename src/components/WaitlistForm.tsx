"use client";

import Link from "next/link";
import { useState } from "react";
import { getWhatsAppUrl, siteContent } from "@/content/site-content";
import { validateWaitlistInput } from "@/lib/validation";

export function WaitlistForm() {
  const { waitlist } = siteContent;

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [businessType, setBusinessType] = useState<string>(
    waitlist.businessTypes[0]
  );
  const [city, setCity] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    const check = validateWaitlistInput({
      name,
      whatsapp,
      businessType,
      city,
      website,
    });

    if (!check.valid) {
      setErrorMessage(check.error ?? "Mohon periksa kembali data yang diisi.");
      return;
    }

    setSubmitting(true);
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source") ?? "";
    const utmCampaign = params.get("utm_campaign") ?? "";

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          whatsapp: whatsapp.trim(),
          businessType,
          city: city.trim(),
          utmSource,
          utmCampaign,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ?? "Maaf, terjadi kendala. Coba beberapa saat lagi ya."
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage(
        "Koneksi terputus. Pastikan internet aktif lalu coba kirim ulang ya."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#1B4332]/20 bg-[#FFFDF9] p-6 text-center shadow-sm sm:p-8">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B4332]/10 text-[#1B4332]">
          <svg
            aria-hidden="true"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-[#1C1917]">
          {waitlist.successTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
          {waitlist.successMessage}
        </p>
        <a
          href={getWhatsAppUrl(
            `Halo tim ${siteContent.brand.name}, saya ${name} baru saja daftar waitlist. Mau tanya-tanya sekalian.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#1B4332] px-5 py-3 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#1B4332] hover:text-[#FFFDF9]"
        >
          Ngobrol dengan Tim via WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-5 shadow-sm sm:p-8"
    >
      {/* Honeypot anti-spam (disembunyikan dari pengguna asli) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="waitlist-name"
            className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
          >
            Nama Lengkap
          </label>
          <input
            id="waitlist-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Contoh: Budi Santoso"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-[#D6CEC2] bg-[#FFFDF9] px-4 py-3 text-base text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20"
          />
        </div>

        <div>
          <label
            htmlFor="waitlist-whatsapp"
            className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
          >
            Nomor WhatsApp
          </label>
          <input
            id="waitlist-whatsapp"
            name="whatsapp"
            type="tel"
            inputMode="tel"
            required
            autoComplete="tel"
            placeholder="Contoh: 081234567890"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="min-h-[48px] w-full rounded-xl border border-[#D6CEC2] bg-[#FFFDF9] px-4 py-3 text-base text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20"
          />
          <p className="mt-1 text-xs text-[#57534E]">
            Gunakan awalan 08xx atau +628xx.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="waitlist-business"
              className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
            >
              Jenis Usaha
            </label>
            <select
              id="waitlist-business"
              name="businessType"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#D6CEC2] bg-[#FFFDF9] px-4 py-3 text-base text-[#1C1917] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20"
            >
              {waitlist.businessTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="waitlist-city"
              className="mb-1.5 block text-sm font-semibold text-[#1C1917]"
            >
              Kota / Kabupaten
            </label>
            <input
              id="waitlist-city"
              name="city"
              type="text"
              required
              autoComplete="address-level2"
              placeholder="Contoh: Surabaya"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#D6CEC2] bg-[#FFFDF9] px-4 py-3 text-base text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/20"
            />
          </div>
        </div>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 min-h-[52px] w-full cursor-pointer rounded-xl bg-[#D95D39] px-6 py-3.5 text-base font-bold text-[#FFFDF9] shadow-sm transition-colors hover:bg-[#C24D2B] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? waitlist.submittingLabel : waitlist.submitLabel}
      </button>

      <p className="mt-3 text-center text-xs text-[#57534E]">
        {waitlist.privacyNote}{" "}
        <Link
          href="/kebijakan-privasi"
          className="font-medium text-[#1B4332] underline underline-offset-2"
        >
          {waitlist.privacyLinkText}
        </Link>
        .
      </p>
    </form>
  );
}
