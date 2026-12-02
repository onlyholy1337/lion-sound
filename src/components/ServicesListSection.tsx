import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { EDITORIAL_SERVICES } from '../data/lionData';

interface ServicesListSectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

export default function ServicesListSection({
  onOpenBooking,
}: ServicesListSectionProps) {
  const [expandedNum, setExpandedNum] = useState<string | null>(null);

  return (
    <section id="services" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Что ставим и настраиваем
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">УСЛУГИ</h2>

        <p className="mt-4 max-w-[540px] text-[15px] leading-[1.55] text-[#9FA3AC] md:text-[16px]">
          Цены «от» за установку. Точный расчёт с материалами и проставками скажем сразу, когда назовёте марку машины и задачу.
        </p>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {EDITORIAL_SERVICES.map((srv) => {
            const isOpen = expandedNum === srv.num;
            return (
              <div key={srv.num} className="group">
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setExpandedNum(isOpen ? null : srv.num)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setExpandedNum(isOpen ? null : srv.num);
                    }
                  }}
                  className="grid cursor-pointer grid-cols-1 items-center gap-3 py-5 transition-colors hover:bg-white/[0.02] md:grid-cols-12 md:gap-6 md:px-2 md:py-6"
                >
                  <div className="flex items-baseline gap-5 md:col-span-5">
                    <span className="w-7 shrink-0 text-[12px] font-medium tabular-nums text-[#6B707A]">
                      {srv.num}
                    </span>
                    <h3 className="font-display text-[36px] text-white transition-colors group-hover:text-[#E5A924] sm:text-[46px] lg:text-[54px]">
                      {srv.title}
                    </h3>
                  </div>

                  <p className="text-[14px] leading-[1.5] text-[#9FA3AC] md:col-span-4">
                    {srv.summary}
                  </p>

                  <div className="flex items-center justify-between gap-4 pt-1 md:col-span-3 md:justify-end md:pt-0">
                    <span className="text-[16px] font-bold text-white whitespace-nowrap">
                      {srv.price}
                    </span>
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isOpen
                          ? 'rotate-180 border-[#E5A924] bg-[#E5A924] text-[#08080A]'
                          : 'border-white/20 text-white group-hover:border-[#E5A924] group-hover:text-[#E5A924]'
                      }`}
                    >
                      {isOpen ? <ChevronDown className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </span>
                  </div>
                </div>

                {isOpen && (
                  <div className="border-t border-white/[0.06] bg-[#0B0B0D] px-4 py-6 md:px-14">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      <ul className="space-y-2.5 lg:col-span-8">
                        {srv.details.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2.5 text-[14px] text-[#D7DAE0]"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E5A924]" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
                        <span className="text-[12.5px] text-[#9FA3AC]">
                          {srv.warranty}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenBooking(srv.title, srv.price);
                          }}
                          className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-[#E5A924] px-5 py-2.5 text-[13.5px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
                        >
                          <span>Записаться на установку</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
