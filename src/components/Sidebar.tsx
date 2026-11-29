import React from 'react';
import type { ResourceTab } from '../types';
import {
  ArrowRightIcon,
  CheckIcon,
  GraduationCapIcon,
  HardHatIcon,
} from './Icons';

interface SidebarProps {
  onScrollToCourses: () => void;
  onScrollToLessons: () => void;
  onOpenResource: (tab: ResourceTab) => void;
  onOpenPractice: () => void;
  onOpenAuth: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  onScrollToCourses,
  onScrollToLessons,
  onOpenResource,
  onOpenPractice,
  onOpenAuth,
}) => {
  return (
    <aside className="lg:col-span-3 space-y-6">
      {/* 1. "Talabalar uchun" Dark Navy Card */}
      <div className="student-card-bg rounded-2xl p-6 text-white shadow-xl shadow-navy-900/15 border border-navy-800 relative overflow-hidden">
        <div className="flex items-center gap-3 pb-4 mb-4 border-b border-white/15">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
            <GraduationCapIcon className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-extrabold tracking-tight">Talabalar uchun</h3>
        </div>

        <ul className="space-y-3.5 text-sm font-medium">
          <li>
            <button
              type="button"
              onClick={onScrollToCourses}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>Onlayn kurslar va darslar</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={onScrollToLessons}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>YouTube video darsliklar</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenResource('library')}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>Elektron kutubxona</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenResource('articles')}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>Ilmiy maqolalar</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={onOpenPractice}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>Amaliy topshiriqlar</span>
            </button>
          </li>
          <li>
            <button
              type="button"
              onClick={() => onOpenResource('standards')}
              className="w-full flex items-center gap-3 text-left text-slate-100 hover:text-gold-400 transition group"
            >
              <span className="w-5 h-5 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <CheckIcon className="w-3.5 h-3.5" strokeWidth={3} />
              </span>
              <span>Foydali manbalar</span>
            </button>
          </li>
        </ul>

        <button
          type="button"
          onClick={onOpenAuth}
          className="mt-6 w-full bg-gold-500 hover:bg-gold-400 active:scale-[0.99] text-navy-950 font-bold text-sm py-3 px-4 rounded-full shadow-lg flex items-center justify-center gap-2 transition"
        >
          <span>Ro'yxatdan o'tish</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Inspirational Quote Card */}
      <div className="quote-card-bg rounded-2xl p-6 shadow-md border border-slate-200/80 relative overflow-hidden">
        <blockquote className="text-navy-900 font-bold italic text-[15px] leading-relaxed pr-8">
          “Bilim – bu kelajakni qurishning eng muhim vositasidir.”
        </blockquote>
        <div className="mt-4 flex items-center justify-between">
          <div className="h-1 w-16 bg-gradient-to-r from-gold-500 to-navy-700 rounded-full" />
          <div className="w-11 h-11 rounded-2xl bg-navy-700 text-white flex items-center justify-center shadow-md">
            <HardHatIcon className="w-6 h-6" />
          </div>
        </div>
      </div>
    </aside>
  );
};
