import React, { useEffect, useRef, useState } from 'react';
import { TRANSLATIONS } from '../data/platformData';
import type { Language, ToastType, UserProfile } from '../types';
import {
  ChevronDownIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
  UserIcon,
  YoutubeIcon,
} from './Icons';

interface TopBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  currentUser: UserProfile | null;
  isAdmin: boolean;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  onChangeLang,
  currentUser,
  isAdmin,
  onOpenAuth,
  onOpenAdmin,
  onToast,
}) => {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText('info@neftgaz-edu.uz');
    } catch {
      const temp = document.createElement('input');
      temp.value = 'info@neftgaz-edu.uz';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    onToast('Email nusxalandi: info@neftgaz-edu.uz', 'success');
  };

  return (
    <div className="bg-navy-900 text-white text-xs sm:text-[13px] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
        {/* Left Contact Info */}
        <div className="flex items-center space-x-4 sm:space-x-6 overflow-x-auto no-scrollbar whitespace-nowrap">
          <a
            href="#aloqa-bolimi"
            className="flex items-center gap-1.5 text-slate-200 hover:text-gold-400 transition"
          >
            <MapPinIcon className="w-3.5 h-3.5 text-gold-500 shrink-0" />
            <span>{TRANSLATIONS[lang].location}</span>
          </a>
          <a
            href="tel:+998911234567"
            onClick={() => onToast("Qo'ng'iroq markazi: +998 91 123 45 67", 'info')}
            className="flex items-center gap-1.5 text-slate-200 hover:text-gold-400 transition"
          >
            <PhoneIcon className="w-3.5 h-3.5 text-gold-500 shrink-0" />
            <span>+998 91 123 45 67</span>
          </a>
          <a
            href="mailto:info@neftgaz-edu.uz"
            onClick={handleCopyEmail}
            className="hidden md:flex items-center gap-1.5 text-slate-200 hover:text-gold-400 transition"
            title="Nusxalash uchun bosing"
          >
            <MailIcon className="w-3.5 h-3.5 text-gold-500 shrink-0" />
            <span>info@neftgaz-edu.uz</span>
          </a>
        </div>

        {/* Right Socials, Language Switcher, Admin & Account */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
          <div className="hidden sm:flex items-center space-x-2">
            <button
              type="button"
              onClick={() => onToast('Telegram kanalimiz: @neftgaz_edu_uz', 'info')}
              aria-label="Telegram"
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-navy-700 flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
              </svg>
            </button>
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-red-600 flex items-center justify-center transition"
            >
              <YoutubeIcon className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onToast("Facebook rasmiy sahifamizga o'tildi", 'info')}
              aria-label="Facebook"
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onToast("LinkedIn professional tarmog'i ochildi", 'info')}
              aria-label="LinkedIn"
              className="w-6 h-6 rounded-full bg-white/10 hover:bg-sky-600 flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </button>
          </div>

          {/* Language Dropdown */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-md font-semibold text-white transition"
            >
              <span>{lang}</span>
              <ChevronDownIcon className="w-3.5 h-3.5" />
            </button>
            {langOpen && (
              <div className="absolute right-0 mt-1.5 w-32 bg-white text-slate-800 rounded-xl shadow-xl border border-slate-100 py-1 z-50">
                {(
                  [
                    { code: 'UZ', label: "🇺🇿 O'zbek" },
                    { code: 'RU', label: '🇷🇺 Русский' },
                    { code: 'EN', label: '🇬🇧 English' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      onChangeLang(item.code);
                      setLangOpen(false);
                      onToast(`Interfeys tili o'zgartirildi: ${item.code}`, 'info');
                    }}
                    className={`w-full text-left px-3 py-1.5 text-xs hover:bg-slate-100 flex items-center justify-between ${
                      lang === item.code ? 'font-semibold text-navy-700' : 'font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] px-1.5 rounded ${
                        lang === item.code ? 'bg-navy-700/10 text-navy-700' : 'text-slate-400'
                      }`}
                    >
                      {item.code}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Admin Panel Button */}
          <button
            type="button"
            onClick={onOpenAdmin}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition shadow-sm ${
              isAdmin
                ? 'bg-emerald-500 hover:bg-emerald-400 text-white'
                : 'bg-white/15 hover:bg-white/25 text-white border border-white/20'
            }`}
          >
            <ShieldCheckIcon className="w-3.5 h-3.5" />
            <span>{isAdmin ? 'Admin (Faol)' : 'Admin Panel'}</span>
          </button>

          {/* User Account Pill */}
          <button
            type="button"
            onClick={onOpenAuth}
            className="flex items-center gap-1.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold px-2.5 py-1 rounded-md text-xs transition shadow-sm"
          >
            <UserIcon className="w-3.5 h-3.5" />
            <span>{currentUser ? currentUser.fullName.split(' ')[0] : 'Kabinet'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
