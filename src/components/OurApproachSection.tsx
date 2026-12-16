import { APPROACH_PILLARS } from '../data/schoolData';

export function OurApproachSection() {
  return (
    <section
      id="our-approach"
      aria-labelledby="our-approach-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
            OUR APPROACH
          </p>
          <h2
            id="our-approach-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem]"
          >
            Learn · Lead · Grow
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.72] text-[#4B5563]">
            Our daily educational cycle moves from attentive teaching to student ownership
            and lasting personal maturity.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {APPROACH_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className="flex flex-col rounded-3xl border border-[#174B78]/10 p-7 shadow-sm transition-all hover:-translate-y-0.5"
              style={{ backgroundColor: pillar.softBgHex }}
            >
              <div className="flex items-center justify-between gap-4">
                <span
                  className="text-xl font-extrabold tracking-wide"
                  style={{ color: pillar.accentHex }}
                >
                  {pillar.label}
                </span>
                <span className="text-xs font-semibold text-[#6B7280] tabular-nums">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-4 text-base font-bold leading-snug text-[#12263A]">
                {pillar.summary}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-[1.7] text-[#4B5563]">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
