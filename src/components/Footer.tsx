import React from 'react';
import { FlameIcon } from './Icons';

interface FooterProps {
  onScrollToCourses: () => void;
  onOpenSubject: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToCourses, onOpenSubject }) => {
  return (
    <footer id="aloqa-bolimi" className="bg-navy-950 text-slate-300 pt-14 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-700 flex items-center justify-center text-gold-400"><FlameIcon className="w-6 h-6" /></div>
              <div><span className="block text-lg font-extrabold text-white">Neft va gaz ishi</span><span className="block text-xs text-slate-400">Fan o‘quv platformasi</span></div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">Iqtisodiyot va pedagogika universiteti “Neft konlarini ishlatish” fani materiallari.</p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-base">Fan bo‘limlari</h4>
            <ul className="space-y-2 text-sm">
              <li><button type="button" onClick={onScrollToCourses} className="hover:text-gold-400 transition">Fan haqida</button></li>
              <li><button type="button" onClick={onOpenSubject} className="hover:text-gold-400 transition">Me’yoriy hujjatlar</button></li>
              <li><button type="button" onClick={onOpenSubject} className="hover:text-gold-400 transition">O‘quv materiallari</button></li>
              <li><button type="button" onClick={onOpenSubject} className="hover:text-gold-400 transition">Nazorat testlari</button></li>
              <li><button type="button" onClick={onOpenSubject} className="hover:text-gold-400 transition">Muallif</button></li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h4 className="text-white font-bold text-base mb-3">Fan bo‘yicha aloqa</h4>
            <p className="text-sm text-slate-400 leading-relaxed">Ushbu platforma hozircha ma’lumotlarni yubormaydi yoki saqlamaydi. Fan materiallari va nazorat testlaridan foydalanish uchun yuqoridagi bo‘limlarni oching.</p>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3"><p>© Iqtisodiyot va pedagogika universiteti • Neft va gaz ishi</p><p>“Neft konlarini ishlatish” fani</p></div>
      </div>
    </footer>
  );
};
