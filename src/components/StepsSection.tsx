import { PROCESS_STEPS } from '../data/lionData';

export default function StepsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10">
        <div className="flex items-center gap-3">
          <span className="h-[1.5px] w-5 bg-[#E5A924]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8B909B]">
            Как ставим
          </span>
        </div>

        <h2 className="editorial-section-title mt-3">ЧЕТЫРЕ ШАГА</h2>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {PROCESS_STEPS.map((step, idx) => (
            <div
              key={step.num}
              className={`border-t pt-6 ${
                idx === 0 ? 'border-[#E5A924]' : 'border-white/[0.12]'
              }`}
            >
              <div className="font-display text-[56px] leading-none text-white/15">
                {step.num}
              </div>
              <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.01em] text-white">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[14px] leading-[1.55] text-[#9FA3AC]">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
