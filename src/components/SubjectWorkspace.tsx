import React, { useState } from 'react';
import { XIcon } from './Icons';

type SubjectTab = 'home' | 'about' | 'standards' | 'materials' | 'tests' | 'author';

const menu: Array<{ id: SubjectTab; label: string }> = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'about', label: 'Fan haqida' },
  { id: 'standards', label: 'Fan me’yoriy hujjatlari' },
  { id: 'materials', label: 'O‘quv materiallari' },
  { id: 'tests', label: 'Nazorat testlari' },
  { id: 'author', label: 'Muallif' },
];

const standards = [
  { title: 'Fan o‘quv dasturi: Neft konlarini ishlatish', href: '/materials/oquv-dasturi-neft-konlarini-ishlatish.pdf', detail: '2026–2027 o‘quv yili • NKI 4809' },
  { title: '60721800 – Neft va gaz ishi malaka talablari', href: '/materials/malaka-talablari-neft-gaz-ishi.pdf', detail: 'Malaka talablari, 2023' },
  { title: 'Neft va gaz ishi faoliyat turlari', href: '/materials/neft-gaz-faoliyat-turlari.pdf', detail: 'Yo‘nalish bo‘yicha hujjat' },
];

const questions = [
  { q: 'O‘quv dasturida fan uchun jami yuklama qancha?', a: ['90/60 soat', '150/120 soat', '30/30 soat'], correct: 1 },
  { q: 'Neft konlarini ishlatish fanida qaysi quduq ishlatish usullari o‘rganiladi?', a: ['Faqat rotorli burg‘ilash', 'Faqat ochiq usulda qazib olish', 'Favvora, gazlift va chuqurlik nasoslari'], correct: 2 },
  { q: 'O‘quv dasturida fan qaysi semestrlarda ko‘rsatilgan?', a: ['7 va 8-semestrlarda', 'Faqat 1-semestrda', 'Faqat 4-semestrda'], correct: 0 },
];

interface SubjectWorkspaceProps {
  onClose: () => void;
  onOpenOfficialTest: () => void;
}

