import { SCHOOL_INFO } from '../data/schoolData';

interface DelfordLogoProps {
  variant?: 'default' | 'inverse';
  showSubLabel?: boolean;
  className?: string;
}

/**
 * DELFORD Public School Official Logo Component.
 * Always renders the official client-supplied DELFORD logo preserving its
 * original 1:1 proportions and colours across Header, Footer, and Admin Portal.
 */
export function DelfordLogo({
  variant = 'default',
  showSubLabel = false,
  className = '',
}: DelfordLogoProps) {
  const isInverse = variant === 'inverse';

  return (
    <span className={`inline-flex items-center gap-3 shrink-0 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${
          isInverse
            ? 'h-16 w-16 rounded-2xl bg-white p-1.5 shadow-sm'
            : 'h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-white p-0.5'
        }`}
      >
        <img
          src={SCHOOL_INFO.officialLogoSrc}
          alt="DELFORD Public School official logo"
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[18px] sm:text-[19px] font-bold tracking-tight whitespace-nowrap ${
            isInverse ? 'text-white' : 'text-[#174B78]'
          }`}
        >
          DELFORD
          {!showSubLabel && (
            <span
              className={`ml-1.5 text-[13.5px] sm:text-[14px] font-semibold tracking-normal ${
                isInverse ? 'text-white/85' : 'text-[#2E8B57]'
              }`}
            >
              Public School
            </span>
          )}
        </span>
        {showSubLabel && (
          <span
            className={`mt-1 text-[11px] font-medium tracking-wider uppercase ${
              isInverse ? 'text-[#E8B64A]' : 'text-[#2E8B57]'
            }`}
          >
            Public School
          </span>
        )}
      </span>
    </span>
  );
}
