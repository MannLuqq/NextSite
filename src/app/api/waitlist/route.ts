import { NextResponse } from "next/server";
import { validateWaitlistInput, type WaitlistPayload } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 menit
const RATE_LIMIT_MAX_REQUESTS = 5;
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return false;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi ya.",
      },
      { status: 429 }
    );
  }

  let body: WaitlistPayload;
  try {
    body = (await request.json()) as WaitlistPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Format data tidak valid." },
      { status: 400 }
    );
  }

  // Honeypot anti-spam: jika terisi oleh bot, abaikan secara diam-diam
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const check = validateWaitlistInput(body);
  if (!check.valid || !check.normalizedWhatsApp) {
    return NextResponse.json(
      { ok: false, error: check.error ?? "Data belum lengkap." },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseServiceKey) {
    console.error(
      "[waitlist] SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diatur."
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Sistem pendaftaran belum terhubung ke database. Silakan hubungi kami lewat WhatsApp ya.",
      },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/waitlist_signups`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        name: body.name.trim(),
        whatsapp: check.normalizedWhatsApp,
        business_type: body.businessType.trim(),
        city: body.city.trim(),
        utm_source: body.utmSource?.trim() || null,
        utm_campaign: body.utmCampaign?.trim() || null,
      }),
    });

    if (res.status === 409) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Nomor WhatsApp ini sudah terdaftar di daftar tunggu. Kami akan segera mengabari!",
        },
        { status: 409 }
      );
    }

    if (!res.ok) {
      const text = await res.text();
      console.error("[waitlist] Supabase error:", res.status, text);
      return NextResponse.json(
        {
          ok: false,
          error: "Gagal menyimpan data. Coba beberapa saat lagi ya.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[waitlist] Unexpected error:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "Terjadi gangguan koneksi ke server. Coba lagi sebentar ya.",
      },
      { status: 500 }
    );
  }
}
