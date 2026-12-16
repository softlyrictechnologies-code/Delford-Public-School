import { Link } from 'react-router-dom';
import { Globe, Mail, MapPin, Phone } from 'lucide-react';
import {
  FOOTER_ABOUT_LINKS,
  FOOTER_ADMISSIONS_LINKS,
  FOOTER_EXPERIENCE_LINKS,
  FOOTER_STAGE_LINKS,
  SCHOOL_INFO,
} from '../data/schoolData';
import { DelfordLogo } from './DelfordLogo';

interface FooterProps {
  onOpenEnquiry: () => void;
}

function InstagramRealColorIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <defs>
        <radialGradient id="dps-ig-gradient" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#dps-ig-gradient)" />
      <rect
        x="4.5"
        y="4.5"
        width="15"
        height="15"
        rx="4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="3.4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
      <circle cx="16.4" cy="7.6" r="1.1" fill="#FFFFFF" />
    </svg>
  );
}

function YouTubeRealColorIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29.02 29.02 0 0 0 1 12a29.02 29.02 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29.02 29.02 0 0 0 23 12a29.02 29.02 0 0 0-.46-5.58Z"
        fill="#FF0000"
      />
      <polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="#FFFFFF" />
    </svg>
  );
}

export function Footer({ onOpenEnquiry }: FooterProps) {
  return (
    <footer
      id="contact-footer"
      className="bg-[#11375A] text-white"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        DELFORD Public School Footer and Contact Information
      </h2>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand Identity, Verified Contact & Real-Color Social Media */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="DELFORD Public School Home"
              className="inline-flex rounded-xl"
            >
              <DelfordLogo variant="inverse" showSubLabel />
            </Link>

            <p className="mt-4 text-sm font-semibold tracking-wide text-[#E8B64A]">
              {SCHOOL_INFO.tagline}
            </p>

            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#E8B64A]"
                  aria-hidden="true"
                />
                <span>{SCHOOL_INFO.location}</span>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#E8B64A]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#2E8B57]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 break-all hover:text-[#E8B64A]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#B96B45]"
                    aria-hidden="true"
                  />
                  <span>{SCHOOL_INFO.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#E8B64A]"
                >
                  <Globe
                    className="h-4 w-4 shrink-0 text-[#E8B64A]"
                    aria-hidden="true"
                  />
                  <span>{SCHOOL_INFO.websiteDisplay}</span>
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SCHOOL_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DELFORD Public School on Instagram"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-3 text-xs font-semibold text-[#12263A] shadow-sm transition-colors hover:bg-[#FFF9EF]"
              >
                <InstagramRealColorIcon />
                <span>Instagram</span>
              </a>

              <a
                href={SCHOOL_INFO.youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="DELFORD Public School on YouTube"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-white px-3 text-xs font-semibold text-[#12263A] shadow-sm transition-colors hover:bg-[#FFF9EF]"
              >
                <YouTubeRealColorIcon />
                <span>YouTube</span>
              </a>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#E8B64A] px-4 py-2 text-xs font-bold text-[#12263A] transition-colors hover:bg-[#f1c45f] whitespace-nowrap cursor-pointer"
              >
                Enquire Now
              </button>
            </div>
          </div>

          {/* Column 2: Explore DELFORD */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Explore DELFORD
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_ABOUT_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-white/80 hover:text-[#E8B64A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: School Updates */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              School Updates
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_EXPERIENCE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-white/80 hover:text-[#E8B64A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Learning Stages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Learning Stages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_STAGE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-white/80 hover:text-[#E8B64A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Admissions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Admissions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_ADMISSIONS_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-block py-0.5 text-white/80 hover:text-[#E8B64A]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {SCHOOL_INFO.name}, Pattukkottai. All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin" className="hover:text-white">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
