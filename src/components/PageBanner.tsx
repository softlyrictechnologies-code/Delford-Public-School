import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  surface?: 'white' | 'cream' | 'soft-green' | 'light-blue';
}

const SURFACE_CLASS: Record<NonNullable<PageBannerProps['surface']>, string> = {
  white: 'bg-white',
  cream: 'bg-[#FFF9EF]',
  'soft-green': 'bg-[#EDF5EA]',
  'light-blue': 'bg-[#EAF3F8]',
};

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumbs,
  surface = 'cream',
}: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden border-b border-[#174B78]/10 py-14 sm:py-18 ${SURFACE_CLASS[surface]}`}
    >
      {/* Subtle Tamil verandah / arch contour motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 220"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-30 text-[#174B78]"
      >
        <path
          d="M520 220 V110 C520 60 560 24 610 24 C660 24 700 60 700 110 V220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M660 220 V125 C660 85 692 55 732 55 C772 55 800 85 800 125 V220"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#6B7280]"
        >
          <Link to="/" className="hover:text-[#174B78]">
            Home
          </Link>
          {breadcrumbs.map((crumb) => (
            <span key={crumb.label} className="inline-flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
              {crumb.to ? (
                <Link to={crumb.to} className="hover:text-[#174B78]">
                  {crumb.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#174B78]">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>

        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
          {eyebrow}
        </p>

        <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight text-[#174B78] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
          {title}
        </h1>

        <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.72] text-[#4B5563]">
          {description}
        </p>
      </div>
    </section>
  );
}
