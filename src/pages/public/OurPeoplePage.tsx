import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import { HOMEPAGE_MEDIA, SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

export function OurPeoplePage() {
  usePageSeo({
    title: 'Our People – DELFORD Public School, Pattukkottai',
    description:
      'Meet the educational culture at DELFORD Public School — school leadership, dedicated teachers, collaborative learning culture, teacher development, and careers.',
    path: '/people',
  });

  return (
    <>
      <PageBanner
        eyebrow="OUR PEOPLE"
        title="Educators Who Inspire Everyday Role Models"
        description={`At ${SCHOOL_INFO.name}, strong teacher-student relationships stand at the heart of every child's confidence, curiosity, and academic progress.`}
        breadcrumbs={[{ label: 'Our People' }]}
        surface="cream"
      />

      {/* Anchor Jump Bar */}
      <nav aria-label="Our People sections" className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3.5 text-sm font-medium sm:px-6 lg:px-8">
          <a href="#leadership" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            School Leadership
          </a>
          <a href="#teachers" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Our Teachers
          </a>
          <a href="#culture" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Learning Culture &amp; Development
          </a>
          <Link to="/careers" className="whitespace-nowrap shrink-0 text-[#174B78] font-semibold hover:text-[#2E8B57]">
            Careers at DPS
          </Link>
        </div>
      </nav>

      {/* School Leadership & Teachers */}
      <section id="leadership" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                SCHOOL LEADERSHIP &amp; FACULTY
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
                Guided by Attentive Care &amp; Shared Standards
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                School leadership and faculty teams at {SCHOOL_INFO.name} work closely
                with parents across Pattukkottai to maintain calm, disciplined, and
                welcoming classrooms where every learner is known individually.
              </p>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Official leadership messages and verified faculty announcements are
                updated directly by the school administration.
              </p>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={HOMEPAGE_MEDIA.teachersStudents.src}
                alt={HOMEPAGE_MEDIA.teachersStudents.alt}
                fallbackTitle="DELFORD Faculty & Students"
                className="aspect-[16/10] w-full rounded-xl border border-[#E5E7EB]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Teachers */}
      <section id="teachers" className="border-y border-[#E5E7EB] bg-[#FFF9EF] py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <MediaFrame
                src={HOMEPAGE_MEDIA.campusCommunity.src}
                alt={HOMEPAGE_MEDIA.campusCommunity.alt}
                fallbackTitle="Teachers & Campus Community"
                className="aspect-[16/10] w-full rounded-xl border border-[#E5E7EB] bg-white"
              />
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                OUR TEACHERS
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
                Mentors Shaping Learning, Character &amp; Expression
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Teachers at DELFORD model the courtesy, patience, and intellectual
                curiosity we hope to cultivate in every child. Classroom planning focuses
                on clear conceptual explanation, attentive listening, and steady guidance.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E5E7EB] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold text-[#174B78]">
                    Individual Attention
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    Observing how each child learns and offering timely encouragement.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#174B78]">
                    Parent Collaboration
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
                    Constructive conversations with families about progress and habits.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Culture & Teacher Development */}
      <section id="culture" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-7 sm:p-8 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                01 · LEARNING CULTURE
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                Safe to Ask Questions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Classrooms encourage genuine questions, respectful dialogue, and steady
                improvement without fear of making mistakes.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-7 sm:p-8 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                02 · TEACHER DEVELOPMENT
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                Continuous Educator Growth
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Educators regularly review lesson clarity, formative assessment practices,
                and age-appropriate classroom engagement together.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#EDF5EA] p-7 sm:p-8 lg:col-span-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E8B57]">
                  03 · CAREERS AT DPS
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#174B78]">
                  Join Our Teaching Community
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                  View open teaching and school staff opportunities published by our
                  office.
                </p>
              </div>
              <Link
                to="/careers"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
              >
                <span>View Careers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
