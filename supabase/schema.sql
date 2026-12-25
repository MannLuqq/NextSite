-- Jalankan SQL ini di Supabase SQL Editor untuk membuat tabel waitlist

create table if not exists public.waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  whatsapp text not null,
  business_type text not null,
  city text not null,
  utm_source text,
  utm_campaign text,
  created_at timestamptz not null default now()
);

-- Mencegah duplikasi nomor WhatsApp yang sama mendaftar berkali-kali
create unique index if not exists waitlist_signups_whatsapp_idx
  on public.waitlist_signups (whatsapp);

-- Aktifkan Row Level Security (akses hanya lewat Service Role Key di server Next.js)
alter table public.waitlist_signups enable row level security;
