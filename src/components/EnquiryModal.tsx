import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { CLASS_OPTIONS, SCHOOL_INFO } from '../data/schoolData';

interface EnquiryModalProps {
  isOpen: boolean;
  defaultClass?: string;
  onClose: () => void;
}

interface EnquiryFormState {
  parentName: string;
  studentName: string;
  phone: string;
  email: string;
  classInterested: string;
  message: string;
}

interface FormErrors {
  parentName?: string;
  studentName?: string;
  phone?: string;
  email?: string;
  classInterested?: string;
}

const INITIAL_FORM: EnquiryFormState = {
  parentName: '',
  studentName: '',
  phone: '',
  email: '',
  classInterested: CLASS_OPTIONS[0],
  message: '',
};

export function EnquiryModal({
  isOpen,
  defaultClass,
  onClose,
}: EnquiryModalProps) {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedReference, setSubmittedReference] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSubmittedReference(null);
      setErrors({});
      setForm((prev) => ({
        ...INITIAL_FORM,
        classInterested:
          defaultClass && CLASS_OPTIONS.includes(defaultClass)
            ? defaultClass
            : prev.classInterested || CLASS_OPTIONS[0],
      }));
    }
  }, [isOpen, defaultClass]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.parentName.trim().length < 2) {
      nextErrors.parentName = 'Please enter the parent or guardian name.';
    }
    if (form.studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Enter a valid 10-digit mobile or landline number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.classInterested) {
      nextErrors.classInterested = 'Please choose a class level.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceId = `DPS-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('dps_admission_enquiries') || '[]'
      );
      existing.unshift({
        referenceId,
        ...form,
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem(
        'dps_admission_enquiries',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage quota errors in private browsing modes
    }

    setErrors({});
    setSubmittedReference(referenceId);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2C49]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#174B78]/10 bg-[#FFF9EF] px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#2E8B57]">
              {SCHOOL_INFO.name}
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 text-xl font-bold text-[#174B78] sm:text-2xl"
            >
              Admission Enquiry
            </h2>
            <p className="mt-1 text-xs text-[#4B5563]">
              Pre-KG to Class 12 · {SCHOOL_INFO.shortLocation}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admission enquiry form"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] transition-colors hover:bg-[#EAF3F8] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 sm:px-8">
          {submittedReference ? (
            <div className="py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF5EA] text-[#2E8B57]">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#174B78]">
                Enquiry Recorded
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Thank you, <span className="font-semibold text-[#174B78]">{form.parentName}</span>.
                Your admission enquiry for{' '}
                <span className="font-semibold text-[#174B78]">{form.studentName}</span> (
                {form.classInterested}) has been noted.
              </p>

              <p className="mt-3 text-xs font-medium text-[#4B5563] tabular-nums">
                Reference ID: <span className="font-semibold text-[#174B78]">{submittedReference}</span>
              </p>

              <div className="mt-6 rounded-2xl border border-[#174B78]/10 bg-[#FAFBFD] p-4 text-left text-xs leading-relaxed text-[#4B5563]">
                <p className="font-semibold text-[#174B78]">
                  Direct School Office Contact
                </p>
                <p className="mt-1">
                  For immediate admission guidance or to confirm board and class
                  availability, please reach our office directly:
                </p>
                <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:gap-5">
                  <a
                    href={SCHOOL_INFO.phoneHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={SCHOOL_INFO.emailHref}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#174B78] hover:text-[#2E8B57]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{SCHOOL_INFO.email}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-[#174B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#10375A] cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dps-parent-name"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Parent / Guardian Name *
                  </label>
                  <input
                    id="dps-parent-name"
                    type="text"
                    required
                    value={form.parentName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, parentName: e.target.value }))
                    }
                    placeholder="Enter full name"
                    className="mt-1.5 w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#4B5563]/55 transition-colors focus:border-[#174B78]"
                  />
                  {errors.parentName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.parentName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dps-student-name"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Student Name *
                  </label>
                  <input
                    id="dps-student-name"
                    type="text"
                    required
                    value={form.studentName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, studentName: e.target.value }))
                    }
                    placeholder="Enter child's name"
                    className="mt-1.5 w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#4B5563]/55 transition-colors focus:border-[#174B78]"
                  />
                  {errors.studentName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.studentName}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="dps-phone"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="dps-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder="e.g. 98765 43210"
                    className="mt-1.5 w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#4B5563]/55 transition-colors focus:border-[#174B78] tabular-nums"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="dps-email"
                    className="block text-xs font-semibold text-[#174B78]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="dps-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="parent@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#4B5563]/55 transition-colors focus:border-[#174B78]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="dps-class"
                  className="block text-xs font-semibold text-[#174B78]"
                >
                  Class Interested In *
                </label>
                <select
                  id="dps-class"
                  value={form.classInterested}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      classInterested: e.target.value,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] transition-colors focus:border-[#174B78]"
                >
                  {CLASS_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.classInterested && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#B91C1C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.classInterested}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="dps-message"
                  className="block text-xs font-semibold text-[#174B78]"
                >
                  Message or Questions (Optional)
                </label>
                <textarea
                  id="dps-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share any questions regarding admissions, campus visit timings, or board options."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#174B78]/20 bg-white px-3.5 py-2.5 text-sm text-[#12263A] placeholder:text-[#4B5563]/55 transition-colors focus:border-[#174B78]"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:items-center sm:justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#174B78]/20 px-5 py-2.5 text-sm font-semibold text-[#174B78] transition-colors hover:bg-[#FAFBFD] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#174B78] px-7 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10375A] cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
