import React, { useState } from 'react';
import { TRANSLATIONS } from '../data/platformData';
import type { CourseCategory, Language, LessonVideo } from '../types';
import { getYouTubeThumbnail } from '../utils/youtube';
import {
  ClockIcon,
  ExternalLinkIcon,
  PlayIcon,
  PlusIcon,
  UserIcon,
  YoutubeIcon,
} from './Icons';

interface LessonsSectionProps {
  lang: Language;
  lessons: LessonVideo[];
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export const LessonsSection: React.FC<LessonsSectionProps> = ({
  lang,
  lessons,
  isAdmin,
  onOpenAdmin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [showAll, setShowAll] = useState(false);

  const filtered =
    selectedCategory === 'all'
      ? lessons
      : lessons.filter((l) => l.category === selectedCategory);

  const visibleLessons = showAll ? filtered : filtered.slice(0, 4);

  return (
    <section id="darsliklar-bolimi">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 bg-red-600 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 tracking-tight flex items-center gap-2">
            <span>{TRANSLATIONS[lang].video_lessons}</span>
          </h2>
          <span className="text-xs font-bold bg-red-50 text-red-600 border border-red-200 px-2.5 py-0.5 rounded-full">
            {lessons.length} ta darslik
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden sm:flex items-center bg-white rounded-full p-1 border border-slate-200/80 text-xs font-semibold">
            {(
              [
                { value: 'all', label: 'Barchasi' },
                { value: 'Qazib olish', label: "Burg'ilash" },
                { value: 'Qayta ishlash', label: 'Qayta ishlash' },
                { value: 'Transport va saqlash', label: 'Transport' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => setSelectedCategory(cat.value)}
                className={`px-3 py-1 rounded-full transition ${
                  selectedCategory === cat.value
                    ? 'bg-navy-900 text-white'
                    : 'text-slate-600 hover:text-navy-900'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="bg-navy-900 hover:bg-navy-700 text-white text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 transition shadow-sm"
          >
            <PlusIcon className="w-3.5 h-3.5 text-gold-400" />
            <span>{isAdmin ? "Darslik qo'shish" : 'Admin: YouTube silka'}</span>
          </button>
        </div>
      </div>

      {/* Lessons Grid */}
      {visibleLessons.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center space-y-3">
          <YoutubeIcon className="w-10 h-10 text-red-500 mx-auto" />
          <h3 className="font-bold text-navy-900">Ushbu bo'limda hozircha darsliklar yo'q</h3>
          <p className="text-xs text-slate-500">
            Admin panel orqali yangi YouTube video darslik havolasini qo'shishingiz mumkin.
          </p>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs px-4 py-2 rounded-xl transition"
          >
            <PlusIcon className="w-4 h-4" /> Admin panelni ochish
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {visibleLessons.map((lesson) => {
            const thumbnail = getYouTubeThumbnail(lesson.youtubeUrl);
            return (
              <article
                key={lesson.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 flex flex-col justify-between transition-all duration-300 group"
              >
                <div>
                  {/* YouTube Thumbnail + Direct Link */}
                  <a
                    href={lesson.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block h-44 overflow-hidden bg-navy-950"
                  >
                    <img
                      src={thumbnail}
                      alt={lesson.title}
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80';
                      }}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                    <span className="absolute top-2.5 left-2.5 bg-navy-950/85 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                      {lesson.category}
                    </span>
                    <span className="absolute top-2.5 right-2.5 bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                      <YoutubeIcon className="w-3.5 h-3.5" /> YouTube
                    </span>

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-red-600/95 group-hover:bg-red-500 group-hover:scale-110 text-white flex items-center justify-center shadow-xl transition">
                        <PlayIcon className="w-5 h-5 ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-slate-200 font-medium">
                      <span className="flex items-center gap-1">
                        <UserIcon className="w-3.5 h-3.5 text-gold-400" />
                        {lesson.instructor}
                      </span>
                      <span className="flex items-center gap-1 bg-black/50 px-2 py-0.5 rounded-full">
                        <ClockIcon className="w-3 h-3 text-gold-400" />
                        {lesson.duration}
                      </span>
                    </div>
                  </a>

                  <div className="p-4">
                    <h3 className="font-bold text-navy-900 text-[15px] leading-snug line-clamp-2 group-hover:text-navy-700 transition">
                      {lesson.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-1 flex items-center justify-between gap-2">
                  <a
                    href={lesson.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-bold text-xs sm:text-[13px] py-2.5 px-4 rounded-full flex items-center justify-center gap-2 transition shadow-sm"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                    <span>YouTube'da tomosha qilish</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {filtered.length > 4 && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-xs font-bold text-navy-700 hover:text-navy-900 bg-white border border-slate-200 px-5 py-2 rounded-full shadow-sm transition"
          >
            {showAll
              ? "Kamroq ko'rsatish"
              : `Barcha ${filtered.length} ta video darslikni ko'rish`}
          </button>
        </div>
      )}
    </section>
  );
};
