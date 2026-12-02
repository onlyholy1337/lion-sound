import { BRAND_STRIP } from '../data/lionData';

export default function BrandStripSection() {
  return (
    <section className="py-12 md:py-20">
      <div className="mx-auto max-w-[1380px] px-5 text-center md:px-10">
        <div className="font-brand flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[22px] tracking-tight text-white sm:text-[32px] md:text-[42px] lg:text-[48px]">
          {BRAND_STRIP.map((brand, idx) => (
            <span key={brand} className="inline-flex items-center gap-5">
              <span>{brand}</span>
              {idx < BRAND_STRIP.length - 1 && (
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5A924]" />
              )}
            </span>
          ))}
        </div>

        <p className="mx-auto mt-5 max-w-[540px] text-[14.5px] leading-[1.6] text-[#9FA3AC] md:text-[15.5px]">
          Подбираем связку под любые жанры и бюджет, чтобы акустика играла чисто без наводок, просадов и сгоревших катушек.
        </p>
      </div>
    </section>
  );
}
