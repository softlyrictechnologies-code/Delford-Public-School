import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { EDUCATION_STAGES, type EducationStage } from '../data/schoolData';
import { StageArtwork } from './StageArtwork';

interface DpsExperienceSectionProps {
  onSelectStage: (stage: EducationStage) => void;
}

export function DpsExperienceSection({ onSelectStage }: DpsExperienceSectionProps) {
  return (
    <section
      id="dps-experience"
      aria-labelledby="dps-experience-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2E8B57]">
              THE DPS EXPERIENCE
            </p>
            <h2
              id="dps-experience-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#174B78] sm:text-3xl lg:text-[2.25rem]"
            >
              A Seamless Learning Journey from Pre-KG to Class 12
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.72] text-[#4B5563]">
              Every stage builds naturally on the previous one—supporting curious early
              years through purposeful Higher Secondary readiness.
            </p>
          </div>

          <Link
            to="/academics"
            className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] whitespace-nowrap shrink-0"
          >
            <span>Explore Full Academics</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {EDUCATION_STAGES.map((stage, index) => {
            const colSpanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <article
                key={stage.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border border-[#174B78]/10 bg-white shadow-[0_16px_40px_-24px_rgba(23,75,120,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#174B78]/25 ${colSpanClass}`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#174B78]/8">
                  <StageArtwork stageId={stage.id} title={stage.title} />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold text-[#2E8B57] tabular-nums">
                    Stage {stage.index} · {stage.classInfo}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-[#174B78]">
                    {stage.title}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B5563]">
                    {stage.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#174B78]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectStage(stage)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#174B78] hover:text-[#2E8B57] cursor-pointer"
                    >
                      <span>Stage Overview</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <Link
                      to={`/academics#${stage.anchor}`}
                      className="text-xs font-medium text-[#6B7280] hover:text-[#174B78]"
                    >
                      Curriculum
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
