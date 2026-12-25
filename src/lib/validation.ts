export interface WaitlistPayload {
  name: string;
  whatsapp: string;
  businessType: string;
  city: string;
  utmSource?: string;
  utmCampaign?: string;
  website?: string; // honeypot field
}

/**
 * Membersihkan dan memvalidasi nomor WhatsApp Indonesia (08xx / +628xx / 628xx).
 * Mengembalikan nomor ternormalisasi (format 628...) jika valid, atau null jika tidak valid.
 */
export function normalizeIndonesianWhatsApp(raw: string): string | null {
  const cleaned = raw.replace(/[\s\-().]/g, "");

  let normalized = cleaned;
  if (normalized.startsWith("+62")) {
    normalized = "62" + normalized.slice(3);
  } else if (normalized.startsWith("0")) {
    normalized = "62" + normalized.slice(1);
  }

  // Nomor HP Indonesia diawali 628 dan panjang total 10-15 digit (misal 628123456789)
  if (!/^628[1-9][0-9]{7,11}$/.test(normalized)) {
    return null;
  }

  return normalized;
}

export function validateWaitlistInput(input: WaitlistPayload): {
  valid: boolean;
  error?: string;
  normalizedWhatsApp?: string;
} {
  const name = input.name?.trim() ?? "";
  const city = input.city?.trim() ?? "";
  const businessType = input.businessType?.trim() ?? "";
  const whatsapp = input.whatsapp?.trim() ?? "";

  if (name.length < 2 || name.length > 80) {
    return { valid: false, error: "Isi nama lengkap minimal 2 huruf ya." };
  }

  const normalizedWhatsApp = normalizeIndonesianWhatsApp(whatsapp);
  if (!normalizedWhatsApp) {
    return {
      valid: false,
      error: "Nomor WhatsApp tidak valid. Gunakan awalan 08xx atau +628xx.",
    };
  }

  if (!businessType) {
    return { valid: false, error: "Pilih jenis usahamu terlebih dahulu." };
  }

  if (city.length < 2 || city.length > 60) {
    return { valid: false, error: "Isi nama kota atau kabupaten usahamu ya." };
  }

  return { valid: true, normalizedWhatsApp };
}
