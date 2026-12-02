import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/lionData';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Частые вопросы
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">ВОПРОСЫ</h2>

        <div className="mt-10 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="cursor-pointer flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                >
                  <span className="text-[17px] font-semibold text-white sm:text-[20px]">
                    {item.question}
                  </span>
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? 'rotate-180 border-[#E5A924] bg-[#E5A924] text-[#08080A]'
                        : 'border-white/20 text-white'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <p className="max-w-[840px] pb-6 text-[15px] leading-[1.6] text-[#9FA3AC]">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
