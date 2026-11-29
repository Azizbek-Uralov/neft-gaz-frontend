import React, { useState } from 'react';
import type { ResourceTab } from '../types';
import { FlameIcon, MailIcon, MapPinIcon, PhoneIcon, SendIcon } from './Icons';

interface FooterProps {
  onScrollToCourses: () => void;
  onScrollToLessons: () => void;
  onOpenResource: (tab: ResourceTab) => void;
  onOpenPractice: () => void;
  onOpenCertificate: () => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onSubmitContact: (payload: {
    name: string;
    phone: string;
    message: string;
  }) => Promise<void>;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToCourses,
  onScrollToLessons,
  onOpenResource,
  onOpenPractice,
  onOpenCertificate,
  onOpenAuth,
  onOpenAdmin,
  onSubmitContact,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmitContact({ name, phone, message });
      setName('');
      setPhone('');
      setMessage('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer
      id="aloqa-bolimi"
      className="bg-navy-950 text-slate-300 pt-14 pb-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          {/* Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-navy-700 flex items-center justify-center text-gold-400">
                <FlameIcon className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-lg font-extrabold text-white">Neft va Gaz</span>
                <span className="block text-xs text-slate-400">Ta'lim Platformasi</span>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Neft va gaz sanoati mutaxassislari malakasini oshirish, talabalar uchun zamonaviy
              elektron darsliklar va amaliy laboratoriyalar portali.
            </p>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2.5">
                <MapPinIcon className="w-4 h-4 text-gold-500 shrink-0" /> Qashqadaryo viloyati,
                Qarshi shahri, Mustaqillik shoh ko'chasi 24
              </p>
              <p className="flex items-center gap-2.5">
                <PhoneIcon className="w-4 h-4 text-gold-500 shrink-0" /> +998 91 123 45 67
              </p>
              <p className="flex items-center gap-2.5">
                <MailIcon className="w-4 h-4 text-gold-500 shrink-0" /> info@neftgaz-edu.uz
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-white font-bold text-base">Tezkor havolalar</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={onScrollToCourses}
                  className="hover:text-gold-400 transition"
                >
                  Barcha o'quv kurslari
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScrollToLessons}
                  className="hover:text-gold-400 transition"
                >
                  YouTube video darsliklar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenResource('library')}
                  className="hover:text-gold-400 transition"
                >
                  Elektron kutubxona (PDF)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenPractice}
                  className="hover:text-gold-400 transition"
                >
                  Muhandislik kalkulyatori
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCertificate}
                  className="hover:text-gold-400 transition"
                >
                  Sertifikatni tekshirish
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="hover:text-gold-400 transition"
                >
                  Talaba kabineti
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hover:text-gold-400 transition text-gold-400 font-semibold"
                >
                  Admin Panel (Darsliklar boshqaruvi)
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-5">
            <h4 className="text-white font-bold text-base mb-3">Savolingiz bormi? Bizga yozing</h4>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ismingiz"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 000 00 00"
                  className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500"
                />
              </div>
              <textarea
                rows={2}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Xabaringiz yoki qiziqtirgan kurs nomi..."
                className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500"
              />
              <button
                type="submit"
                disabled={submitting}
                className="bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-navy-950 font-bold text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition"
              >
                <SendIcon className="w-4 h-4" />
                <span>{submitting ? 'Yuborilmoqda...' : 'Xabar yuborish'}</span>
              </button>
            </form>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3">
          <p>© 2026 Neft va Gaz Ta'lim Platformasi. Barcha huquqlar himoyalangan.</p>
          <p>Qarshi muhandislik va energetika ta'lim loyihasi</p>
        </div>
      </div>
    </footer>
  );
};
