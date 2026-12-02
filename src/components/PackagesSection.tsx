import { ArrowRight } from 'lucide-react';
import { PACKAGE_COLUMNS } from '../data/lionData';

interface PackagesSectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

export default function PackagesSection({ onOpenBooking }: PackagesSectionProps) {
  return (
    <section id="packages" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Готовые связки
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">БАЗОВЫЙ МИНИМУМ</h2>

        <p className="mt-4 max-w-[560px] text-[15px] leading-[1.55] text-[#9FA3AC] md:text-[16px]">
          Два понятных сценария на старт: от тихой комфортной сцены в штатных местах до громкого проекта с усилителем и сабом.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          {PACKAGE_COLUMNS.map((col) => (
            <div
              key={col.id}
              className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-8 md:p-10"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#E5A924]">
                  {col.badgeText}
                </div>
                <h3 className="font-display mt-2 text-[52px] text-white sm:text-[64px]">
                  {col.title}
                </h3>
                <p className="mt-2 text-[14px] text-[#9FA3AC]">{col.subline}</p>

                <div className="mt-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
                  {col.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-baseline justify-between gap-4 py-4"
                    >
                      <div>
                        <div className="text-[15.5px] font-semibold text-white">
                          {item.name}
                        </div>
                        <div className="mt-0.5 text-[12.5px] text-[#8B909B]">
                          {item.note}
                        </div>
                      </div>
                      <div className="shrink-0 text-[15px] font-semibold text-[#E5A924] whitespace-nowrap">
                        {item.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking(`Комплект «${col.title}»`, col.items[0].price)
                  }
                  className="cursor-pointer group inline-flex items-center gap-3 rounded-full bg-[#E5A924] py-2.5 pl-6 pr-2.5 text-[14.5px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
                >
                  <span>{col.ctaLabel}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/12 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
