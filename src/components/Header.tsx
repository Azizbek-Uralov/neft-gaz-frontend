import React, { useEffect, useRef, useState } from 'react';
import type { Course, Language } from '../types';
import { MenuIcon, SearchIcon, XIcon } from './Icons';

interface HeaderProps {
  lang: Language;
  courses: Course[];
  activeNav: string;
  onSelectNav: (nav: string) => void;
  onResetFilters: () => void;
  onOpenSubject: () => void;
  onOpenCourse: (courseId: number) => void;
}

export const Header: React.FC<HeaderProps> = ({ lang, courses, activeNav, onSelectNav, onResetFilters, onOpenSubject, onOpenCourse }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeSearch = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setSearchOpen(false);
    };
    document.addEventListener('click', closeSearch);
    return () => document.removeEventListener('click', closeSearch);
  }, []);

  const matchedCourses = courses.filter((course) =>
    `${course.title} ${course.description}`.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  );
  const navItems = [
    { id: 'home', label: lang === 'EN' ? 'Home' : lang === 'RU' ? 'Главная' : 'Bosh sahifa', href: '#top' },
    { id: 'courses', label: lang === 'EN' ? 'Course' : lang === 'RU' ? 'Дисциплина' : 'Fan', href: '#kurslar-bolimi' },
    { id: 'resources', label: lang === 'EN' ? 'Materials' : lang === 'RU' ? 'Материалы' : 'Fan materiallari', action: true },
    { id: 'about', label: lang === 'EN' ? 'About' : lang === 'RU' ? 'Об авторе' : 'Muallif', href: '#biz-haqimizda-bolimi' },
    { id: 'contact', label: lang === 'EN' ? 'Contact' : lang === 'RU' ? 'Контакты' : 'Aloqa', href: '#aloqa-bolimi' },
  ];

  const navClass = (id: string) => `px-3 py-2 rounded-full text-sm font-semibold transition ${activeNav === id ? 'bg-navy-700 text-white shadow-sm' : 'text-slate-700 hover:text-navy-700 hover:bg-slate-100'}`;
  const openMaterials = () => {
    onOpenSubject();
    setMobileMenuOpen(false);
  };

  return (
    <header id="top" className="bg-white sticky top-0 z-40 shadow-sm border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a href="#top" onClick={() => { onResetFilters(); onSelectNav('home'); }} className="flex items-center gap-3 shrink-0">
          <img src="/university-logo.jpg" alt="Iqtisodiyot va pedagogika universiteti logotipi" className="w-14 h-14 rounded-lg object-contain shrink-0" />
          <span className="leading-tight"><strong className="block text-lg sm:text-xl text-navy-900">Neft va gaz ishi</strong><span className="block text-xs text-navy-700 font-semibold">Iqtisodiyot va pedagogika universiteti</span></span>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => item.action ? (
            <button key={item.id} type="button" onClick={openMaterials} className={navClass(item.id)}>{item.label}</button>
          ) : (
            <a key={item.id} href={item.href} onClick={() => onSelectNav(item.id)} className={navClass(item.id)}>{item.label}</a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div ref={searchRef} className="relative hidden sm:flex items-center bg-slate-100 border border-slate-200 rounded-full pl-4 pr-1 py-1 w-44 xl:w-60 focus-within:ring-2 focus-within:ring-navy-700 focus-within:bg-white transition">
            <input value={searchQuery} onFocus={() => setSearchOpen(true)} onChange={(event) => { setSearchQuery(event.target.value); setSearchOpen(true); }} placeholder="Fan bo‘yicha qidirish" className="bg-transparent text-sm text-slate-800 placeholder-slate-400 focus:outline-none w-full pr-2" />
            <button type="button" onClick={() => setSearchOpen((open) => !open)} aria-label="Qidirish" className="w-8 h-8 rounded-full bg-navy-900 text-white flex items-center justify-center"><SearchIcon className="w-4 h-4" /></button>
            {searchOpen && searchQuery.trim() && <div className="absolute right-0 top-12 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50">
              {matchedCourses.length ? matchedCourses.map((course) => <button key={course.id} type="button" onClick={() => { onOpenCourse(course.id); setSearchQuery(''); setSearchOpen(false); }} className="w-full text-left p-3 rounded-xl hover:bg-blue-50"><span className="block text-sm font-bold text-navy-900">{course.title}</span><span className="text-xs text-slate-500">{course.level} • {course.duration}</span></button>) : <p className="p-3 text-sm text-slate-500">Fan bo‘yicha natija topilmadi.</p>}
            </div>}
          </div>
          <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'} className="lg:hidden p-2 rounded-xl text-navy-900 hover:bg-slate-100">{mobileMenuOpen ? <XIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}</button>
        </div>
      </div>

      {mobileMenuOpen && <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
        {navItems.map((item) => item.action ? <button key={item.id} type="button" onClick={openMaterials} className="w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-navy-900 hover:bg-slate-100">{item.label}</button> : <a key={item.id} href={item.href} onClick={() => { onSelectNav(item.id); setMobileMenuOpen(false); }} className="block px-4 py-3 rounded-xl text-sm font-semibold text-navy-900 hover:bg-slate-100">{item.label}</a>)}
      </nav>}
    </header>
  );
};