export const SubjectWorkspace: React.FC<SubjectWorkspaceProps> = ({ onClose, onOpenOfficialTest }) => {
  const [tab, setTab] = useState<SubjectTab>('home');
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const title = menu.find((item) => item.id === tab)?.label ?? 'Bosh sahifa';
  const openTab = (next: SubjectTab) => {
    setTab(next);
    setAnswers({});
  };

  return (
    <div className="fixed inset-0 z-[60] bg-surface overflow-y-auto">
      <div className="min-h-screen flex flex-col lg:flex-row">
        <aside className="lg:w-64 shrink-0 bg-navy-900 text-white lg:min-h-screen">
          <div className="px-5 py-5 border-b border-white/10">
            <div className="text-xs font-semibold text-blue-200">Iqtisodiyot va pedagogika universiteti</div>
            <div className="text-[11px] text-slate-300 mt-0.5">Nodavlat ta’lim muassasasi</div>
            <div className="mt-1 text-lg font-extrabold">Neft va gaz ishi</div>
          </div>
          <nav className="p-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1" aria-label="Fan bo‘limlari">
            {menu.map((item) => (
              <button key={item.id} type="button" onClick={() => openTab(item.id)}
                className={`text-left px-3 py-3 rounded-lg text-sm font-semibold transition ${tab === item.id ? 'bg-navy-950 text-white border-l-2 border-gold-500' : 'text-slate-200 hover:bg-white/10'}`}>
                {item.label}
              </button>
            ))}
            <button type="button" onClick={onClose} className="text-left px-3 py-3 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/10">Chiqish</button>
          </nav>
        </aside>

        <main className="flex-1 min-w-0">
          <header className="bg-white border-b border-slate-200 px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">60721800 – Neft va gaz ishi • 4-kurs • 7-semestr</p>
              <h1 className="text-xl font-extrabold text-navy-900 mt-1">{title}</h1>
            </div>
            <button type="button" onClick={onClose} aria-label="Sahifani yopish" className="p-2 rounded-xl text-navy-900 hover:bg-slate-100"><XIcon className="w-5 h-5" /></button>
          </header>

          <div className="p-4 sm:p-8 max-w-6xl mx-auto">
            {tab === 'home' && <>
              <div className="rounded-2xl bg-white border-t-4 border-navy-700 shadow-sm p-6 sm:p-8 mb-6">
                <p className="text-sm text-navy-700 font-bold">Iqtisodiyot va pedagogika universiteti</p>
                <h2 className="text-2xl font-extrabold text-navy-900 mt-2">“Neft konlarini ishlatish” fani</h2>
                <p className="text-sm text-slate-600 mt-3 max-w-3xl leading-relaxed">Fanning me’yoriy hujjatlari, ma’ruza va amaliy mashg‘ulot materiallari, nazorat testlari hamda muallif ma’lumotlari.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {menu.slice(1).map((item) => <button key={item.id} type="button" onClick={() => openTab(item.id)} className="min-h-28 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md hover:border-navy-700 p-5 text-left transition">
                  <span className="block w-8 h-1 rounded-full bg-gold-500 mb-4"/><span className="text-base font-bold text-navy-900">{item.label}</span><span className="block text-sm text-slate-500 mt-1">Bo‘limni ochish →</span>
                </button>)}
              </div>
            </>}

            {tab === 'about' && <section className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm">
              <p className="text-sm font-bold text-navy-700">Fan/modul kodi: NKI 4809</p>
              <h2 className="text-xl font-extrabold text-navy-900 mt-2">Neft konlarini ishlatish</h2>
              <p className="text-slate-600 mt-4 leading-relaxed">Fan neft konlarini ishlatish texnologiyalari va rejimlari, qatlam hamda ishlash jarayonlari modellari, quduqlarni joylashtirish, quduq tubiga ta’sir etish va neft beraoluvchanlikni oshirish usullarini qamrab oladi. Favvora, gazlift va chuqurlik nasoslari yordamida quduqlarni ishlatish, ko‘p qatlamli konlar va ishlatishdagi asoratlarni bartaraf etish ham o‘rganiladi.</p>
              <div className="grid sm:grid-cols-3 gap-3 mt-6">{[['O‘quv yili','2026–2027'],['Semestr','7, 8'],['Kredit','5/4 ECTS']].map(([k,v])=><div key={k} className="bg-surface rounded-xl p-4"><div className="text-xs text-slate-500">{k}</div><div className="font-bold text-navy-900 mt-1">{v}</div></div>)}</div>
            </section>}

            {tab === 'standards' && <div className="grid sm:grid-cols-2 gap-4">{standards.map((doc) => <article key={doc.href} className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between gap-5"><div><div className="text-xs font-bold text-navy-700">FAN ME’YORIY HUJJATI</div><h2 className="font-bold text-navy-900 mt-2">{doc.title}</h2><p className="text-sm text-slate-500 mt-1">{doc.detail}</p></div><a href={doc.href} target="_blank" rel="noreferrer" className="inline-flex justify-center items-center rounded-xl bg-navy-900 hover:bg-navy-700 text-white font-bold text-sm px-4 py-3 transition">Hujjatni ochish ↗</a></article>)}</div>}

            {tab === 'materials' && <div className="space-y-6">
              <article className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"><div><div className="text-xs font-bold text-navy-700">MA’RUZA MATERIALLARI</div><h2 className="font-bold text-navy-900 mt-2">Neft konlarini ishlatish bo‘yicha ma’ruzalar</h2><p className="text-sm text-slate-500 mt-1">RAR arxiv • yuklab olish uchun</p></div><a href="/materials/maruza-materiallari.rar" download className="text-center rounded-xl bg-navy-900 hover:bg-navy-700 text-white font-bold text-sm px-5 py-3 transition">Arxivni yuklab olish</a></article>
              <h2 className="font-extrabold text-navy-900">Amaliy mashg‘ulotlar</h2><div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">{Array.from({length:15},(_,i)=>i+1).map((n)=><a key={n} href={`/materials/practical/${n}-A.pdf`} target="_blank" rel="noreferrer" className="rounded-xl bg-white border border-slate-200 hover:border-navy-700 p-4 text-center text-sm font-bold text-navy-900 transition">{n}-amaliy mashg‘ulot <span className="block text-xs font-normal text-slate-500 mt-1">PDF ochish ↗</span></a>)}</div>
            </div>}

            {tab === 'tests' && <section className="space-y-4">
              <div className="rounded-2xl bg-navy-900 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div><h2 className="font-extrabold text-lg">Rasmiy nazorat testi</h2><p className="text-sm text-slate-200 mt-1">Javoblar hisob qaydnomasida tekshiriladi va natija saqlanadi.</p></div>
                <button type="button" onClick={onOpenOfficialTest} className="shrink-0 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-bold px-5 py-3 transition">Testni boshlash</button>
              </div>
              <h2 className="font-bold text-navy-900 pt-2">Mavzularni mustaqil tekshirish</h2>
              {questions.map((question, i)=><article key={question.q} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm"><h3 className="font-bold text-navy-900">{i+1}. {question.q}</h3><div className="grid gap-2 mt-4">{question.a.map((option,j)=><label key={option} className={`cursor-pointer rounded-xl border p-3 text-sm transition ${answers[i] === j ? 'border-navy-700 bg-blue-50 text-navy-900' : 'border-slate-200 text-slate-700 hover:border-slate-400'}`}><input type="radio" name={`q-${i}`} checked={answers[i] === j} onChange={()=>setAnswers((prev)=>({...prev,[i]:j}))} className="mr-2 accent-[#1c579e]"/>{option}</label>)}</div></article>)}
              <div className="text-sm font-semibold text-navy-900">{Object.keys(answers).length === questions.length ? `Natija: ${questions.filter((q,i)=>answers[i] === q.correct).length}/${questions.length}` : 'Natijani ko‘rish uchun barcha savollarga javob bering.'}</div>
            </section>}

            {tab === 'author' && <section className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden sm:flex">
              <img src="/phd-doctor.jpg" alt="Oripova Shahlo Karimovna" className="w-full sm:w-72 h-80 sm:h-auto object-cover object-top" />
              <div className="p-6 sm:p-8 self-center"><div className="text-xs font-bold text-navy-700">FAN MUALLIFI</div><h2 className="text-2xl font-extrabold text-navy-900 mt-2">Oripova Shahlo Karimovna</h2><p className="text-slate-600 leading-relaxed mt-4">Iqtisodiyot va pedagogika universiteti nodavlat ta’lim muassasasi “Ijtimoiy-iqtisodiy va muhandislik fanlari” fakulteti “Neft va gaz ishi” kafedrasi v.b. dotsenti, texnika fanlari falsafa doktori (PhD).</p></div>
            </section>}
          </div>
        </main>
      </div>
    </div>
  );
};
