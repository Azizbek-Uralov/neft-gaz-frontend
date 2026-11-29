import React from 'react';
import { NEWS_DATA, TRANSLATIONS } from '../data/platformData';
import type { Language } from '../types';
import { ArrowRightIcon, CalendarIcon, ChevronRightIcon } from './Icons';

interface NewsSectionProps {
  lang: Language;
  onOpenNews: (newsId: number) => void;
  onShowAllNews: () => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({
  lang,
  onOpenNews,
  onShowAllNews,
}) => {
  return (
    <section id="yangiliklar-bolimi">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-7 bg-navy-700 rounded-full" />
          <h2 className="text-xl sm:text-2xl font-extrabold text-navy-900 tracking-tight">
            {TRANSLATIONS[lang].latest_news}
          </h2>
        </div>
        <button
          type="button"
          onClick={onShowAllNews}
          className="text-navy-700 hover:text-navy-900 font-bold text-sm flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-white transition"
        >
          <span>Barchasi</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {NEWS_DATA.map((item) => (
          <article
            key={item.id}
            onClick={() => onOpenNews(item.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-200/80 cursor-pointer flex flex-col justify-between transition group"
          >
            <div>
              <div className="relative h-36 overflow-hidden bg-slate-200">
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co/600x360/1c579e/ffffff?text=Yangiliklar';
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 left-2.5 bg-gold-500 text-navy-950 text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  {item.tag}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium mb-1.5">
                  <CalendarIcon className="w-3.5 h-3.5 text-navy-700" />
                  <span>{item.date}</span>
                </div>
                <h3 className="font-bold text-navy-900 text-sm leading-snug line-clamp-2 group-hover:text-navy-700 transition">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {item.summary}
                </p>
              </div>
            </div>
            <div className="px-4 pb-3.5">
              <span className="text-xs font-bold text-navy-700 group-hover:underline inline-flex items-center gap-1">
                Batafsil o'qish <ChevronRightIcon className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
