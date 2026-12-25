"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl, siteContent } from "@/content/site-content";

export function StickyMobileCta() {
  const [hideBar, setHideBar] = useState(false);

  useEffect(() => {
    const target = document.getElementById("waitlist");
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setHideBar(entry.isIntersecting);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  if (hideBar) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E7E0D6] bg-[#FFFDF9]/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] backdrop-blur-sm md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#waitlist"
          className="flex min-h-[48px] flex-1 items-center justify-center rounded-xl bg-[#D95D39] px-4 py-2.5 text-sm font-bold text-[#FFFDF9] transition-colors hover:bg-[#C24D2B]"
        >
          {siteContent.stickyMobile.waitlistLabel}
        </a>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#1B4332] bg-[#FFFDF9] px-4 py-2.5 text-sm font-semibold text-[#1B4332] transition-colors hover:bg-[#F5F1EA]"
        >
          {siteContent.stickyMobile.whatsappLabel}
        </a>
      </div>
    </div>
  );
}
