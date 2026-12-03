import React from 'react';
import {
  ArrowRightIcon,
  AwardIcon,
  BookOpenCheckIcon,
  GraduationCapIcon,
} from './Icons';

interface HeroSectionProps {
  onScrollToCourses: () => void;
  onOpenSubject: () => void;
  onOpenCertificate: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToCourses,
  onOpenSubject,
  onOpenCertificate,
}) => (
  <>
    <section className="relative hero-bg text-white overflow-hidden">
      <div className="absolute inset-0 diagonal-overlay pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-gold-400 text-xs sm:text-sm font-bold uppercase tracking-[0.16em]">
            Iqtisodiyot va pedagogika universiteti
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.15] tracking-tight drop-shadow-sm">
            “Neft konlarini ishlatish” <span className="text-gold-500">fan platformasi</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-100/95 leading-relaxed max-w-2xl">
            60721800 – Neft va gaz ishi yo‘nalishi 4-kurs talabalari uchun fan dasturi, me’yoriy hujjatlar,
            ma’ruza va amaliy mashg‘ulot materiallari hamda nazorat testlari.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onOpenSubject} className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-lg flex items-center gap-2.5 transition">
              <GraduationCapIcon className="w-5 h-5" />
              <span>Fan bo‘limlarini ochish</span>
              <ArrowRightIcon className="w-4 h-4" />
            </button>
            <button type="button" onClick={onScrollToCourses} className="bg-white/15 hover:bg-white/25 border border-white/25 text-white font-semibold text-sm sm:text-base px-5 py-3 rounded-full transition">
              Kurslarni ko‘rish
            </button>
          </div>
        </div>
      </div>
    </section>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-7 sm:-mt-9 relative z-20">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white rounded-2xl shadow-xl shadow-slate-900/5 border border-slate-100 p-3 sm:p-4">
        <button type="button" onClick={onScrollToCourses} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-blue-50 transition text-left group">
          <span className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center transition"><BookOpenCheckIcon className="w-6 h-6" /></span>
          <span className="text-sm font-bold text-navy-900">Kurslar</span>
        </button>
        <button type="button" onClick={onOpenSubject} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-blue-50 transition text-left group">
          <span className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center transition"><GraduationCapIcon className="w-6 h-6" /></span>
          <span className="text-sm font-bold text-navy-900">Fan materiallari</span>
        </button>
        <button type="button" onClick={onOpenCertificate} className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-blue-50 transition text-left group">
          <span className="w-11 h-11 rounded-xl bg-blue-50 group-hover:bg-navy-700 text-navy-700 group-hover:text-white flex items-center justify-center transition"><AwardIcon className="w-6 h-6" /></span>
          <span className="text-sm font-bold text-navy-900">Sertifikat olish</span>
        </button>
      </div>
    </div>
  </>
);
