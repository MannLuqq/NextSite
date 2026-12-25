import { siteContent } from "@/content/site-content";

export function HeroMockup() {
  const { mockup } = siteContent.hero;

  return (
    <div
      aria-label="Contoh tampilan aplikasi kasir di HP"
      className="mx-auto w-full max-w-[300px] rounded-[2rem] border-4 border-[#1C1917] bg-[#FFFDF9] p-3.5 shadow-lg"
    >
      {/* Notch / speaker */}
      <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-[#E7E0D6]" />

      {/* App Header */}
      <div className="rounded-xl bg-[#1B4332] p-3.5 text-[#FFFDF9]">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">{mockup.shopName}</span>
          <span className="rounded-full bg-[#FFFDF9]/15 px-2 py-0.5 text-[11px] font-medium">
            Kasir
          </span>
        </div>
        <p className="mt-1 text-[11px] text-[#FFFDF9]/80">{mockup.dateLabel}</p>
      </div>

      {/* Cart Items */}
      <div className="mt-3 space-y-2">
        {mockup.items.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-xl border border-[#E7E0D6] bg-[#F5F1EA]/60 px-3 py-2.5"
          >
            <div>
              <p className="text-xs font-semibold text-[#1C1917]">{item.name}</p>
              <p className="text-[11px] text-[#57534E]">Jumlah: {item.qty}</p>
            </div>
            <span className="text-xs font-bold text-[#1B4332]">{item.price}</span>
          </div>
        ))}
      </div>

      {/* Total & Action */}
      <div className="mt-3 rounded-xl border border-[#E7E0D6] bg-[#FFFDF9] p-3">
        <div className="flex items-center justify-between text-xs text-[#57534E]">
          <span>{mockup.totalLabel}</span>
          <span className="text-base font-bold text-[#1C1917]">
            {mockup.totalValue}
          </span>
        </div>
        <div className="mt-2.5 rounded-lg bg-[#D95D39] py-2 text-center text-xs font-semibold text-[#FFFDF9]">
          {mockup.actionLabel}
        </div>
      </div>
    </div>
  );
}
