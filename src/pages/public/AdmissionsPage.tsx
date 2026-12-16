import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { MediaFrame } from '../../components/MediaFrame';
import { PageBanner } from '../../components/PageBanner';
import {
  CLASS_OPTIONS,
  EDUCATION_STAGES,
  HOMEPAGE_MEDIA,
  SCHOOL_INFO,
} from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Submit Enquiry or Visit Campus',
    description:
      'Parents begin by submitting the online admission enquiry form or visiting the DELFORD school office in Pattukkottai.',
  },
  {
    step: '02',
    title: 'Campus Walkthrough & Interaction',
    description:
      'Meet our educators, tour classrooms and learning spaces, and understand how the five stages align with your child’s needs.',
  },
  {
    step: '03',
    title: 'Eligibility & Document Verification',
    description:
      'The school office confirms age eligibility, class placement, and required transfer or birth records directly with families.',
  },
  {
    step: '04',
    title: 'Admission Confirmation',
    description:
      'Upon completion of verification and fee formalities at the school office, enrolment is officially confirmed.',
  },
];

const ADMISSIONS_FAQS = [
  {
    q: 'Which grade levels are offered at DELFORD Public School?',
    a: 'DELFORD Public School serves learners across five developmental stages from Early Learning Centre (Ages 2–6 / Pre-KG) through Higher Secondary (Classes 11–12).',
  },
  {
    q: 'How can parents confirm exact age criteria, board curriculum options, and school fees?',
    a: 'All official age cut-offs, class-wise CBSE / State Board availability, and fee structures are confirmed directly by the DELFORD Public School office in Pattukkottai to ensure accurate, up-to-date guidance.',
  },
  {
    q: 'Can families visit the school campus before submitting an application?',
    a: 'Yes. We encourage parents to visit the campus, speak with our educators, and observe the learning environment. Please call 04373-226557 or use the enquiry form below to schedule a visit.',
  },
  {
    q: 'What documents are typically required during admission confirmation?',
    a: 'The school office provides a verified document checklist (such as birth certificate, passport-size photographs, and previous school transfer/academic records where applicable) during the admissions interaction.',
  },
];

