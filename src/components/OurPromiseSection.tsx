import {
  BookOpen,
  Compass,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { HOMEPAGE_MEDIA, PROMISE_VALUES, SCHOOL_INFO, type PromiseValue } from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

function PromiseIcon({ name }: { name: PromiseValue['iconName'] }) {
  switch (name) {
    case 'book':
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
    case 'heart':
      return <HeartHandshake className="h-5 w-5" aria-hidden="true" />;
    case 'message':
      return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="h-5 w-5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5" aria-hidden="true" />;
  }
}

const ACCENT_STYLES: Record<
  PromiseValue['accent'],
  { iconBg: string; iconText: string; hoverBorder: string }
> = {
  navy: {
    iconBg: 'bg-[#EAF3F8]',
    iconText: 'text-[#174B78]',
    hoverBorder: 'hover:border-[#174B78]/30',
  },
  green: {
    iconBg: 'bg-[#EDF5EA]',
    iconText: 'text-[#2E8B57]',
    hoverBorder: 'hover:border-[#2E8B57]/35',
  },
  gold: {
    iconBg: 'bg-[#FFF9EF]',
    iconText: 'text-[#C8962C]',
    hoverBorder: 'hover:border-[#E8B64A]/45',
  },
  orange: {
    iconBg: 'bg-[#FFF3E8]',
    iconText: 'text-[#E07A28]',
    hoverBorder: 'hover:border-[#E07A28]/35',
  },
};

export function OurPromiseSection() {
  return (
    <section
      id="our-promise"
      aria-labelledby="our-promise-heading"
      className="bg-[#FFF9EF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Story + Learning Desk Photo */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
              OUR PROMISE
            </p>
            <h2
              id="our-promise-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem] lg:leading-[1.2]"
            >
              {SCHOOL_INFO.coreMessage}
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.75] text-[#4B5563]">
              At {SCHOOL_INFO.name} in {SCHOOL_INFO.location}, strong academic habits
              walk hand in hand with emotional safety, attentive mentoring, bilingual
              fluency, and everyday kindness.
            </p>

            <div className="mt-7 overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white p-2 shadow-[0_20px_50px_-24px_rgba(23,75,120,0.18)]">
              <MediaFrame
                src={HOMEPAGE_MEDIA.promiseDesk.src}
                alt={HOMEPAGE_MEDIA.promiseDesk.alt}
                fallbackTitle="DELFORD Learning Desk"
                className="aspect-[16/10] w-full rounded-2xl"
              />
            </div>
          </div>

          {/* Right: 6 Warm Icon Value Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {PROMISE_VALUES.map((item) => {
              const style = ACCENT_STYLES[item.accent];
              return (
                <article
                  key={item.id}
                  className={`rounded-3xl border border-[#174B78]/10 bg-white p-6 shadow-sm transition-all ${style.hoverBorder}`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${style.iconBg} ${style.iconText}`}
                  >
                    <PromiseIcon name={item.iconName} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#174B78]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
