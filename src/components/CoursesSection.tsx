import React from 'react';
import type { Course, CourseCategory, Language } from '../types';
import {
  ArrowRightIcon,
  BarChart2Icon,
  CheckCircleIcon,
  ClockIcon,
} from './Icons';

interface CoursesSectionProps {
  lang: Language;
  courses: Course[];
  activeCategory: CourseCategory;
  showAllCourses: boolean;
  completedCourses: number[];
  onFilterCategory: (category: CourseCategory) => void;
  onToggleShowAll: () => void;
  onOpenCourse: (courseId: number) => void;
  onOpenSubject: () => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({
  lang,
  courses,
  activeCategory,
  showAllCourses,
  completedCourses,
  onFilterCategory,
  onToggleShowAll,
  onOpenCourse,
  onOpenSubject,
}) => {
  const filteredCourses = activeCategory === 'all'
    ? courses
    : courses.filter((course) => course.category === activeCategory);
  const visibleCourses = showAllCourses || activeCategory !== 'all'
    ? filteredCourses
    : filteredCourses.slice(0, 4);

  return (
    <section id="kurslar-bolimi">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 bg-navy-700 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 tracking-tight">
            {lang === 'EN' ? 'Course' : lang === 'RU' ? 'Дисциплина' : 'Fan: Neft konlarini ishlatish'}
          </h2>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <div className="flex items-center bg-white rounded-full p-1 border border-slate-200/80 text-xs font-semibold">
            {([
              { value: 'all', label: 'Barchasi' },
              { value: 'Qazib olish', label: 'Qazib olish' },
              { value: 'Qayta ishlash', label: 'Qayta ishlash' },
              { value: 'Transport va saqlash', label: 'Transport' },
            ] as const).map((filter) => (
              <button key={filter.value} type="button" onClick={() => onFilterCategory(filter.value)} className={`px-3 py-1.5 rounded-full transition ${activeCategory === filter.value ? 'bg-navy-900 text-white' : 'text-slate-600 hover:text-navy-900'}`}>
                {filter.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onOpenSubject}
            className="text-navy-900 bg-gold-500 hover:bg-gold-400 font-bold text-xs sm:text-sm px-3 py-2 rounded-full transition"
          >
            Fan me’yoriy hujjatlari
          </button>
        </div>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {visibleCourses.map((course) => {
          const isCompleted = completedCourses.includes(course.id);
          return (
            <article
              key={course.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 flex flex-col justify-between transition-all duration-300 group"
            >
              <div>
                <div className="relative h-40 overflow-hidden bg-navy-900">
                  <img
                    src={course.image}
                    alt={course.title}
                    onError={(e) => {
                      e.currentTarget.src = '/materials/neft-konlarini-ishlatish-cover.svg';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-navy-950/80 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                    {course.category}
                  </span>
                  {isCompleted && (
                    <span className="absolute top-2.5 right-2.5 bg-emerald-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow">
                      <CheckCircleIcon className="w-3 h-3" /> Tugatilgan
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="font-bold text-navy-900 text-[15px] leading-snug line-clamp-2 min-h-10.5 group-hover:text-navy-700 transition">
                    {course.title}
                  </h3>

                  <div className="mt-3 flex items-center gap-4 text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1.5">
                      <ClockIcon className="w-3.5 h-3.5 text-slate-400" />
                      {course.duration}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <BarChart2Icon className="w-3.5 h-3.5 text-navy-700" />
                      {course.level}
                    </span>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCourse(course.id)}
                  className="w-full bg-navy-900 hover:bg-navy-700 active:scale-[0.99] text-white font-semibold text-xs sm:text-[13px] py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 transition shadow-sm"
                >
                  <span>Kursni boshlash</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {visibleCourses.length === 0 && (
        <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center text-sm text-slate-500">
          Bu yo‘nalishda hozircha kurs yo‘q.
        </div>
      )}

      {activeCategory === 'all' && filteredCourses.length > 4 && (
        <div className="mt-5 text-center">
          <button type="button" onClick={onToggleShowAll} className="bg-white border border-slate-200 text-navy-700 hover:text-navy-900 font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition">
            {showAllCourses ? 'Kamroq ko‘rsatish' : `Barcha ${filteredCourses.length} ta kursni ko‘rish`}
          </button>
        </div>
      )}
    </section>
  );
};
