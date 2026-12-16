import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { HOMEPAGE_MEDIA, SCHOOL_INFO } from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

interface AdmissionsSectionProps {
  onOpenEnquiry: () => void;
}

export function AdmissionsSection({ onOpenEnquiry }: AdmissionsSectionProps) {
  return (
    <section
      id="admissions"
      aria-labelledby="admissions-heading"
      className="bg-[#FFF9EF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_24px_60px_-28px_rgba(23,75,120,0.2)]">
          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="lg:col-span-5">
              <MediaFrame
                src={HOMEPAGE_MEDIA.admissionsCampus.src}
                alt={HOMEPAGE_MEDIA.admissionsCampus.alt}
                fallbackTitle="DELFORD Public School, Pattukkottai"
                className="aspect-[16/10] w-full lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
                ADMISSIONS · {SCHOOL_INFO.educationLevels}
              </p>

              <h2
                id="admissions-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl"
              >
                Begin Your Child&apos;s Journey at DELFORD Public School
              </h2>

              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4B5563]">
                We warmly invite parents in {SCHOOL_INFO.location} to visit our campus,
                meet our teachers, explore our five learning stages, and submit an
                admission enquiry.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#174B78] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#10375A] whitespace-nowrap cursor-pointer"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <Link
                  to="/admissions"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-2xl border border-[#174B78]/20 bg-white px-5 py-3 text-sm font-semibold text-[#174B78] hover:bg-[#FFF9EF] whitespace-nowrap"
                >
                  Admissions Guide
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#EDF5EA] px-5 py-3 text-sm font-semibold text-[#226B42] hover:bg-[#e1efdc] whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Visit Campus</span>
                </Link>

                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-2 px-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
