import { ArrowRight, ExternalLink, Send } from 'lucide-react';
import { SITE_INFO, getSaratovOpenStatus } from '../data/lionData';

interface ContactsSectionProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

export default function ContactsSection({ onOpenBooking }: ContactsSectionProps) {
  const status = getSaratovOpenStatus();

  return (
    <section id="contacts" className="pb-14 pt-16 md:pb-20 md:pt-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Саратов · студия автозвука
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">ПРИЕЗЖАЙТЕ</h2>

        <p className="mt-4 max-w-[520px] text-[15px] leading-[1.55] text-[#9FA3AC] md:text-[16px]">
          Принимаем по предварительной записи без ожидания в очереди. Заранее обсудим компоненты, сроки и цену работ.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#0B0B0D] p-7 sm:p-9">
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-[48px] text-white sm:text-[58px]">
                  ОКТЯБРЬСКИЙ
                </h3>
                <span className="text-[14px] text-[#8B909B]">
                  {SITE_INFO.district}
                </span>
              </div>

              <div className="mt-3 text-[22px] font-semibold text-white">
                {SITE_INFO.address}
              </div>

              <div className="mt-3 flex items-center gap-2.5 text-[14px] text-[#9FA3AC]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? 'bg-emerald-400' : 'bg-[#E5A924]'
                  }`}
                />
                <span>{SITE_INFO.scheduleFull}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center rounded-full bg-[#E5A924] px-6 py-3 text-[14.5px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
              >
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={SITE_INFO.links.dgis}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[14.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
              >
                <span>Маршрут в 2ГИС</span>
                <ExternalLink className="h-4 w-4 opacity-70" />
              </a>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#0B0B0D] p-7 sm:p-9">
            <div>
              <div className="flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-[48px] text-white sm:text-[58px]">
                  ПОДБОР И ЗАПИСЬ
                </h3>
                <span className="text-[14px] text-[#8B909B]">
                  отвечаем в мессенджерах
                </span>
              </div>

              <div className="mt-3 text-[22px] font-semibold text-white">
                Поможем собрать систему под ваш бюджет
              </div>

              <div className="mt-3 text-[14px] text-[#9FA3AC]">
                Напишите модель автомобиля и желаемый результат. Предложим варианты по акустике, шумке или охране.
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE_INFO.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14.5px] font-bold text-[#08080A] transition-colors hover:bg-[#E5A924]"
              >
                <Send className="h-4 w-4" />
                <span>Написать в Telegram</span>
              </a>
              <a
                href={SITE_INFO.links.vk}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-[14.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
              >
                ВКонтакте
              </a>
              <a
                href={SITE_INFO.cityPhoneHref}
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-[14.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
              >
                {SITE_INFO.cityPhoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="cursor-pointer group inline-flex items-center gap-3 rounded-full bg-[#E5A924] py-2.5 pl-6 pr-2.5 text-[15px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E]"
          >
            <span>Записаться на установку</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/12 transition-transform group-hover:translate-x-0.5">
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-6 text-[14px] text-[#9FA3AC]">
            <a
              href={SITE_INFO.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Telegram
            </a>
            <a
              href={SITE_INFO.links.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              ВКонтакте
            </a>
            <a
              href={SITE_INFO.links.dgis}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              2ГИС
            </a>
          </div>
        </div>

        <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-6 text-[12.5px] text-[#6B707A] sm:flex-row">
          <span>
            © {new Date().getFullYear()} Студия автозвука {SITE_INFO.brand} · {SITE_INFO.fullAddress}
          </span>
          <span>
            {SITE_INFO.phoneDisplay} · {SITE_INFO.cityPhoneDisplay}
          </span>
        </footer>
      </div>
    </section>
  );
}
