import { useState } from 'react';
import { Menu, Send, X } from 'lucide-react';
import { SITE_INFO, getSaratovOpenStatus } from '../data/lionData';

interface HeaderProps {
  onOpenBooking: (presetService?: string, presetPrice?: string) => void;
}

const NAV_LINKS = [
  { href: '#packages', label: 'Комплекты' },
  { href: '#services', label: 'Услуги' },
  { href: '#picker', label: 'Подбор' },
  { href: '#works', label: 'Работы' },
  { href: '#reviews', label: 'Отзывы' },
  { href: '#contacts', label: 'Контакты' },
];

export default function Header({ onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const status = getSaratovOpenStatus();

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#030304]/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1380px] items-center justify-between gap-2 px-4 sm:h-[74px] sm:gap-4 md:px-10">
        <a href="#top" className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3 group">
          <img
            src="images/lion-logo.jpg"
            alt="Логотип Lion Sound"
            className="h-9 w-9 rounded-full border border-white/20 bg-white object-cover transition-transform group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <div className="leading-none">
            <span className="font-display block text-[22px] tracking-tight text-white sm:text-[26px]">
              LION SOUND
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.12em] text-[#9FA3AC] sm:hidden">
              Саратов · Автозвук
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#9FA3AC] sm:block">
              Саратов · 12-й Новоузенский, 13
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-[#C3C5CA] transition-colors hover:text-white whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3.5">
          <div className="hidden items-center gap-2 text-[13px] text-[#C3C5CA] xl:flex whitespace-nowrap">
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen ? 'bg-emerald-400 live-dot-pulse' : 'bg-[#E5A924]'
              }`}
            />
            <span>{status.text}</span>
          </div>

          <a
            href={SITE_INFO.phoneHref}
            className="hidden text-[14.5px] font-bold tracking-tight text-white transition-colors hover:text-[#E5A924] sm:inline-block whitespace-nowrap"
          >
            {SITE_INFO.phoneDisplay}
          </a>

          <a
            href={SITE_INFO.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Написать в Telegram"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#030304]/45 text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924] sm:flex"
          >
            <Send className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="cursor-pointer rounded-full bg-[#E5A924] px-3.5 py-2 text-[12.5px] font-bold text-[#08080A] transition-colors hover:bg-[#F0BA3E] sm:px-5 sm:py-2.5 sm:text-[13.5px] whitespace-nowrap"
          >
            Записаться
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white sm:h-10 sm:w-10 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4 sm:h-5 sm:w-5" /> : <Menu className="h-4 w-4 sm:h-5 sm:w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0B0B0D] px-5 py-5 lg:hidden">
          <div className="mb-4 flex items-center justify-between text-[13px] text-[#9FA3AC]">
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpen ? 'bg-emerald-400' : 'bg-[#E5A924]'
                }`}
              />
              <span>{status.text}</span>
            </div>
            <a href={SITE_INFO.phoneHref} className="font-bold text-white">
              {SITE_INFO.phoneDisplay}
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl border border-white/10 bg-[#030304] px-3.5 py-2.5 text-sm font-medium text-[#E6E7EA]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <a
              href={SITE_INFO.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#030304] px-3.5 py-2.5 text-sm font-medium text-white"
            >
              <Send className="h-4 w-4 text-[#E5A924]" />
              <span>Telegram</span>
            </a>
            <a
              href={SITE_INFO.links.vk}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-[#030304] px-3.5 py-2.5 text-sm font-medium text-white"
            >
              ВКонтакте
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
