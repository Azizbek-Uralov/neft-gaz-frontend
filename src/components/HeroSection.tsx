import React from 'react';
import { TRANSLATIONS } from '../data/platformData';
import type { Language } from '../types';
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenCheckIcon,
  GraduationCapIcon,
  HardHatIcon,
  HeadphonesIcon,
  MonitorPlayIcon,
  PlayCircleIcon,
} from './Icons';

interface HeroSectionProps {
  lang: Language;
  onScrollToCourses: () => void;
  onScrollToLessons: () => void;
  onOpenPractice: () => void;
  onOpenCertificate: () => void;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onScrollToCourses,
  onScrollToLessons,
  onOpenPractice,
  onOpenCertificate,
  onOpenConsultation,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <>
      <section className="relative hero-bg text-white overflow-hidden">
        <div className="absolute inset-0 diagonal-overlay pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:pt-16 sm:pb-28 lg:pt-20 lg:pb-32">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.18] tracking-tight drop-shadow-sm">
              <span>{t.hero_title_1}</span> <br className="hidden sm:inline" />
              <span className="text-gold-500">{t.hero_title_2}</span>
            </h1>
            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-xl font-normal">
              {t.hero_subtitle}
            </p>
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScrollToCourses}
                className="bg-gold-500 hover:bg-gold-400 active:scale-[0.99] text-navy-950 font-bold text-sm sm:text-base px-6 py-3.5 rounded-full shadow-lg shadow-black/25 flex items-center gap-2.5 transition"
              >
                <GraduationCapIcon className="w-5 h-5 text-navy-900" />
                <span>{t.hero_cta}</span>
                <ArrowRightIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenPractice}
                className="bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 text-white font-semibold text-sm sm:text-base px-5 py-3.5 rounded-full flex items-center gap-2 transition"
              >
                <PlayCircleIcon className="w-5 h-5 text-gold-400" />
                <span>Interaktiv simulyator</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING 5-FEATURE BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-14 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-0 lg:divide-x divide-slate-200/80">
            <button
              type="button"
              onClick={onScrollToCourses}
              className="flex items-center gap-3.5 px-3 py-2 rounded-xl hover:bg-blue-50/70 transition text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center shrink-0 transition">
                <BookOpenCheckIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-navy-900 leading-snug">
                Zamonaviy
                <br className="hidden lg:inline" /> kurslar
              </span>
            </button>

            <button
              type="button"
              onClick={onScrollToLessons}
              className="flex items-center gap-3.5 px-3 lg:pl-5 py-2 rounded-xl hover:bg-blue-50/70 transition text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center shrink-0 transition">
                <MonitorPlayIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-navy-900 leading-snug">
                Onlayn ta'lim
                <br className="hidden lg:inline" /> va video darslar
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCertificate}
              className="flex items-center gap-3.5 px-3 lg:pl-5 py-2 rounded-xl hover:bg-blue-50/70 transition text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center shrink-0 transition">
                <AwardIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-navy-900 leading-snug">
                Sertifikat
                <br className="hidden lg:inline" /> berish
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenPractice}
              className="flex items-center gap-3.5 px-3 lg:pl-5 py-2 rounded-xl hover:bg-blue-50/70 transition text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center shrink-0 transition">
                <HardHatIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-navy-900 leading-snug">
                Amaliy
                <br className="hidden lg:inline" /> mashg'ulotlar
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="flex items-center gap-3.5 px-3 lg:pl-5 py-2 rounded-xl hover:bg-blue-50/70 transition text-left group sm:col-span-2 lg:col-span-1"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center shrink-0 transition">
                <HeadphonesIcon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-navy-900 leading-snug">
                Mutaxassislar
                <br className="hidden lg:inline" /> maslahati
              </span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
