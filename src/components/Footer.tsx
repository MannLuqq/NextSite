import Link from "next/link";
import { getWhatsAppUrl, siteContent } from "@/content/site-content";

export function Footer() {
  const { brand, footer } = siteContent;

  return (
    <footer className="border-t border-[#E7E0D6] bg-[#F5F1EA] pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#1B4332]">
              {brand.name}
            </p>
            <p className="mt-1 text-sm text-[#57534E]">{brand.tagline}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#57534E]">
              {footer.copyrightNote}
            </p>
          </div>

          <div className="flex flex-col gap-3 text-sm sm:items-end">
            <div className="flex flex-wrap gap-4 font-medium text-[#1C1917]">
              <a
                href={brand.social.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[#1B4332] hover:underline"
              >
                TikTok ({brand.social.tiktokHandle})
              </a>
              <a
                href={brand.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[#1B4332] hover:underline"
              >
                Instagram ({brand.social.instagramHandle})
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-offset-4 hover:text-[#1B4332] hover:underline"
              >
                WhatsApp
              </a>
            </div>
            <Link
              href="/kebijakan-privasi"
              className="text-xs text-[#57534E] underline underline-offset-2 hover:text-[#1C1917]"
            >
              Kebijakan Privasi
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
