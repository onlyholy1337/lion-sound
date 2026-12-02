import { useState } from 'react';
import { ArrowRight, Volume2 } from 'lucide-react';
import { HERO_MODES, HERO_TRUST_ITEMS, SITE_INFO } from '../data/lionData';

interface HeroSectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeId, setActiveId] = useState<string>(HERO_MODES[0].id);
  const mode = HERO_MODES.find((m) => m.id === activeId) ?? HERO_MODES[0];

  return (
    <section id="top" className="relative overflow-hidden bg-[#030304] pt-4 md:pt-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-6%] top-[14%] h-[540px] w-[760px] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,169,36,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(3,3,4,0) 75%)',
        }}
      />

      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <h1 className="sr-only">
          Студия автозвука и шумоизоляции {SITE_INFO.brand} в Саратове на 12-м Новоузенском проезде, 13
        </h1>

        <div className="relative z-0 select-none text-center">
          <div
            className="font-display text-[#E8E9EC] tracking-[-0.02em] transition-all duration-300"
            style={{
              fontSize: 'clamp(4.2rem, 14.5vw, 13.4rem)',
              lineHeight: 0.84,
            }}
          >
            {mode.displayWord}
          </div>
        </div>

        <div className="relative z-10 -mt-5 grid grid-cols-1 items-end gap-8 md:-mt-14 lg:-mt-24 lg:grid-cols-12 lg:gap-4">
          <div className="relative z-20 order-2 pb-2 lg:order-1 lg:col-span-5 lg:pb-10">
            <h2 className="text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-white sm:text-[36px] md:text-[40px]">
              {mode.headline}
            </h2>

            <p className="mt-3.5 max-w-[440px] text-[15px] leading-[1.55] text-[#B8BCC6] md:text-[16px]">
              {mode.subtitle}
            </p>

            <div className="mt-6 flex max-w-[470px] flex-wrap gap-2">
              {HERO_MODES.map((item) => {
                const isActive = item.id === mode.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`cursor-pointer inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13.5px] font-medium transition-all ${
                      isActive
                        ? 'border-white bg-white text-[#08080A] shadow-[0_8px_24px_rgba(255,255,255,0.12)]'
                        : 'border-white/25 bg-[#030304]/60 text-[#C3C5CA] hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#E5A924]" />}
                    <span>{item.pillLabel}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  onOpenBooking(`${mode.pillLabel}: ${mode.calloutTitle}`, mode.priceLabel)
                }
                className="cursor-pointer group inline-flex items-center gap-3 rounded-full bg-[#E5A924] py-2.5 pl-6 pr-2.5 text-[15px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
              >
                <span>{mode.ctaLabel}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/12 transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              <div className="leading-tight">
                <span className="block text-[12px] text-[#9FA3AC]">
                  {mode.calloutBadge} · работа с настройкой
                </span>
                <span className="block text-[17px] font-bold text-white">
                  {mode.priceLabel}
                </span>
              </div>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 lg:col-span-7">
            <div className="relative mx-auto w-full max-w-[780px] lg:ml-auto lg:mr-0">
              <img
                src="images/lion-hero-car.png"
                alt="Автомобиль в студии автозвука Lion Sound"
                className="relative z-10 block h-auto w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#030304] via-[#030304]/60 to-transparent"
              />

              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full sm:block"
              >
                <line
                  x1={mode.pinX}
                  y1={mode.pinY}
                  x2="78"
                  y2="76"
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="0.22"
                />
              </svg>

              <div
                aria-hidden="true"
                style={{ left: `${mode.pinX}%`, top: `${mode.pinY}%` }}
                className="pointer-events-none absolute z-20 hidden -translate-x-1/2 -translate-y-1/2 sm:block"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/25 backdrop-blur-xs">
                  <span className="h-2 w-2 rounded-full bg-[#E5A924] ring-2 ring-white" />
                </span>
              </div>

              <div className="relative z-30 mt-3 sm:mt-0 sm:absolute sm:bottom-6 sm:right-2 md:right-4 sm:w-[276px] rounded-2xl border border-white/15 bg-[#121317]/82 p-3.5 backdrop-blur-md shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
                <div className="flex items-center justify-between text-[11px] font-medium text-[#9FA3AC]">
                  <span className="inline-flex items-center gap-1.5 text-[#E5A924]">
                    <Volume2 className="h-3.5 w-3.5" />
                    {mode.calloutBadge}
                  </span>
                  <span>{mode.calloutTime}</span>
                </div>
                <div className="mt-1.5 text-[14.5px] font-semibold text-white">
                  {mode.calloutTitle}
                </div>
                <div className="mt-0.5 text-[12px] leading-snug text-[#9FA3AC]">
                  {mode.calloutNote}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.08] py-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {HERO_TRUST_ITEMS.map((item, idx) => (
              <div
                key={item.lead}
                className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13.5px]"
              >
                <span
                  className={`font-display text-[22px] tracking-wide ${
                    idx === 0 ? 'text-[#E5A924]' : 'text-white'
                  }`}
                >
                  {item.lead}
                </span>
                <span className="text-[#9FA3AC]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
