import { ArrowRight, Star } from 'lucide-react';
import { CLIENT_REVIEWS, SITE_INFO } from '../data/lionData';

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Отзывы клиентов
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">ОТЗЫВЫ</h2>

        <div className="mt-7 flex flex-wrap items-center gap-6 md:gap-8">
          <div className="font-display text-[88px] leading-none text-white sm:text-[108px]">
            {SITE_INFO.rating}
          </div>

          <div className="flex items-center gap-1.5 text-[#E5A924]">
            {[0, 1, 2, 3, 4].map((s) => (
              <Star key={s} className="h-5 w-5 fill-[#E5A924] text-[#E5A924]" />
            ))}
          </div>

          <div className="text-[14.5px] leading-snug text-[#9FA3AC]">
            <div className="font-medium text-white">17 оценок на 2ГИС</div>
            <div>14 отзывов без единой претензии</div>
          </div>

          <a
            href={SITE_INFO.links.dgis}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-[#030304]/45 px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-[#E5A924] hover:text-[#E5A924]"
          >
            <span>Все отзывы</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CLIENT_REVIEWS.map((rev) => (
            <article
              key={rev.id}
              className="flex flex-col justify-between rounded-[22px] border border-white/[0.08] bg-[#0B0B0D] p-6 sm:p-8"
            >
              <p className="text-[17px] font-medium leading-[1.48] text-[#F1F2F4]">
                «{rev.quote}»
              </p>

              <div className="mt-8 border-t border-white/[0.06] pt-4">
                <div className="text-[14.5px] font-semibold text-white">
                  {rev.author}
                </div>
                <div className="mt-0.5 text-[12.5px] text-[#8B909B]">
                  {rev.meta}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
