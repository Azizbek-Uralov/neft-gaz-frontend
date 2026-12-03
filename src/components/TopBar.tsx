import React, { useEffect, useRef, useState } from 'react';
import type { Language, ToastType, UserProfile } from '../types';
import { ChevronDownIcon, ShieldCheckIcon, UserIcon } from './Icons';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currentUser: UserProfile | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const TopBar: React.FC<TopBarProps> = ({ lang, onChangeLang, currentUser, isAdmin, onOpenAuth, onOpenAdmin, onToast }) => {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) setLangOpen(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <div className="bg-navy-900 text-white text-xs sm:text-[13px] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3">
        <span className="text-slate-200 truncate">2026–2027 o‘quv yili <span className="text-white/40 px-1">•</span> Fan kodi: NKI 4809</span>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="relative" ref={langRef}>
            <button type="button" onClick={() => setLangOpen((open) => !open)} className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md font-semibold text-white transition"><span>{lang}</span><ChevronDownIcon className="w-3.5 h-3.5" /></button>
            {langOpen && <div className="absolute right-0 mt-1.5 w-32 bg-white text-slate-800 rounded-xl shadow-xl border border-slate-100 py-1 z-50">{([['UZ', "🇺🇿 O‘zbek"], ['RU', '🇷🇺 Русский'], ['EN', '🇬🇧 English']] as const).map(([code,label]) => <button key={code} type="button" onClick={() => { onChangeLang(code); setLangOpen(false); onToast(`Interfeys tili: ${code}`, 'info'); }} className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-100 ${lang === code ? 'font-bold text-navy-700' : ''}`}>{label}</button>)}</div>}
          </div>
          <button type="button" onClick={onOpenAdmin} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition ${isAdmin ? 'bg-emerald-500 hover:bg-emerald-400 text-white' : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'}`}><ShieldCheckIcon className="w-3.5 h-3.5" /><span>{isAdmin ? 'Admin (Faol)' : 'Admin panel'}</span></button>
          <button type="button" onClick={onOpenAuth} className="flex items-center gap-1.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold px-2.5 py-1 rounded-md text-xs transition"><UserIcon className="w-3.5 h-3.5" /><span>{currentUser ? currentUser.fullName.split(' ')[0] : 'Kabinet'}</span></button>
        </div>
      </div>
    </div>
  );
};
