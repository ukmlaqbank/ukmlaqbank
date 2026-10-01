import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Award, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';

interface HomeHeroSliderProps {
  navigate: (path: string) => void;
}

export const HomeHeroSlider: React.FC<HomeHeroSliderProps> = ({ navigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'Best UKMLA Question Bank',
      subtitle: 'Pass Your Exam with Confidence',
      description: 'Your premier study resource designed specifically for UK medical students and International Medical Graduates (IMGs) aiming to pass the UKMLA AKT & PLAB on the first attempt.',
      bg: 'https://ukmlaquestionbank.com/wp-content/uploads/2025/05/UKMLA-Exam-Questions-1.jpg',
      badge: '100% GMC Blueprint Aligned',
      ctaText: 'Start Practicing Today',
      ctaLink: '/subscription/'
    },
    {
      title: 'Master the UKMLA AKT Exam',
      subtitle: '5,000+ Expert Clinical Questions',
      description: 'Comprehensive single best answer (SBA) scenarios with in-depth NICE guideline explanations, realistic timed mock exams, and personalized performance heatmaps.',
      bg: 'https://ukmlaquestionbank.com/wp-content/uploads/2025/05/UKMLA-Exam-Questions-2.jpg',
      badge: 'Updated for 2025-2026 GMC Guidelines',
      ctaText: 'Explore Subscription Plans',
      ctaLink: '/subscription/'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];

  return (
    <div className="relative overflow-hidden bg-[#021e40] text-white min-h-[580px] lg:min-h-[640px] flex items-center">
      {/* Background Image with Dark Gradient Filter */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 ease-out transform scale-105"
        style={{
          backgroundImage: `url(${slide.bg})`,
          filter: 'brightness(0.24)'
        }}
      />

      {/* Decorative Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#021e40] via-[#021e40]/90 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#021e40] to-transparent" />

      {/* Slide Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#28897d]/20 border border-[#28897d]/40 text-[#3ac2b8] text-xs font-semibold tracking-wide uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>{slide.badge}</span>
            </div>

            <div className="space-y-3">
              <span className="block text-sm sm:text-base font-semibold text-[#3ac2b8] uppercase tracking-wider">
                {slide.subtitle}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                {slide.title}
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {slide.description}
            </p>

            {/* Benefit Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3ac2b8] flex-shrink-0" />
                <span>5,000+ Single Best Answer (SBA) MCQs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3ac2b8] flex-shrink-0" />
                <span>Full-length 200-question timed mocks</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3ac2b8] flex-shrink-0" />
                <span>NICE guidelines linked rationales</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3ac2b8] flex-shrink-0" />
                <span>Detailed topic-wise performance analytics</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate(slide.ctaLink)}
                className="px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base text-white bg-[#28897d] hover:bg-[#206f65] shadow-lg shadow-[#28897d]/30 transition-all duration-150 flex items-center gap-2.5 group"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('/features/')}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 border border-white/20 transition-all"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Quick Stats Floating Box on Desktop */}
          <div className="hidden lg:block lg:col-span-4">
            <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-700/60 shadow-2xl space-y-5">
              <div className="flex items-center justify-between border-b border-slate-700/60 pb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Exam Readiness
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3ac2b8] bg-[#3ac2b8]/10 px-2 py-0.5 rounded">
                  <Sparkles className="w-3 h-3" />
                  Live Stats
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">Average Pass Rate:</span>
                  <span className="text-sm font-bold text-emerald-400">98.2%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2">
                  <div className="bg-[#28897d] h-2 rounded-full w-[98%]" />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-300">Active Questions:</span>
                  <span className="text-sm font-bold text-white">5,000+ MCQs</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">GMC Mapped Specialties:</span>
                  <span className="text-sm font-bold text-white">26 Clinical Areas</span>
                </div>

                <div className="pt-4 border-t border-slate-700/60">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#28897d]/20 text-[#3ac2b8] flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="text-xs text-slate-300">
                      NHS Clinician Reviewed • Instant Access
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-12 flex items-center justify-between pt-6 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? 'w-8 bg-[#3ac2b8]'
                    : 'w-2.5 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white transition-colors"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
