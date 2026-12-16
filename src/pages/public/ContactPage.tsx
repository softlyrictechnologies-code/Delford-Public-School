import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PageBanner } from '../../components/PageBanner';
import { SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

export function ContactPage() {
  usePageSeo({
    title: 'Contact & Visit DPS – DELFORD Public School, Pattukkottai',
    description:
      'Contact DELFORD Public School in Pattukkottai, Tamil Nadu. Telephone: 04373-226557, Email: DelfordSchool@gmail.com. Schedule a campus visit or send an enquiry.',
    path: '/contact',
  });

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Campus Visit Request');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit telephone or mobile number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please enter a brief message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const referenceId = `DPS-C-${Date.now().toString().slice(-5)}`;
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('dps_contact_enquiries') || '[]'
      );
      existing.unshift({
        referenceId,
        name,
        phone,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        'dps_contact_enquiries',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage errors
    }

    setErrors({});
    setSubmittedRef(referenceId);
  };

  return (
    <>
      <PageBanner
        eyebrow="VISIT DPS · CONTACT US"
        title="Contact DELFORD Public School"
        description={`Reach our school office in ${SCHOOL_INFO.location} by phone, email, or online enquiry to plan a campus visit or request admissions guidance.`}
        breadcrumbs={[{ label: 'Contact Us' }]}
        surface="cream"
      />

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left: Verified Contact Information & Visit DPS */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#174B78]/10 bg-[#FFF9EF] p-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                  SCHOOL OFFICE
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#174B78]">
                  {SCHOOL_INFO.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#6B7280]">
                  {SCHOOL_INFO.tagline}
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#374151]">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#174B78]">
                        {SCHOOL_INFO.location}
                      </p>
                      <p className="mt-0.5 text-xs text-[#6B7280]">
                        {SCHOOL_INFO.addressConfirmationNote}
                      </p>
                    </div>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="flex items-center gap-3 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
                      <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.emailHref}
                      className="flex items-center gap-3 break-all font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Mail className="h-4 w-4 text-[#E07A28]" aria-hidden="true" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SCHOOL_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                    >
                      <Globe className="h-4 w-4 text-[#174B78]" aria-hidden="true" />
                      <span>{SCHOOL_INFO.websiteDisplay}</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="rounded-3xl border border-[#174B78]/10 bg-[#FAFAFA] p-7">
                <h3 className="text-base font-bold text-[#174B78]">
                  Visit DELFORD Campus
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  Parents wishing to tour classrooms, science discovery spaces, and the
                  library may request a visit through this form or call our school office
                  directly during working hours.
                </p>
              </div>
            </div>

            {/* Right: Validated Contact & Visit Form */}
            <div className="rounded-3xl border border-[#174B78]/10 bg-white p-7 sm:p-9 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#2E8B57]">
                SEND A MESSAGE
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#174B78]">
                Contact &amp; Visit Request Form
              </h2>

              {submittedRef ? (
                <div className="mt-6 rounded-xl border border-[#2E8B57]/25 bg-[#EDF5EA] p-6 text-center">
                  <CheckCircle2
                    className="mx-auto h-9 w-9 text-[#2E8B57]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-3 text-lg font-bold text-[#174B78]">
                    Message Recorded
                  </h3>
                  <p className="mt-2 text-sm text-[#374151]">
                    Thank you, <span className="font-semibold">{name}</span>. Your{' '}
                    {subject.toLowerCase()} has been noted (Ref:{' '}
                    <span className="font-semibold tabular-nums">{submittedRef}</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-5 inline-flex min-h-[42px] items-center rounded-lg border border-[#174B78] bg-white px-5 py-2 text-xs font-semibold text-[#174B78] hover:bg-[#FFF9EF] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cnt-name"
                        className="block text-xs font-semibold text-[#174B78]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                        placeholder="Full name"
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cnt-phone"
                        className="block text-xs font-semibold text-[#174B78]"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="cnt-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm text-[#111827] tabular-nums focus:border-[#174B78]"
                        placeholder="10-digit mobile number"
                      />
                      {errors.phone && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cnt-email"
                        className="block text-xs font-semibold text-[#174B78]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cnt-subject"
                        className="block text-xs font-semibold text-[#174B78]"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="cnt-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                      >
                        <option value="Campus Visit Request">Campus Visit Request</option>
                        <option value="Admissions Guidance">Admissions Guidance</option>
                        <option value="General Office Enquiry">
                          General Office Enquiry
                        </option>
                        <option value="Teaching / Staff Careers">
                          Teaching / Staff Careers
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cnt-message"
                      className="block text-xs font-semibold text-[#174B78]"
                    >
                      Message *
                    </label>
                    <textarea
                      id="cnt-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="mt-1.5 w-full resize-none rounded-lg border border-[#D1D5DB] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#174B78]"
                      placeholder="How can our school office assist you?"
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-[#B91C1C]">
                        <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#174B78] px-6 py-3 text-sm font-semibold text-white hover:bg-[#10375A] cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