export function AdmissionsPage() {
  usePageSeo({
    title: 'Admissions (Pre-KG to Class 12) – DELFORD Public School, Pattukkottai',
    description:
      'Explore DELFORD Public School admissions in Pattukkottai: Why DPS, five learning stages eligibility, admissions process, FAQs, campus visits, and online enquiry.',
    path: '/admissions',
  });

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [parentName, setParentName] = useState('');
  const [studentName, setStudentName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [classInterested, setClassInterested] = useState(CLASS_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter parent or guardian name.';
    }
    if (studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter student name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit contact number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const referenceId = `DPS-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('dps_admission_enquiries') || '[]'
      );
      existing.unshift({
        referenceId,
        parentName,
        studentName,
        phone,
        email,
        classInterested,
        message,
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        'dps_admission_enquiries',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage failures
    }

    setErrors({});
    setSubmittedRef(referenceId);
  };

  return (
    <>
      <PageBanner
        eyebrow="ADMISSIONS · PRE-KG TO CLASS 12"
        title="Admissions at DELFORD Public School"
        description={`A clear, supportive admissions pathway for families in ${SCHOOL_INFO.location}—from Early Learning through Higher Secondary.`}
        breadcrumbs={[{ label: 'Admissions' }]}
        surface="cream"
      />

      {/* Anchor Jump Bar */}
      <nav aria-label="Admissions sections" className="border-b border-[#E5E7EB] bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3.5 text-sm font-medium sm:px-6 lg:px-8">
          <a href="#overview" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Why DPS
          </a>
          <a href="#eligibility" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Stages &amp; Eligibility
          </a>
          <a href="#process" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Admissions Process
          </a>
          <a href="#faqs" className="whitespace-nowrap shrink-0 text-[#4B5563] hover:text-[#174B78]">
            Fees &amp; FAQs
          </a>
          <a href="#apply" className="whitespace-nowrap shrink-0 font-semibold text-[#174B78] hover:text-[#2E8B57]">
            Enquire / Apply
          </a>
        </div>
      </nav>

      {/* Section 1: Why DPS & Admissions Overview */}
      <section id="overview" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                WHY DPS?
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
                {SCHOOL_INFO.coreMessage}
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.75] text-[#374151]">
                Families choose DELFORD Public School for calm classrooms, attentive
                teachers, fluent English and strong Tamil, conceptual academic strength,
                and everyday values that develop confident young role models.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#apply"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A]"
                >
                  <span>Start Admission Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#174B78] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:bg-[#FFF9EF]"
                >
                  <MapPin className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                  <span>Visit DPS Campus</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={HOMEPAGE_MEDIA.admissionsCampus.src}
                alt={HOMEPAGE_MEDIA.admissionsCampus.alt}
                fallbackTitle="DELFORD Campus"
                className="aspect-[16/10] w-full rounded-3xl border border-[#174B78]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Age & Grade Eligibility Across the 5 Stages */}
      <section
        id="eligibility"
        className="border-y border-[#E5E7EB] bg-[#FAFAFA] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              STAGES &amp; ELIGIBILITY
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
              Entry Across Five Developmental Stages
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Specific age cut-off dates and board pathways are confirmed directly by the
              school admissions office.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {EDUCATION_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="flex flex-col justify-between rounded-3xl border border-[#174B78]/10 bg-white p-5"
              >
                <div>
                  <p className="text-xs font-bold text-[#2E8B57] tabular-nums">
                    STAGE {stage.index}
                  </p>
                  <h3 className="mt-1.5 text-base font-bold text-[#174B78]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#E07A28] tabular-nums">
                    {stage.classInfo}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                    {stage.description}
                  </p>
                </div>
                <Link
                  to={`/academics#${stage.anchor}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#174B78] hover:text-[#2E8B57]"
                >
                  <span>Stage Guide</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Admissions Process */}
      <section id="process" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              ADMISSIONS PROCESS
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl">
              How Admissions Work at DELFORD
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-3xl border border-[#174B78]/10 bg-[#FFF9EF] p-6"
              >
                <p className="text-xs font-bold text-[#174B78] tabular-nums">
                  STEP {item.step}
                </p>
                <h3 className="mt-2 text-base font-bold text-[#174B78]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Fees Guidance & FAQs */}
      <section
        id="faqs"
        className="border-y border-[#E5E7EB] bg-[#EDF5EA] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                FEES &amp; TRANSPARENCY
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#174B78]">
                Fee Details &amp; Parent Questions
              </h2>
              <p className="mt-3 text-sm leading-[1.72] text-[#374151]">
                Official grade-wise fee schedules are shared directly by the DELFORD
                Public School office in Pattukkottai so families receive exact,
                confirmed figures for their child&apos;s stage.
              </p>

              <div className="mt-6 rounded-xl border border-[#2E8B57]/20 bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#174B78]">
                  Admissions Desk
                </p>
                <div className="mt-3 space-y-2 text-sm font-medium text-[#174B78]">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="flex items-center gap-2 hover:text-[#2E8B57]"
                  >
                    <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                    <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="flex items-center gap-2 break-all hover:text-[#2E8B57]"
                  >
                    <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-3 lg:col-span-7">
              {ADMISSIONS_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-3xl border border-[#174B78]/10 bg-white"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-bold text-[#174B78] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 ${isOpen ? 'rotate-180 text-[#2E8B57]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#E5E7EB] px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Online Admission Enquiry / Apply Form */}
      <section id="apply" className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
              ENQUIRE &amp; APPLY
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#174B78]">
              Online Admission Enquiry
            </h2>
            <p className="mt-2 text-sm text-[#4B5563]">
              Share your details and our school office will reach out to guide you
              through campus visits and admission steps.
            </p>

            {submittedRef ? (
              <div className="mt-8 rounded-xl border border-[#2E8B57]/25 bg-white p-6 text-center">
                <CheckCircle2
                  className="mx-auto h-9 w-9 text-[#2E8B57]"
                  aria-hidden="true"
                />
                <h3 className="mt-3 text-lg font-bold text-[#174B78]">
                  Admission Enquiry Recorded
                </h3>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Thank you, <span className="font-semibold text-[#174B78]">{parentName}</span>.
                  Your enquiry for <span className="font-semibold">{studentName}</span> ({classInterested}) has been recorded.
                </p>
                <p className="mt-2 text-xs font-semibold text-[#174B78] tabular-nums">
                  Reference ID: {submittedRef}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setParentName('');
                    setStudentName('');
                    setPhone('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#174B78] bg-white px-5 py-2 text-xs font-semibold text-[#174B78] hover:bg-[#FFF9EF] cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-parent"
                      className="block text-xs font-semibold text-[#174B78]"
                    >
                      Parent / Guardian Name *
                    </label>
                    <input
                      id="adm-parent"
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                      placeholder="Full name"
                    />
                    {errors.parentName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.parentName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-student"
                      className="block text-xs font-semibold text-[#174B78]"
                    >
                      Student Name *
                    </label>
                    <input
                      id="adm-student"
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                      placeholder="Child's name"
                    />
                    {errors.studentName && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="adm-phone"
                      className="block text-xs font-semibold text-[#174B78]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="adm-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] tabular-nums focus:border-[#174B78]"
                      placeholder="10-digit mobile number"
                    />
                    {errors.phone && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="adm-email"
                      className="block text-xs font-semibold text-[#174B78]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="adm-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                      placeholder="parent@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="adm-class"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Stage / Class Interested In *
                  </label>
                  <select
                    id="adm-class"
                    value={classInterested}
                    onChange={(e) => setClassInterested(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                  >
                    {CLASS_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="adm-msg"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Questions or Preferred Visit Day (Optional)
                  </label>
                  <textarea
                    id="adm-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full resize-none rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                    placeholder="Share questions regarding admissions or campus visit timing."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#174B78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#10375A] cursor-pointer"
                >
                  <span>Submit Admission Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
