import React from 'react';
import {
  AwardIcon,
  BadgeCheckIcon,
  BookOpenIcon,
  Building2Icon,
  FlameIcon,
  UsersIcon,
} from './Icons';

interface AboutSectionProps {
  onOpenCertificate: () => void;
  onOpenConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenCertificate,
  onOpenConsultation,
}) => {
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
              <span>MILLIY NEFT-GAZ TA'LIM TASHABBUSI</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 leading-tight">
              Qarshi muhandislik markazi va zamonaviy raqamli akademiya
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              <strong>Neft va Gaz Ta'lim Platformasi</strong> — O'zbekistonning neft va gaz
              sanoati uchun yuqori malakali muhandislar, burg'ilash ustalari va texnologlarni
              tayyorlashga ixtisoslashgan zamonaviy onlayn o'quv markazi. Dasturlarimiz Sho'rtan,
              Muborak va O'zbekneftgaz korxonalari amaliy tajribasi asosida ishlab chiqilgan.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenCertificate}
                className="bg-navy-900 hover:bg-navy-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
              >
                <BadgeCheckIcon className="w-4 h-4 text-gold-400" />
                <span>Sertifikat namunasini ko'rish</span>
              </button>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="border border-slate-300 hover:border-navy-700 text-navy-900 text-sm font-semibold px-5 py-2.5 rounded-xl transition"
              >
                Mutaxassis bilan bog'lanish
              </button>
            </div>
          </div>

          {/* 4 Key Statistics Cards */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="bg-surface rounded-2xl p-5 border border-slate-200/70">
              <div className="w-10 h-10 rounded-xl bg-navy-700 text-white flex items-center justify-center mb-3">
                <UsersIcon className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy-900">1,450+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                Faol talabalar va muhandislar
              </div>
            </div>
            <div className="bg-surface rounded-2xl p-5 border border-slate-200/70">
              <div className="w-10 h-10 rounded-xl bg-gold-500 text-navy-950 flex items-center justify-center mb-3">
                <BookOpenIcon className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy-900">25+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                Ixtisoslashtirilgan video kurslar
              </div>
            </div>
            <div className="bg-surface rounded-2xl p-5 border border-slate-200/70">
              <div className="w-10 h-10 rounded-xl bg-navy-900 text-white flex items-center justify-center mb-3">
                <Building2Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy-900">15+</div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                Hamkor zavod va kon boshqarmalari
              </div>
            </div>
            <div className="bg-surface rounded-2xl p-5 border border-slate-200/70">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-3">
                <AwardIcon className="w-5 h-5" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-navy-900">98%</div>
              <div className="text-xs sm:text-sm font-medium text-slate-600 mt-1">
                Bitiruvchilarning ishga joylashuvi
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
