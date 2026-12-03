import React from 'react';
import { FlameIcon } from './Icons';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="biz-haqimizda-bolimi"
      className="bg-white border-t border-slate-200/80 py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-navy-700 text-xs font-bold px-3 py-1.5 rounded-full">
              <FlameIcon className="w-4 h-4 text-gold-600" />
              <span>IQTISODIYOT VA PEDAGOGIKA UNIVERSITETI • NODAVLAT TA’LIM MUASSASASI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
              “Neft konlarini ishlatish” fani uchun o‘quv platforma
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong>60721800 – Neft va gaz ishi</strong> yo‘nalishining 4-kurs talabalari
              uchun 7-semestrda o‘qitiladigan fan. Platformada fan dasturi, malaka talablari,
              ma’ruza va amaliy mashg‘ulot materiallari jamlangan.
            </p>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-slate-200/80 bg-surface flex flex-col sm:flex-row">
            <img src="/phd-doctor.jpg" alt="Oripova Shahlo Karimovna" className="w-full sm:w-52 h-64 sm:h-auto object-cover object-top" />
            <div className="p-5 self-center">
              <div className="text-xs font-bold text-navy-700">FAN MUALLIFI</div>
              <h3 className="text-lg font-extrabold text-navy-900 mt-2">Oripova Shahlo Karimovna</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                Iqtisodiyot va pedagogika universiteti nodavlat ta’lim muassasasi “Ijtimoiy-iqtisodiy va muhandislik fanlari” fakulteti “Neft va gaz ishi” kafedrasi v.b. dotsenti, texnika fanlari falsafa doktori (PhD).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
