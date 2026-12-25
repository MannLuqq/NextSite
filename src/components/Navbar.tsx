import Link from "next/link";
import { siteContent } from "@/content/site-content";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E0D6] bg-[#FFFDF9]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-bold tracking-tight text-[#1B4332]"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#1B4332] text-sm font-bold text-[#FFFDF9]"
          >
            N
          </span>
          <span>{siteContent.brand.name}</span>
        </Link>

        <a
          href="#waitlist"
          className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#1B4332] px-4 py-2 text-sm font-semibold text-[#FFFDF9] transition-colors hover:bg-[#143326]"
        >
          {siteContent.nav.ctaLabel}
        </a>
      </div>
    </header>
  );
}
