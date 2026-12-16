import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import {
  APPROACH_PILLARS,
  HOMEPAGE_MEDIA,
  PROMISE_VALUES,
  SCHOOL_INFO,
} from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

const ABOUT_JUMP_LINKS = [
  { label: 'Our Story', href: '#story' },
  { label: 'Our Vision & Belief', href: '#vision' },
  { label: 'Our Promise', href: '#promise' },
  { label: 'Five-Year Ambition', href: '#ambition' },
  { label: 'TEACH → LEAD → GROW', href: '#approach' },
];

export function AboutPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'About DPS – DELFORD Public School, Pattukkottai',
    description:
      'Discover DELFORD Public School (formerly Arunodhaya) in Pattukkottai, Tamil Nadu — our story, vision, belief, promise, five-year ambition, and TEACH -> LEAD -> GROW culture.',
    path: '/about',
  });

  return (
    <>
      <PageBanner
        eyebrow="ABOUT DPS"
        title="Together, We Inspire Role Models!"
        description={`${SCHOOL_INFO.name} (formerly ${SCHOOL_INFO.previousName}) serves families in ${SCHOOL_INFO.location} from Pre-KG to Class 12 with the conviction that we develop children, not just students.`}
        breadcrumbs={[{ label: 'About DPS' }]}
        surface="cream"
      />

      {/* Inner-page anchor jump navigation */}
      <nav
        aria-label="About DPS sections"
        className="border-b border-[#E5E7EB] bg-white"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3.5 text-sm font-medium sm:px-6 lg:px-8">
          {ABOUT_JUMP_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Section 1: Our Story */}
      <section id="story" aria-labelledby="about-story-heading" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                OUR STORY
              </p>
              <h2
                id="about-story-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
              >
                From {SCHOOL_INFO.previousName} to DELFORD Public School
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Rooted in {SCHOOL_INFO.location}, {SCHOOL_INFO.name} carries forward the
                educational trust established under its earlier name,{' '}
                {SCHOOL_INFO.previousName}, while stepping forward with a renewed
                commitment to modern, human, and rooted schooling across{' '}
                {SCHOOL_INFO.educationLevels}.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Every aspect of school life—from early childhood classrooms to higher
                secondary mentorship—is structured to honour local cultural values while
                preparing young learners to think clearly, speak fluently, and act with
                integrity.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#174B78]/10">
                <MediaFrame
                  src={HOMEPAGE_MEDIA.campusCommunity.src}
                  alt={HOMEPAGE_MEDIA.campusCommunity.alt}
                  fallbackTitle="DELFORD Public School Community"
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Vision & Our Belief */}
      <section
        id="vision"
        aria-labelledby="about-vision-heading"
        className="border-y border-[#E5E7EB] bg-[#FFF9EF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#174B78]/10 bg-white p-7 sm:p-9 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                OUR VISION
              </p>
              <h2
                id="about-vision-heading"
                className="mt-2 text-2xl font-bold text-[#174B78]"
              >
                {SCHOOL_INFO.tagline}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                To build a welcoming, intellectually grounded school community in
                Pattukkottai where every child develops strong academic mastery, moral
                courage, clear communication, and the confidence to contribute positively
                to society.
              </p>
            </div>

            <div
              id="belief"
              className="rounded-3xl border border-[#174B78]/10 bg-white p-7 sm:p-9 lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E07A28]">
                OUR BELIEF
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#174B78]">
                {SCHOOL_INFO.coreMessage}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                A child is never merely a roll number or an exam score. We see each
                learner&apos;s curiosity, emotional safety, character, and personal voice
                as essential to lasting academic and life success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Promise */}
      <section
        id="promise"
        aria-labelledby="about-promise-heading"
        className="bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              OUR PROMISE
            </p>
            <h2
              id="about-promise-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
            >
              What Families Can Expect at DELFORD
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROMISE_VALUES.map((item, idx) => (
              <article
                key={item.id}
                className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-6"
              >
                <p className="text-xs font-bold text-[#2E8B57] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Five-Year Ambition */}
      <section
        id="ambition"
        aria-labelledby="about-ambition-heading"
        className="border-y border-[#E5E7EB] bg-[#EDF5EA] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                FIVE-YEAR AMBITION
              </p>
              <h2
                id="about-ambition-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
              >
                Raising the Benchmark for Schooling in Pattukkottai
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Over the coming five years, DELFORD Public School is focused on deepening
                inquiry-based classrooms, continuous teacher development, bilingual
                communication fluency in English and Tamil, and meaningful student
                leadership opportunities across all five stages.
              </p>
            </div>

            <div className="rounded-xl border border-[#2E8B57]/20 bg-white p-6 sm:p-7 lg:col-span-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#174B78]">
                Guiding Priorities
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-[#374151]">
                <li>01. Strong concept-first instruction across Pre-KG to Class 12</li>
                <li>02. Ongoing educator reflection and mentorship culture</li>
                <li>03. Bilingual clarity grounded in Tamil Nadu culture</li>
                <li>04. Transparent partnership with every parent</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: TEACH -> LEAD -> GROW & Next Steps */}
      <section
        id="approach"
        aria-labelledby="about-approach-heading"
        className="bg-white py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              EDUCATIONAL CULTURE
            </p>
            <h2
              id="about-approach-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
            >
              TEACH → LEAD → GROW
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {APPROACH_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-3xl border border-[#174B78]/10 bg-white p-6"
              >
                <p
                  className="text-base font-extrabold tracking-wide"
                  style={{ color: pillar.accentHex }}
                >
                  {pillar.label}
                </p>
                <h3 className="mt-2 text-base font-bold text-[#111827]">
                  {pillar.summary}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#174B78]/10 bg-[#FFF9EF] p-6 sm:p-8">
            <div>
              <h3 className="text-lg font-bold text-[#174B78]">
                Next Step: Explore The DPS Experience or Visit Our Campus
              </h3>
              <p className="mt-1 text-sm text-[#4B5563]">
                See how our four development dimensions and five learning stages come
                together.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/academics"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:bg-[#EAF3F8]"
              >
                <span>The DPS Experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => openEnquiry()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A] cursor-pointer"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
