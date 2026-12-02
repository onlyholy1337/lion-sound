import { useState } from 'react';
import { ArrowRight, ExternalLink, Send, X } from 'lucide-react';
import { SITE_INFO, WORK_GALLERY, WorkGalleryItem } from '../data/lionData';

interface WorksGallerySectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

export default function WorksGallerySection({
  onOpenBooking,
}: WorksGallerySectionProps) {
  const [activeWork, setActiveWork] = useState<WorkGalleryItem | null>(null);

  return (
    <section id="works" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Направления и проекты
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">РАБОТЫ</h2>

        <p className="mt-4 max-w-[540px] text-[15px] leading-[1.55] text-[#9FA3AC] md:text-[16px]">
          Работаем ежедневно с 10:00 до 19:00 по предварительной записи. На сайте сразу покажем, как можно оформить ваши фото из бокса и готовые инсталляции.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <a
            href={SITE_INFO.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030304]/45 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Telegram</span>
          </a>
          <a
            href={SITE_INFO.links.vk}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030304]/45 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
          >
            <span>ВКонтакте</span>
          </a>
          <a
            href={SITE_INFO.links.dgis}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#030304]/45 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
          >
            <span>2ГИС</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORK_GALLERY.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveWork(item)}
              className="cursor-pointer group flex flex-col overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#0B0B0D] text-left transition-colors hover:border-white/25"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121316]">
                <img
                  src={item.image}
                  alt={`${item.car} — ${item.work}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#030304]/70 text-white backdrop-blur-md transition-colors group-hover:border-[#E5A924] group-hover:bg-[#E5A924] group-hover:text-[#08080A]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>

              <div className="p-5">
                <div className="text-[16px] font-semibold text-white">
                  {item.car}
                </div>
                <div className="mt-1 text-[13px] text-[#9FA3AC]">{item.work}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeWork && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActiveWork(null)}
        >
          <div
            className="w-full max-w-[680px] overflow-hidden rounded-[26px] border border-white/15 bg-[#0B0B0D] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#121316]">
              <img
                src={activeWork.image}
                alt={activeWork.car}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveWork(null)}
                aria-label="Закрыть окно"
                className="cursor-pointer absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#030304]/75 text-white hover:border-[#E5A924]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#E5A924]">
                <span>{activeWork.tag}</span>
                <span className="text-[#6B707A]">·</span>
                <span className="text-[#9FA3AC]">Срок: {activeWork.duration}</span>
              </div>
              <h3 className="mt-2 text-[24px] font-bold text-white">
                {activeWork.car}
              </h3>
              <div className="mt-1 text-[15px] font-medium text-[#D0D3DA]">
                {activeWork.work}
              </div>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#9FA3AC]">
                {activeWork.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = `${activeWork.car} (${activeWork.work})`;
                    setActiveWork(null);
                    onOpenBooking(title);
                  }}
                  className="cursor-pointer inline-flex items-center gap-2.5 rounded-full bg-[#E5A924] px-6 py-2.5 text-[14px] font-bold text-[#08080A] hover:bg-[#F0BA3E]"
                >
                  <span>Хочу так же на свою машину</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
