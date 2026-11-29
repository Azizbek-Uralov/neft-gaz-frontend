import React, { useEffect, useRef, useState } from 'react';
import { LIBRARY_BOOKS, NEWS_DATA, TRANSLATIONS } from '../data/platformData';
import type { Course, CourseCategory, Language, LessonVideo, ResourceTab } from '../types';
import {
  BookIcon,
  BookOpenIcon,
  CalculatorIcon,
  ChevronDownIcon,
  DrillIcon,
  FactoryIcon,
  FileTextIcon,
  HomeIcon,
  LayersIcon,
  MenuIcon,
  NewspaperIcon,
  PlayIcon,
  SearchIcon,
  ShieldCheckIcon,
  WorkflowIcon,
  YoutubeIcon,
} from './Icons';

interface HeaderProps {
  lang: Language;
  courses: Course[];
  lessons: LessonVideo[];
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onFilterCategory: (category: CourseCategory) => void;
  onResetFilters: () => void;
  onOpenCourse: (courseId: number) => void;
  onOpenResource: (tab: ResourceTab) => void;
  onOpenPractice: () => void;
  onOpenNews: (newsId: number) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  courses,
  lessons,
  activeNav,
  onSelectNav,
  onFilterCategory,
  onResetFilters,
  onOpenCourse,
  onOpenResource,
  onOpenPractice,
  onOpenNews,
}) => {
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const [resourcesMenuOpen, setResourcesMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  const coursesRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (coursesRef.current && !coursesRef.current.contains(target)) {
        setCoursesMenuOpen(false);
      }
      if (resourcesRef.current && !resourcesRef.current.contains(target)) {
        setResourcesMenuOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(target)) {
        setSearchOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  const q = searchQuery.trim().toLowerCase();
  const matchedCourses = q
    ? courses.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q),
      )
    : courses.slice(0, 3);
  const matchedLessons = q
    ? lessons.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.category.toLowerCase().includes(q) ||
          l.description.toLowerCase().includes(q),
      )
    : [];
  const matchedNews = q
    ? NEWS_DATA.filter(
        (n) => n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q),
      )
    : [];
  const matchedBooks = q
    ? LIBRARY_BOOKS.filter((b) => b.title.toLowerCase().includes(q))
    : [];

  const t = TRANSLATIONS[lang];

  const navClass = (id: string) =>
    activeNav === id
      ? 'bg-navy-700 text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-1.5 shadow-sm transition'
      : 'text-slate-700 hover:text-navy-700 hover:bg-slate-100 px-3.5 py-2 rounded-full text-sm font-semibold flex items-center gap-1 transition';

  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Custom SVG Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onResetFilters();
            onSelectNav('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 shrink-0 group"
        >
          <div className="w-12 h-12 flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-12 h-12 drop-shadow-sm group-hover:scale-105 transition-transform"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M32 10L34.5 6H29.5L32 10ZM44.5 14.5L48.5 12L45 8.5L42.5 12.5L44.5 14.5ZM50 26L54 24.5V29.5L50 28V26ZM19.5 14.5L15.5 12L19 8.5L21.5 12.5L19.5 14.5ZM14 26L10 24.5V29.5L14 28V26Z"
                fill="#1c579e"
              />
              <path
                d="M16 32C16 23.1634 23.1634 16 32 16C40.8366 16 48 23.1634 48 32"
                stroke="#0c2444"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <path
                d="M32 6C32 6 37 12.5 37 17C37 19.7614 34.7614 22 32 22C29.2386 22 27 19.7614 27 17C27 12.5 32 6 32 6Z"
                fill="#1c579e"
              />
              <path
                d="M32 11C32 11 34.5 14.5 34.5 17C34.5 18.3807 33.3807 19.5 32 19.5C30.6193 19.5 29.5 18.3807 29.5 17C29.5 14.5 32 11 32 11Z"
                fill="#f7b924"
              />
              <path
                d="M24 46L29.5 22H34.5L40 46"
                stroke="#0c2444"
                strokeWidth="2.6"
                strokeLinejoin="round"
              />
              <path
                d="M26.5 36H37.5M28 29H36M25.5 41L36.5 33M38.5 41L27.5 33"
                stroke="#1c579e"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M12 47C18 45 26 46 32 50C38 46 46 45 52 47V54C46 52 38 53 32 57C26 53 18 52 12 54V47Z"
                fill="#ffffff"
                stroke="#0c2444"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path d="M32 50V57" stroke="#1c579e" strokeWidth="2.2" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-xl sm:text-[22px] font-extrabold text-navy-900 tracking-tight">
              Neft va Gaz
            </span>
            <span className="block text-xs sm:text-[13px] font-semibold text-navy-700">
              {t.platform_sub}
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5">
          <button
            type="button"
            onClick={() => {
              onSelectNav('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className={navClass('home')}
          >
            <HomeIcon className="w-4 h-4" />
            <span>{t.nav_home}</span>
          </button>

          {/* Kurslar Dropdown */}
          <div className="relative" ref={coursesRef}>
            <button
              type="button"
              onClick={() => {
                setCoursesMenuOpen((p) => !p);
                setResourcesMenuOpen(false);
              }}
              className={navClass('courses')}
            >
              <span>{t.nav_courses}</span>
              <ChevronDownIcon className="w-4 h-4 text-slate-500" />
            </button>
            {coursesMenuOpen && (
              <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('all');
                    onSelectNav('courses');
                    setCoursesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <LayersIcon className="w-4 h-4 text-navy-700" /> Barcha kurslar ({courses.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Qazib olish');
                    onSelectNav('courses');
                    setCoursesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <DrillIcon className="w-4 h-4 text-navy-700" /> Qazib olish va burg'ilash
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Qayta ishlash');
                    onSelectNav('courses');
                    setCoursesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <FactoryIcon className="w-4 h-4 text-navy-700" /> Neft va gazni qayta ishlash
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onFilterCategory('Transport va saqlash');
                    onSelectNav('courses');
                    setCoursesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <WorkflowIcon className="w-4 h-4 text-navy-700" /> Transport va saqlash tizimi
                </button>
              </div>
            )}
          </div>

          <a
            href="#darsliklar-bolimi"
            onClick={() => onSelectNav('lessons')}
            className={navClass('lessons')}
          >
            <YoutubeIcon className="w-4 h-4 text-red-600" />
            <span>{t.nav_lessons}</span>
          </a>

          {/* Resurslar Dropdown */}
          <div className="relative" ref={resourcesRef}>
            <button
              type="button"
              onClick={() => {
                setResourcesMenuOpen((p) => !p);
                setCoursesMenuOpen(false);
              }}
              className={navClass('resources')}
            >
              <span>{t.nav_resources}</span>
              <ChevronDownIcon className="w-4 h-4 text-slate-500" />
            </button>
            {resourcesMenuOpen && (
              <div className="absolute left-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 z-50">
                <button
                  type="button"
                  onClick={() => {
                    onOpenResource('library');
                    setResourcesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <BookOpenIcon className="w-4 h-4 text-navy-700" /> Elektron kutubxona
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenResource('articles');
                    setResourcesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <FileTextIcon className="w-4 h-4 text-navy-700" /> Ilmiy maqolalar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenPractice();
                    setResourcesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <CalculatorIcon className="w-4 h-4 text-navy-700" /> Amaliy topshiriqlar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onOpenResource('standards');
                    setResourcesMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 flex items-center gap-2.5"
                >
                  <ShieldCheckIcon className="w-4 h-4 text-navy-700" /> Texnik standartlar (GOST)
                </button>
              </div>
            )}
          </div>

          <a
            href="#yangiliklar-bolimi"
            onClick={() => onSelectNav('news')}
            className={navClass('news')}
          >
            {t.nav_news}
          </a>
          <a
            href="#biz-haqimizda-bolimi"
            onClick={() => onSelectNav('about')}
            className={navClass('about')}
          >
            {t.nav_about}
          </a>
          <a
            href="#aloqa-bolimi"
            onClick={() => onSelectNav('contact')}
            className={navClass('contact')}
          >
            {t.nav_contact}
          </a>
        </nav>

        {/* Right Search Bar + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <div
            ref={searchRef}
            className="relative flex items-center bg-slate-100 border border-slate-200/90 rounded-full pl-4 pr-1 py-1 w-40 sm:w-52 xl:w-60 focus-within:ring-2 focus-within:ring-navy-700 focus-within:bg-white transition"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(e.target.value.trim().length > 0);
              }}
              placeholder="Qidiruv..."
              className="bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none w-full pr-2"
            />
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Qidirish"
              className="w-8 h-8 rounded-full bg-navy-900 hover:bg-navy-700 text-white flex items-center justify-center shrink-0 transition shadow-sm"
            >
              <SearchIcon className="w-4 h-4" />
            </button>

            {searchOpen && (
              <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 z-50 max-h-96 overflow-y-auto">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Qidiruv natijalari
                  </span>
                  <button
                    type="button"
                    onClick={() => setSearchOpen(false)}
                    className="text-xs text-slate-400 hover:text-slate-700"
                  >
                    Yopish
                  </button>
                </div>

                <div className="space-y-2">
                  {matchedCourses.length === 0 &&
                  matchedLessons.length === 0 &&
                  matchedNews.length === 0 &&
                  matchedBooks.length === 0 ? (
                    <div className="text-center py-6 text-xs text-slate-500">
                      "{searchQuery}" bo'yicha hech narsa topilmadi. Boshqa so'z kiriting (masalan:{' '}
                      <b>burg'ilash</b>, <b>gaz</b>, <b>GTL</b>).
                    </div>
                  ) : (
                    <>
                      {matchedCourses.map((c) => (
                        <button
                          key={`course-${c.id}`}
                          type="button"
                          onClick={() => {
                            onOpenCourse(c.id);
                            setSearchOpen(false);
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 flex items-start gap-3 transition"
                        >
                          <div className="w-8 h-8 rounded-lg bg-navy-900 text-white flex items-center justify-center shrink-0 mt-0.5">
                            <PlayIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-navy-900">{c.title}</div>
                            <div className="text-[11px] text-slate-500">
                              Kurs • {c.duration} • {c.level}
                            </div>
                          </div>
                        </button>
                      ))}

                      {matchedLessons.map((l) => (
                        <a
                          key={l.id}
                          href={l.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setSearchOpen(false)}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-red-50 flex items-start gap-3 transition"
                        >
                          <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                            <YoutubeIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-navy-900">{l.title}</div>
                            <div className="text-[11px] text-slate-500">
                              YouTube darslik • {l.duration}
                            </div>
                          </div>
                        </a>
                      ))}

                      {matchedBooks.map((b) => (
                        <button
                          key={b.title}
                          type="button"
                          onClick={() => {
                            onOpenResource('library');
                            setSearchOpen(false);
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 flex items-start gap-3 transition"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center shrink-0 mt-0.5">
                            <BookIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-navy-900">{b.title}</div>
                            <div className="text-[11px] text-slate-500">Kutubxona • {b.pages}</div>
                          </div>
                        </button>
                      ))}

                      {matchedNews.map((n) => (
                        <button
                          key={`news-${n.id}`}
                          type="button"
                          onClick={() => {
                            onOpenNews(n.id);
                            setSearchOpen(false);
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-blue-50 flex items-start gap-3 transition"
                        >
                          <div className="w-8 h-8 rounded-lg bg-slate-200 text-navy-900 flex items-center justify-center shrink-0 mt-0.5">
                            <NewspaperIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-navy-900 line-clamp-1">
                              {n.title}
                            </div>
                            <div className="text-[11px] text-slate-500">Yangilik • {n.date}</div>
                          </div>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((p) => !p)}
            aria-label="Menyu"
            className="lg:hidden p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-navy-900 transition"
          >
            <MenuIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <button
            type="button"
            onClick={() => {
              onSelectNav('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl bg-navy-700 text-white font-semibold text-sm flex items-center gap-2"
          >
            <HomeIcon className="w-4 h-4" /> {t.nav_home}
          </button>
          <button
            type="button"
            onClick={() => {
              onFilterCategory('all');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm flex items-center justify-between"
          >
            <span>Barcha Kurslar</span>
            <span className="text-xs bg-navy-700/10 text-navy-700 px-2 py-0.5 rounded-full">
              {courses.length} ta
            </span>
          </button>
          <a
            href="#darsliklar-bolimi"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm"
          >
            <span className="flex items-center gap-2">
              <YoutubeIcon className="w-4 h-4 text-red-600" /> {t.nav_lessons}
            </span>
            <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full">
              {lessons.length} ta
            </span>
          </a>
          <button
            type="button"
            onClick={() => {
              onOpenResource('library');
              setMobileMenuOpen(false);
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm"
          >
            Elektron kutubxona va Resurslar
          </button>
          <a
            href="#yangiliklar-bolimi"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm"
          >
            {t.nav_news}
          </a>
          <a
            href="#biz-haqimizda-bolimi"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm"
          >
            {t.nav_about}
          </a>
          <a
            href="#aloqa-bolimi"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-4 py-2.5 rounded-xl hover:bg-slate-100 text-slate-800 font-semibold text-sm"
          >
            {t.nav_contact}
          </a>
        </div>
      )}
    </header>
  );
};
