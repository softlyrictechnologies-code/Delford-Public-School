import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import {
  DPS_DIMENSIONS,
  EDUCATION_STAGES,
  SCHOOL_INFO,
} from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';
import type { PublicLayoutOutletContext } from '../../layouts/PublicLayout';

export function AcademicsPage() {
  const { openEnquiry } = useOutletContext<PublicLayoutOutletContext>();

  usePageSeo({
    title: 'The DPS Experience & Five Learning Stages – DELFORD Public School',
    description:
      'Explore Holistic Development, Academic & Future-Ready Learning, Effective Communication, Learning Beyond the Classroom, and the five educational stages at DELFORD Public School.',
    path: '/academics',
  });

  return (
    <>
      <PageBanner
        eyebrow="THE DPS EXPERIENCE & JOURNEY"
        title="Academic Excellence Across Five Developmental Stages"
        description={`From Early Learning Centre (Ages 2–6) through Higher Secondary (Classes 11–12), ${SCHOOL_INFO.name} pairs conceptual rigour with four integrated dimensions of child development.`}
        breadcrumbs={[{ label: 'The DPS Experience' }]}
        surface="light-blue"
      />

      {/* Anchor Jump Bar */}
      <nav
        aria-label="Academics and experience sections"
        className="border-b border-[#E5E7EB] bg-white"
      >
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3.5 text-sm font-medium sm:px-6 lg:px-8">
          <a
            href="#dimensions"
            className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]"
          >
            Four Dimensions
          </a>
          <a
            href="#stages"
            className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]"
          >
            Five Learning Stages
          </a>
          {EDUCATION_STAGES.map((stage) => (
            <a
              key={stage.id}
              href={`#${stage.anchor}`}
              className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]"
            >
              {stage.title}
            </a>
          ))}
        </div>
      </nav>

      {/* Part 1: The Four Approved Development Dimensions */}
      <section id="dimensions" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              THE DPS EXPERIENCE
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
              Four Integrated Dimensions Around Academic Excellence
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#374151]">
              Academic Excellence is our core educational priority across every grade. It
              is strengthened by four balanced dimensions of human growth.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {DPS_DIMENSIONS.map((dimension, index) => (
              <article
                key={dimension.id}
                id={dimension.anchor}
                className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-6 sm:p-8 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                >
                  <MediaFrame
                    src={dimension.imageSrc}
                    alt={dimension.imageAlt}
                    fallbackTitle={dimension.title}
                    className="aspect-video w-full rounded-lg border border-[#E5E7EB]"
                  />
                </div>

                <div
                  className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-1' : ''}`}
                >
                  <p
                    className="text-xs font-bold uppercase tracking-widest tabular-nums"
                    style={{ color: dimension.accentHex }}
                  >
                    DIMENSION {dimension.number}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-[#174B78]">
                    {dimension.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#111827]">
                    {dimension.progression}
                  </p>

                  <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-3">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                        Purpose
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {dimension.purpose}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                        Learning Approach
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {dimension.learningApproach}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-[#E07A28]">
                        Developmental Journey
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                        {dimension.developmentalJourney}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Part 2: The DPS Journey — Five Stages */}
      <section
        id="stages"
        aria-labelledby="five-stages-heading"
        className="border-t border-[#E5E7EB] bg-[#FFF9EF] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              THE DPS JOURNEY
            </p>
            <h2
              id="five-stages-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
            >
              Five Educational Stages (Pre-KG to Class 12)
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#374151]">
              Each stage builds deliberately on the previous one, balancing academic
              readiness, bilingual communication, and whole-child well-being.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            {EDUCATION_STAGES.map((stage) => (
              <article
                key={stage.id}
                id={stage.anchor}
                className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <MediaFrame
                      src={stage.imageSrc}
                      alt={stage.imageAlt}
                      fallbackTitle={stage.title}
                      className="aspect-video w-full lg:aspect-auto lg:h-full"
                    />
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <p className="text-xs font-semibold text-[#2E8B57] tabular-nums">
                      STAGE {stage.index} · {stage.classInfo}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold text-[#174B78]">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.72] text-[#374151]">
                      {stage.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-5 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                          Learning Environment
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {stage.environmentSummary}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                          Academic Excellence
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {stage.academicFocus}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                          Communication Development
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {stage.communicationFocus}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-[#E07A28]">
                          Beyond the Classroom
                        </dt>
                        <dd className="mt-1 text-xs leading-relaxed text-[#4B5563]">
                          {stage.beyondClassroomFocus}
                        </dd>
                      </div>
                    </dl>

                    <ul className="mt-5 space-y-1.5 border-t border-[#E5E7EB] pt-4 text-xs text-[#374151]">
                      {stage.focusHighlights.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2E8B57]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-4">
                      <button
                        type="button"
                        onClick={() => openEnquiry(stage.defaultEnquiryClass)}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2 text-xs font-semibold text-white hover:bg-[#10375A] cursor-pointer"
                      >
                        <span>Enquire for {stage.title}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      {stage.nextStageTitle ? (
                        <a
                          href={`#${
                            EDUCATION_STAGES.find(
                              (s) => s.title === stage.nextStageTitle
                            )?.anchor ?? 'stages'
                          }`}
                          className="text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                        >
                          Next Stage: {stage.nextStageTitle} →
                        </a>
                      ) : (
                        <Link
                          to="/admissions"
                          className="text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                        >
                          View Admissions Process →
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
