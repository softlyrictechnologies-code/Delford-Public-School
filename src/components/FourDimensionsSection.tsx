import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DPS_DIMENSIONS } from '../data/schoolData';

export function FourDimensionsSection() {
  return (
    <section
      id="four-dimensions"
      aria-labelledby="four-dimensions-heading"
      className="bg-[#EDF5EA]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
              FOUR DPS DIMENSIONS
            </p>
            <h2
              id="four-dimensions-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem]"
            >
              Balanced Growth in Mind, Voice &amp; Character
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.72] text-[#4B5563]">
              Every school day integrates strong academics with character formation,
              clear English and Tamil expression, and learning beyond the classroom.
            </p>
          </div>

          <Link
            to="/academics#dimensions"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
          >
            <span>View Dimensions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {DPS_DIMENSIONS.map((dimension) => (
            <article
              key={dimension.id}
              className="flex flex-col rounded-3xl border border-[#174B78]/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <span
                className="text-xs font-bold tracking-widest tabular-nums"
                style={{ color: dimension.accentHex }}
              >
                {dimension.number}
              </span>

              <h3 className="mt-3 text-lg font-bold leading-snug text-[#174B78]">
                {dimension.title}
              </h3>

              <p className="mt-2 text-xs font-semibold leading-relaxed text-[#12263A]">
                {dimension.progression}
              </p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4B5563]">
                {dimension.description}
              </p>

              <div className="mt-5 border-t border-[#174B78]/10 pt-4">
                <Link
                  to={`/academics#${dimension.anchor}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Explore Dimension</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
