import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import { PageBanner } from '../../components/PageBanner';
import { SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

export function PrivacyPolicyPage() {
  usePageSeo({
    title: 'Privacy Policy – DELFORD Public School, Pattukkottai',
    description:
      'Learn how DELFORD Public School in Pattukkottai protects parent enquiry records, student privacy, and website visitor information.',
    path: '/privacy-policy',
  });

  return (
    <>
      <PageBanner
        eyebrow="Legal & Governance"
        title="Privacy Policy"
        description={`How ${SCHOOL_INFO.name} (${SCHOOL_INFO.location}) collects, protects, and uses information shared through ${SCHOOL_INFO.websiteDisplay}.`}
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-[15px] leading-[1.78] text-[#4B5563]">
            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                1. Information Shared Through Enquiries
              </h2>
              <p className="mt-3">
                When parents or guardians submit an admission enquiry or contact form on{' '}
                {SCHOOL_INFO.websiteDisplay}, we collect only the details provided (such
                as parent name, student name, phone number, email address, applying class,
                and enquiry message) so the school office can respond accurately.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                2. Confidentiality of Student &amp; Family Records
              </h2>
              <p className="mt-3">
                Admission enquiries, contact enquiries, and student personal details are
                kept strictly private and are never displayed publicly on the website.
                Student names and photographs in Achievements or Gallery albums are
                published only with school and parent authorization.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                3. Data Security &amp; Access Control
              </h2>
              <p className="mt-3">
                Website records are stored using secure access controls so only authorized
                school administrators can view or manage enquiry records and draft content.
                We do not sell or trade parent contact information to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                4. Contact the School Office
              </h2>
              <p className="mt-3">
                To request updates or removal of an enquiry record, please contact the{' '}
                {SCHOOL_INFO.name} office directly:
              </p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-[#174B78]">
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[#2E8B57]"
                >
                  <Mail className="h-4 w-4 text-[#B96B45]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#174B78]/10 pt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  usePageSeo({
    title: 'Terms & Conditions – DELFORD Public School, Pattukkottai',
    description:
      'Website usage terms and institutional disclosures for DELFORD Public School, Pattukkottai, Tamil Nadu.',
    path: '/terms-and-conditions',
  });

  return (
    <>
      <PageBanner
        eyebrow="Legal & Governance"
        title="Terms & Conditions"
        description={`Institutional guidelines governing use of ${SCHOOL_INFO.websiteDisplay} and online enquiry submissions.`}
        breadcrumbs={[{ label: 'Terms & Conditions' }]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8 text-[15px] leading-[1.78] text-[#4B5563]">
            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                1. Informational Purpose
              </h2>
              <p className="mt-3">
                This website provides institutional, academic, campus, and admission
                information for {SCHOOL_INFO.name}, {SCHOOL_INFO.location}. Details
                regarding academic calendars, class-wise board allocations, and schedules
                are updated by the school administration.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                2. Online Admission Enquiries
              </h2>
              <p className="mt-3">
                Submitting an online admission enquiry starts communication with our
                admissions desk and does not constitute confirmed seat allotment. Final
                eligibility, document verification, and admission confirmation are
                completed directly at the school office.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#174B78]">
                3. Intellectual Property
              </h2>
              <p className="mt-3">
                The DELFORD Public School name, official emblem, tagline (&ldquo;
                {SCHOOL_INFO.tagline}&rdquo;), school photography, and published circulars
                belong to {SCHOOL_INFO.name} and may not be reproduced without permission.
              </p>
            </div>
          </div>

          <div className="mt-12 border-t border-[#174B78]/10 pt-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
