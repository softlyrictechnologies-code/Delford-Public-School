import { Link } from 'react-router-dom';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { DelfordLogo } from '../../components/DelfordLogo';
import { SCHOOL_INFO } from '../../data/schoolData';
import { usePageSeo } from '../../hooks/usePageSeo';

const ADMIN_MODULES = [
  'Dashboard Overview (8 live KPI counters)',
  'Manage Events (Draft · Publish · Archive)',
  'Manage Achievements (Permission-gated)',
  'Manage Gallery Albums & Multi-Photo Uploads',
  'Manage Activities, News & Announcements',
  'Manage Admission & Contact Enquiries',
  'Manage Careers, Results & Website Pages',
  'Media Library, Admin Users & Website Settings',
];

export function AdminPortalShell() {
  usePageSeo({
    title: 'Admin Portal – DELFORD Public School, Pattukkottai',
    description:
      'Authorized school administrator portal for managing DELFORD Public School website content via Firebase Authentication and Cloud Firestore.',
    path: '/admin',
  });

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFBFD] text-[#4B5563]">
      <header className="border-b border-[#174B78]/10 bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" aria-label="DELFORD Public School Public Website">
            <DelfordLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174B78] transition-colors hover:text-[#2E8B57]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Public Website</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 py-12 sm:px-6">
        <div className="w-full rounded-3xl border border-[#174B78]/12 bg-white p-8 shadow-[0_20px_50px_-24px_rgba(23,75,120,0.16)] sm:p-10">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#EAF3F8] text-[#174B78]">
              <Lock className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2E8B57]">
                Protected Administration Workspace
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#174B78] sm:text-3xl">
                {SCHOOL_INFO.name} Admin Portal
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                Administrator sign-in and live content management activate in Phase 3 &amp;
                Phase 4 once Firebase Authentication, Cloud Firestore, Cloud Storage, and
                hardened security rules are provisioned—ensuring zero fake or frontend-only
                admin access.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-[#174B78]/10 pt-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-[#174B78]">
              <ShieldCheck className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
              <span>Modules Scheduled for Firebase CMS (Phases 3–6)</span>
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ADMIN_MODULES.map((moduleName, idx) => (
                <div
                  key={moduleName}
                  className="flex items-start gap-2.5 rounded-xl border border-[#174B78]/8 bg-[#FAFBFD] px-4 py-3 text-xs font-medium text-[#12263A]"
                >
                  <span className="font-bold text-[#B96B45] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{moduleName}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#174B78] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#10375A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to School Homepage</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
