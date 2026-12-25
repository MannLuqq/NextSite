import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { HeroMockup } from "@/components/HeroMockup";
import { Navbar } from "@/components/Navbar";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { FeatureIcon, ProblemIllustration } from "@/components/SectionIcons";
import { StickyMobileCta } from "@/components/StickyMobileCta";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getWhatsAppUrl, siteContent } from "@/content/site-content";

export default function HomePage() {
  const {
    hero,
    problems,
    features,
    howItWorks,
    roadmap,
    founder,
    faq,
    waitlist,
  } = siteContent;

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO */}
        <section className="mx-auto max-w-5xl px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
          <div className="grid items-center gap-12 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="inline-block rounded-full border border-[#E7E0D6] bg-[#F5F1EA] px-3.5 py-1 text-xs font-semibold text-[#1B4332]">
                {hero.badge}
              </span>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#1C1917] sm:text-4xl lg:text-[2.75rem]">
                {hero.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#57534E] sm:text-lg">
                {hero.subtitle}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#waitlist"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl bg-[#D95D39] px-6 py-3.5 text-base font-bold text-[#FFFDF9] shadow-sm transition-colors hover:bg-[#C24D2B]"
                >
                  {hero.primaryCta}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-[#1B4332] bg-[#FFFDF9] px-6 py-3.5 text-base font-semibold text-[#1B4332] transition-colors hover:bg-[#F5F1EA]"
                >
                  {hero.secondaryCta}
                </a>
              </div>

              <p className="mt-3 text-xs text-[#57534E] sm:text-sm">
                {hero.note}
              </p>
            </div>

            <div className="md:col-span-5">
              <HeroMockup />
            </div>
          </div>
        </section>

        {/* 2. MASALAH */}
        <section className="border-y border-[#E7E0D6] bg-[#F5F1EA] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D95D39]">
                  {problems.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {problems.title}
                </h2>
                <p className="mt-3 text-base text-[#57534E]">
                  {problems.subtitle}
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {problems.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6"
                  >
                    <ProblemIllustration id={item.id} />
                    <h3 className="mt-4 text-lg font-bold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 3. SOLUSI / FITUR */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  {features.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {features.title}
                </h2>
                <p className="mt-3 text-base text-[#57534E]">
                  {features.subtitle}
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {features.items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5F1EA]">
                      <FeatureIcon id={item.id} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#1C1917]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 4. CARA KERJA */}
        <section className="border-y border-[#E7E0D6] bg-[#F5F1EA] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  {howItWorks.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {howItWorks.title}
                </h2>
                <p className="mt-3 text-base text-[#57534E]">
                  {howItWorks.subtitle}
                </p>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {howItWorks.steps.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-[#E7E0D6] bg-[#FFFDF9] p-6"
                  >
                    <span className="inline-block rounded-lg bg-[#1B4332]/10 px-2.5 py-1 text-xs font-bold text-[#1B4332]">
                      Langkah {step.number}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-[#1C1917]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57534E] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 5. ROADMAP MODULAR */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  {roadmap.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {roadmap.title}
                </h2>
                <p className="mt-3 text-base text-[#57534E]">
                  {roadmap.subtitle}
                </p>
              </div>

              <div className="mt-10 space-y-3">
                {roadmap.stages.map((stage, index) => (
                  <div
                    key={stage.title}
                    className={`flex flex-col justify-between gap-3 rounded-2xl border p-5 sm:flex-row sm:items-center ${
                      index === 0
                        ? "border-[#1B4332]/30 bg-[#F5F1EA]"
                        : "border-[#E7E0D6] bg-[#FFFDF9]"
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-[#D95D39]">
                        {stage.phase}
                      </p>
                      <h3 className="mt-0.5 text-base font-bold text-[#1C1917] sm:text-lg">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#57534E]">
                        {stage.description}
                      </p>
                    </div>
                    <span
                      className={`inline-flex w-fit shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        index === 0
                          ? "bg-[#1B4332] text-[#FFFDF9]"
                          : "bg-[#F5F1EA] text-[#57534E]"
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 6. TENTANG KAMI / CERITA FOUNDER */}
        <section className="border-y border-[#E7E0D6] bg-[#F5F1EA] py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <div className="flex aspect-square w-full max-w-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#C7BEB0] bg-[#FFFDF9] p-6 text-center">
                    <span className="text-sm font-semibold text-[#57534E]">
                      {founder.photoPlaceholderLabel}
                    </span>
                  </div>
                </div>
                <div className="md:col-span-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                    {founder.eyebrow}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                    {founder.title}
                  </h2>
                  <div className="mt-4 space-y-3 text-base leading-relaxed text-[#57534E]">
                    {founder.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-[#E7E0D6] pt-4">
                    <p className="text-sm font-bold text-[#1C1917]">
                      {founder.founderName}
                    </p>
                    <p className="text-xs text-[#57534E]">
                      {founder.founderRole}
                    </p>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 7. FAQ */}
        <section className="py-14 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                  {faq.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {faq.title}
                </h2>
              </div>

              <div className="mt-8">
                <FaqAccordion items={faq.items} />
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 8. CTA PENUTUP + FORM WAITLIST */}
        <section
          id="waitlist"
          className="scroll-mt-20 border-t border-[#E7E0D6] bg-[#F5F1EA] py-14 sm:py-20"
        >
          <div className="mx-auto max-w-xl px-4 sm:px-6">
            <RevealOnScroll>
              <div className="text-center">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D95D39]">
                  {waitlist.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
                  {waitlist.title}
                </h2>
                <p className="mt-3 text-base text-[#57534E]">
                  {waitlist.subtitle}
                </p>
              </div>

              <div className="mt-8">
                <WaitlistForm />
              </div>
            </RevealOnScroll>
          </div>
        </section>
      </main>

      <Footer />
      <StickyMobileCta />
    </>
  );
}
