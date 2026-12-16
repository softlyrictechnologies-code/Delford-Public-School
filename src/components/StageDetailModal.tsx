import { useEffect } from 'react';
import { ArrowRight, Check, Info, X } from 'lucide-react';
import type { EducationStage } from '../data/schoolData';
import { StageArtwork } from './StageArtwork';

interface StageDetailModalProps {
  stage: EducationStage | null;
  onClose: () => void;
  onEnquireForStage: (defaultClass: string) => void;
}

export function StageDetailModal({
  stage,
  onClose,
  onEnquireForStage,
}: StageDetailModalProps) {
  useEffect(() => {
    if (!stage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [stage, onClose]);

  if (!stage) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D2C49]/60 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#174B78]/10">
          <StageArtwork stageId={stage.id} title={stage.title} />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close stage overview"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-[#174B78]/15 bg-white text-[#174B78] shadow-sm hover:bg-[#FFF9EF] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <p className="text-xs font-semibold text-[#2E8B57] tabular-nums">
            Stage {stage.index} · {stage.classInfo}
          </p>
          <h2
            id="stage-modal-title"
            className="mt-1.5 text-2xl font-bold text-[#174B78]"
          >
            {stage.title}
          </h2>
          <p className="mt-3 text-sm leading-[1.7] text-[#4B5563]">
            {stage.description}
          </p>

          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#174B78]">
              Learning Focus
            </h3>
            <ul className="mt-3 space-y-2.5">
              {stage.focusHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm text-[#4B5563]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-lg bg-[#EDF5EA] text-[#2E8B57]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#174B78]/10 bg-[#FFF9EF] p-4 text-xs leading-relaxed text-[#4B5563]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#174B78]"
              aria-hidden="true"
            />
            <span>{stage.confirmationNote}</span>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#174B78]/20 px-5 py-2.5 text-sm font-semibold text-[#174B78] hover:bg-[#FAFBFD] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const prefilledClass = stage.defaultEnquiryClass;
                onClose();
                onEnquireForStage(prefilledClass);
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#174B78] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#10375A] cursor-pointer"
            >
              <span>Enquire for This Stage</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
