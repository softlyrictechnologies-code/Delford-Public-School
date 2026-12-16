import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { HERO_SLIDES, SCHOOL_INFO } from '../data/schoolData';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

export function HeroSection({ onOpenEnquiry }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    if (!isAutoPlaying) return;
    const intervalMs = activeSlide.type === 'video' ? 8500 : 5500;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [activeSlide.type, isAutoPlaying]);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (activeSlide.type === 'video') {
      videoEl.currentTime = 0;
      videoEl.play().catch(() => {
        // Ignore autoplay promise rejections if browser blocks playback
      });
    } else {
      videoEl.pause();
    }
  }, [activeSlide.type]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] w-full overflow-hidden bg-[#0D2C49] text-white"
    >
      {/* Full-Section Background Video & Image Carousel */}
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
              }`}
            >
              {slide.type === 'video' ? (
                <video
                  ref={videoRef}
                  src={slide.src}
                  poster={slide.poster}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={slide.src}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  loading={index <= 1 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          );
        })}

        {/* Measured Navy Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D2C49]/92 via-[#174B78]/78 to-[#0D2C49]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2C49]/75 via-transparent to-[#0D2C49]/35" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-4 py-14 sm:min-h-[600px] sm:px-6 sm:py-16 lg:min-h-[640px] lg:px-8 lg:py-20">
        <div className="my-auto max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E8B64A]">
            {SCHOOL_INFO.shortLocation} · {SCHOOL_INFO.educationLevels}
          </p>

          <h1
            id="hero-heading"
            className="mt-3 text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
          >
            Together, We Inspire Role Models!
          </h1>

          <p className="mt-4 text-base font-medium leading-relaxed text-[#FFF9EF]/95 sm:text-lg">
            {SCHOOL_INFO.coreMessage} A warm, grounded school community helping every child{' '}
            <span className="font-semibold text-[#E8B64A]">Learn</span>,{' '}
            <span className="font-semibold text-[#E8B64A]">Lead</span>, and{' '}
            <span className="font-semibold text-[#E8B64A]">Grow</span>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-[#E8B64A] px-7 py-3 text-sm font-bold text-[#12263A] shadow-lg transition-colors hover:bg-[#f1c45f] whitespace-nowrap cursor-pointer"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              to="/academics"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/35 bg-white/12 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/22 whitespace-nowrap"
            >
              <span>Explore Academics</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom Carousel Bar: Active Slide Caption + Controls */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold tracking-wide text-[#E8B64A] tabular-nums">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <span aria-hidden="true" className="text-white/40">
              ·
            </span>
            <p className="text-xs font-medium text-white/90 sm:text-sm">
              {activeSlide.caption}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Slide Indicators */}
            <div className="flex items-center gap-1.5 mr-1" role="tablist" aria-label="Hero slides">
              {HERO_SLIDES.map((slide, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                    onClick={() => setActiveIndex(index)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      selected
                        ? 'w-7 bg-[#E8B64A]'
                        : 'w-2.5 bg-white/40 hover:bg-white/75'
                    }`}
                  />
                );
              })}
            </div>

            {activeSlide.type === 'video' && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? 'Unmute campus video' : 'Mute campus video'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={isAutoPlaying ? 'Pause background carousel' : 'Play background carousel'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              {isAutoPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Play className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous hero slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next hero slide"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
