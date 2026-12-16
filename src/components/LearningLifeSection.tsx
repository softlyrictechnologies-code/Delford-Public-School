import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { LEARNING_LIFE_ITEMS } from '../data/schoolData';
import { MediaFrame } from './MediaFrame';

export function LearningLifeSection() {
  return (
    <section
      id="learning-and-life"
      aria-labelledby="learning-life-heading"
      className="bg-[#FFF9EF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B96B45]">
              LEARNING &amp; CAMPUS LIFE
            </p>
            <h2
              id="learning-life-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem]"
            >
              Spaces Where Curiosity Comes Alive
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.72] text-[#4B5563]">
              Sunlit classrooms, science discovery labs, quiet library corners, arts,
              music, and outdoor campus lawns come together in everyday school life.
            </p>
          </div>

          <Link
            to="/facilities"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
          >
            <span>Explore Campus &amp; Facilities</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LEARNING_LIFE_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <MediaFrame
                src={item.imageSrc}
                alt={item.imageAlt}
                fallbackTitle={item.title}
                className="aspect-[16/10] w-full"
              />

              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#2E8B57]">
                  {item.category}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#174B78] group-hover:text-[#2E8B57]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                  {item.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
