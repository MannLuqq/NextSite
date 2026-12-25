"use client";

import { useState } from "react";

interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E7E0D6] rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#1C1917] transition-colors hover:bg-[#F5F1EA]/50 sm:px-6 sm:py-5"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5F1EA] text-lg font-medium text-[#1B4332]"
              >
                {isOpen ? "−" : "+"}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 text-sm leading-relaxed text-[#57534E] sm:px-6 sm:text-base">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
