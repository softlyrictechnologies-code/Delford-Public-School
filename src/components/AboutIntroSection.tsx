import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { HOMEPAGE_MEDIA, SCHOOL_INFO } from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

export function AboutIntroSection() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Authentic Classroom / Community Image */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-[#FFF9EF] p-2.5 shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
              <MediaFrame
                src={HOMEPAGE_MEDIA.teachersStudents.src}
                alt={HOMEPAGE_MEDIA.teachersStudents.alt}
                fallbackTitle={SCHOOL_INFO.name}
                className="aspect-[16/10] w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Right: Warm Editorial Story */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ABOUT DELFORD · {SCHOOL_INFO.shortLocation}</span>
            </p>

            <h2
              id="about-intro-heading"
              className="mt-3 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.2]"
            >
              Rooted in Pattukkottai, Focused on Every Child&apos;s Future
            </h2>

            <p className="mt-4 text-[15.5px] leading-[1.78] text-[#4B5563]">
              {SCHOOL_INFO.name} (formerly {SCHOOL_INFO.previousName}) welcomes learners
              from Pre-KG through Class 12 into calm, caring classrooms where conceptual
              clarity, bilingual confidence in English and Tamil, and respectful character
              grow together every day.
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-[#174B78]/10 bg-[#FFF9EF] p-4 sm:p-5">
              <div>
                <p className="text-sm font-extrabold text-[#174B78]">LEARN</p>
                <p className="mt-0.5 text-xs text-[#4B5563]">Concept-first curiosity</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#B96B45]">LEAD</p>
                <p className="mt-0.5 text-xs text-[#4B5563]">Ownership &amp; voice</p>
              </div>
              <div>
                <p className="text-sm font-extrabold text-[#2E8B57]">GROW</p>
                <p className="mt-0.5 text-xs text-[#4B5563]">Balanced maturity</p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl bg-[#174B78] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#10375A]"
              >
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-2xl border border-[#174B78]/20 bg-white px-5 py-3 text-sm font-semibold text-[#174B78] transition-colors hover:bg-[#FFF9EF]"
              >
                <span>Visit Campus</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
