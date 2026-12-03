import React, { useState } from 'react';
import { FlameIcon, SendIcon } from './Icons';

interface FooterProps {
  onScrollToCourses: () => void;
  onOpenSubject: () => void;
  onOpenAdmin: () => void;
  onSubmitContact: (payload: { name: string; phone: string; message: string }) => Promise<void>;
}

export const Footer: React.FC<FooterProps> = ({ onScrollToCourses, onOpenSubject, onOpenAdmin, onSubmitContact }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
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
              <li><button type="button" onClick={onOpenAdmin} className="hover:text-gold-400 transition text-gold-400 font-semibold">Admin panel</button></li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h4 className="text-white font-bold text-base mb-3">Fan bo‘yicha xabar yuborish</h4>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Ismingiz" className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500" />
                <input type="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Telefon raqamingiz" className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500" />
              </div>
              <textarea rows={2} required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Savol yoki xabaringiz" className="w-full bg-white/10 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-gold-500" />
              <button type="submit" disabled={submitting} className="bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-navy-950 font-bold text-sm px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition"><SendIcon className="w-4 h-4" /><span>{submitting ? 'Yuborilmoqda...' : 'Xabar yuborish'}</span></button>
            </form>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-3"><p>© Iqtisodiyot va pedagogika universiteti • Neft va gaz ishi</p><p>“Neft konlarini ishlatish” fani</p></div>
      </div>
    </footer>
  );
};
