import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { PRIMARY_NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { DelfordLogo } from './DelfordLogo';

interface HeaderProps {
  onOpenEnquiry: (defaultClass?: string) => void;
}

export function Header({ onOpenEnquiry }: HeaderProps) {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isRouteActive = (targetPath: string) => {
    const cleanPath = targetPath.split('#')[0] || '/';
    if (cleanPath === '/') return pathname === '/';
    return pathname === cleanPath || pathname.startsWith(`${cleanPath}/`);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full border-b border-[#174B78]/10 bg-white/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Official DELFORD Logo */}
        <Link
          to="/"
          aria-label="DELFORD Public School – Homepage"
          className="inline-flex shrink-0 items-center rounded-xl py-1"
        >
          <DelfordLogo />
        </Link>

        {/* Desktop 6-Link Navigation (About Us, Academics, Campus, Updates, Admissions, Contact Us) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6 xl:gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const active =
              (item.to ? isRouteActive(item.to) : false) ||
              Boolean(item.children?.some((child) => isRouteActive(child.to)));

            if (!hasChildren) {
              return (
                <Link
                  key={item.id}
                  to={item.to ?? '/'}
                  aria-current={active ? 'page' : undefined}
                  className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'font-semibold text-[#174B78] underline decoration-[#E8B64A] decoration-2 underline-offset-8'
                      : 'text-[#4B5563] hover:text-[#174B78]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isOpen = openDropdown === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown((prev) => (prev === item.id ? null : item.id))
                  }
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active || isOpen
                      ? 'font-semibold text-[#174B78]'
                      : 'text-[#4B5563] hover:text-[#174B78]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      isOpen ? 'rotate-180 text-[#2E8B57]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && item.children && (
                  <div
                    role="menu"
                    aria-label={`${item.label} menu`}
                    className="absolute left-0 top-full w-72 pt-2"
                  >
                    <div className="rounded-2xl border border-[#174B78]/12 bg-white p-2 shadow-xl shadow-[#174B78]/10">
                      {item.children.map((child) => {
                        const childActive = isRouteActive(child.to);
                        return (
                          <Link
                            key={child.id}
                            to={child.to}
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                            className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                              childActive
                                ? 'bg-[#EDF5EA] text-[#174B78]'
                                : 'text-[#12263A] hover:bg-[#FFF9EF]'
                            }`}
                          >
                            <span className="block text-sm font-semibold text-[#174B78]">
                              {child.label}
                            </span>
                            <span className="mt-0.5 block text-xs leading-snug text-[#6B7280]">
                              {child.description}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Primary Enquire Now CTA + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#10375A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] hover:bg-[#FFF9EF] lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[calc(100vh-80px)] overflow-y-auto border-t border-[#174B78]/10 bg-white px-4 pb-6 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {PRIMARY_NAV_ITEMS.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const active =
                (item.to ? isRouteActive(item.to) : false) ||
                Boolean(item.children?.some((c) => isRouteActive(c.to)));

              if (!hasChildren) {
                return (
                  <Link
                    key={item.id}
                    to={item.to ?? '/'}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium ${
                      active
                        ? 'bg-[#FFF9EF] font-semibold text-[#174B78]'
                        : 'text-[#4B5563] hover:bg-[#FAFBFD] hover:text-[#174B78]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              }

              const expanded = mobileAccordion === item.id;
              return (
                <div key={item.id} className="rounded-xl">
                  <button
                    type="button"
                    onClick={() =>
                      setMobileAccordion((prev) => (prev === item.id ? null : item.id))
                    }
                    aria-expanded={expanded}
                    className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-4 py-2.5 text-left text-[15px] font-medium cursor-pointer ${
                      active
                        ? 'bg-[#FFF9EF] font-semibold text-[#174B78]'
                        : 'text-[#4B5563] hover:bg-[#FAFBFD] hover:text-[#174B78]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        expanded ? 'rotate-180 text-[#2E8B57]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {expanded && item.children && (
                    <div className="mt-1 ml-4 space-y-1 border-l-2 border-[#EDF5EA] pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.id}
                          to={child.to}
                          className="flex min-h-[42px] items-center rounded-xl px-3 py-2 text-sm text-[#4B5563] hover:bg-[#FFF9EF] hover:text-[#174B78]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#174B78]/10 pt-4 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#174B78] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A] cursor-pointer"
            >
              Enquire Now
            </button>
            <a
              href={SCHOOL_INFO.phoneHref}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#174B78]/15 bg-[#FFF9EF] px-4 py-2.5 text-sm font-medium text-[#174B78]"
            >
              <Phone className="h-4 w-4 text-[#2E8B57]" aria-hidden="true" />
              <span className="tabular-nums">{SCHOOL_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
