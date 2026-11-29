import React, { useState } from 'react';
import { api, getAdminToken, type AdminInquiry } from '../services/api';
import type { Course, CourseCategory, LessonVideo, ToastType } from '../types';
import {
  getYouTubeThumbnail,
  getYouTubeVideoId,
  isValidYouTubeUrl,
  normalizeYouTubeUrl,
} from '../utils/youtube';
import {
  ExternalLinkIcon,
  LockIcon,
  LogOutIcon,
  PencilIcon,
  PlusIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  Trash2Icon,
  XIcon,
  YoutubeIcon,
} from './Icons';
import { ModalBackdrop } from './Modals';

interface AdminPanelModalProps {
  isAdmin: boolean;
  lessons: LessonVideo[];
  courses: Course[];
  onLogin: (password: string) => boolean | Promise<boolean>;
  onLogout: () => void;
  onAddLesson: (lesson: Omit<LessonVideo, 'id' | 'createdAt'>) => void;
  onUpdateLesson: (id: string, lesson: Omit<LessonVideo, 'id' | 'createdAt'>) => void;
  onDeleteLesson: (id: string) => void;
  onUpdateModuleYoutubeUrl: (courseId: number, moduleIdx: number, youtubeUrl: string) => void;
  onResetDefaults: () => void;
  onClose: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

const CATEGORIES: Exclude<CourseCategory, 'all'>[] = [
  'Qazib olish',
  'Qayta ishlash',
  'Transport va saqlash',
];

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isAdmin,
  lessons,
  courses,
  onLogin,
  onLogout,
  onAddLesson,
  onUpdateLesson,
  onDeleteLesson,
  onUpdateModuleYoutubeUrl,
  onResetDefaults,
  onClose,
  onToast,
}) => {
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'lessons' | 'modules' | 'inquiries' | 'security'>('lessons');
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiryPage, setInquiryPage] = useState(1);
  const [inquiryTotal, setInquiryTotal] = useState(0);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Lesson form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Exclude<CourseCategory, 'all'>>('Qazib olish');
  const [instructor, setInstructor] = useState('');
  const [duration, setDuration] = useState('');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [description, setDescription] = useState('');

  // Course module editor state
  const [selectedCourseId, setSelectedCourseId] = useState<number>(courses[0]?.id || 1);
  const [moduleUrls, setModuleUrls] = useState<Record<string, string>>({});

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setCategory('Qazib olish');
    setInstructor('');
    setDuration('');
    setYoutubeUrl('');
    setDescription('');
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await onLogin(password);
    if (!ok) {
      onToast("Parol noto'g'ri! Qayta urinib ko'ring.", 'error');
    } else {
      setPassword('');
    }
  };

  const handleLessonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidYouTubeUrl(youtubeUrl)) {
      onToast(
        "Iltimos, to'g'ri YouTube silka kiriting (masalan: https://www.youtube.com/watch?v=... yoki https://youtu.be/...)",
        'error',
      );
      return;
    }

    const payload = {
      title: title.trim(),
      category,
      instructor: instructor.trim() || 'Platforma o‘qituvchisi',
      duration: duration.trim() || '20 daqiqa',
      youtubeUrl: normalizeYouTubeUrl(youtubeUrl),
      description:
        description.trim() || "YouTube orqali taqdim etilgan neft-gaz o'quv video darsligi.",
    };

    if (editingId) {
      onUpdateLesson(editingId, payload);
      onToast("Darslik va YouTube silka muvaffaqiyatli yangilandi!", 'success');
    } else {
      onAddLesson(payload);
      onToast("Yangi darslik YouTube silkasi bilan qo'shildi!", 'success');
    }
    resetForm();
  };

  const startEdit = (lesson: LessonVideo) => {
    setEditingId(lesson.id);
    setTitle(lesson.title);
    setCategory(lesson.category);
    setInstructor(lesson.instructor);
    setDuration(lesson.duration);
    setYoutubeUrl(lesson.youtubeUrl);
    setDescription(lesson.description);
  };

  const previewVideoId = getYouTubeVideoId(youtubeUrl);
  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  const loadInquiries = async (page = inquiryPage) => {
    const token = getAdminToken();
    if (!token) return;
    setInquiriesLoading(true);
    try {
      const result = await api.getAdminInquiries(token, page);
      setInquiries(result.items);
      setInquiryPage(result.page);
      setInquiryTotal(result.total);
    } catch (error) {
      onToast(error instanceof Error ? error.message : "Murojaatlarni yuklab bo'lmadi", 'error');
    } finally {
      setInquiriesLoading(false);
    }
  };

  if (!isAdmin) {
    return (
      <ModalBackdrop onClose={onClose} maxWidthClass="max-w-md">
        <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
          <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
            <ShieldCheckIcon className="w-5 h-5 text-gold-400" /> Admin Panelga Kirish
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleLoginSubmit} className="p-6 space-y-4">
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-navy-900 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <LockIcon className="w-4 h-4 text-navy-700" /> Admin huquqlari:
            </div>
            <p className="text-slate-600">
              Admin darsliklar bo'limiga YouTube silkalarini qo'shishi, tahrirlashi, o'chirishi
              hamda kurs modullariga YouTube havolalarini biriktirishi mumkin.
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">Admin paroli</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolni kiriting..."
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy-700"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="flex-1 bg-navy-900 hover:bg-navy-700 text-white font-bold text-sm py-2.5 px-4 rounded-xl transition"
            >
              Kirish
            </button>
          </div>
        </form>
      </ModalBackdrop>
    );
  }

  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-5xl">
      {/* Header */}
      <div className="bg-navy-900 text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center">
            <ShieldCheckIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-base sm:text-lg">
              Admin Panel — Darsliklar va YouTube Havolalar Boshqaruvi
            </h3>
            <p className="text-xs text-slate-300">
              Darsliklar to'g'ridan-to'g'ri YouTube silkasi orqali ochiladi (loyihadan video
              chaqirilmaydi)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              resetForm();
            }}
            className="text-xs font-semibold bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition"
            title="Standart holatga qaytarish"
          >
            <RotateCcwIcon className="w-3.5 h-3.5" /> Tiklash
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="text-xs font-semibold bg-red-500/20 hover:bg-red-500/30 text-red-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition"
          >
            <LogOutIcon className="w-3.5 h-3.5" /> Chiqish
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 pt-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-surface">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('lessons')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition flex items-center gap-2 ${
              activeTab === 'lessons'
                ? 'bg-white text-navy-900 border-navy-700'
                : 'text-slate-600 border-transparent hover:text-navy-900'
            }`}
          >
            <YoutubeIcon className="w-4 h-4 text-red-600" />
            <span>Darsliklar ({lessons.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('modules')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition ${
              activeTab === 'modules'
                ? 'bg-white text-navy-900 border-navy-700'
                : 'text-slate-600 border-transparent hover:text-navy-900'
            }`}
          >
            Kurs modullari YouTube silkasi ({courses.length} kurs)
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('inquiries');
              void loadInquiries();
            }}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition ${
              activeTab === 'inquiries'
                ? 'bg-white text-navy-900 border-navy-700'
                : 'text-slate-600 border-transparent hover:text-navy-900'
            }`}
          >
            Murojaatlar
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition ${
              activeTab === 'security'
                ? 'bg-white text-navy-900 border-navy-700'
                : 'text-slate-600 border-transparent hover:text-navy-900'
            }`}
          >
            Xavfsizlik
          </button>
        </div>
      </div>

      {activeTab === 'security' ? (
        <form
          className="max-w-xl p-6 space-y-4"
          onSubmit={async (event) => {
            event.preventDefault();
            try {
              await api.changeAdminPassword(currentPassword, newPassword);
              setCurrentPassword('');
              setNewPassword('');
              onLogout();
              onToast('Parol yangilandi. Yangi parol bilan qayta kiring.', 'success');
            } catch (error) {
              onToast(error instanceof Error ? error.message : 'Parol yangilanmadi', 'error');
            }
          }}
        >
          <div>
            <h4 className="font-bold text-navy-900">Admin parolini yangilash</h4>
            <p className="mt-1 text-xs text-slate-500">Kamida 12 belgi. O‘zgartirilgach, barcha faol admin sessiyalari tugatiladi.</p>
          </div>
          <input
            type="password"
            required
            autoComplete="current-password"
            minLength={1}
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            placeholder="Amaldagi parol"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <input
            type="password"
            required
            autoComplete="new-password"
            minLength={12}
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            placeholder="Yangi parol (kamida 12 belgi)"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
          />
          <button type="submit" className="rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-bold text-white">Parolni saqlash</button>
        </form>
      ) : activeTab === 'inquiries' ? (
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-slate-600">Maslahat so'rovlari va aloqa xabarlari</p>
            <button type="button" onClick={() => void loadInquiries()} className="text-xs font-bold text-navy-800 hover:underline">
              Yangilash
            </button>
          </div>
          {inquiriesLoading ? (
            <p className="py-8 text-center text-sm text-slate-500">Yuklanmoqda...</p>
          ) : inquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">Hozircha murojaatlar yo'q.</p>
          ) : inquiries.map((item) => (
            <article key={item.id} className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h4 className="font-bold text-navy-900">{item.name}</h4>
                  <a className="text-sm text-blue-700 hover:underline" href={`tel:${item.phone}`}>{item.phone}</a>
                </div>
                <div className="flex items-center gap-3">
                  <time className="text-xs text-slate-500" dateTime={item.createdAt}>
                    {new Date(item.createdAt).toLocaleString('uz-UZ')}
                  </time>
                  <button
                    type="button"
                    onClick={async () => {
                      const token = getAdminToken();
                      if (!token) return;
                      try {
                        const nextStatus = item.status === 'new' ? 'handled' : 'new';
                        await api.setAdminInquiryStatus(item.type, item.id, nextStatus, token);
                        await loadInquiries();
                      } catch (error) {
                        onToast(error instanceof Error ? error.message : 'Holat saqlanmadi', 'error');
                      }
                    }}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${item.status === 'new' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}
                  >
                    {item.status === 'new' ? 'Yangi · yopish' : 'Ko‘rib chiqildi · qaytarish'}
                  </button>
                </div>
              </div>
              <p className="mt-2 text-sm font-semibold text-slate-700">{item.subject}</p>
              {item.message && <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{item.message}</p>}
            </article>
          ))}
          {inquiryTotal > 20 && (
            <div className="flex items-center justify-between pt-2">
              <button type="button" disabled={inquiryPage <= 1 || inquiriesLoading} onClick={() => void loadInquiries(inquiryPage - 1)} className="rounded-lg border px-3 py-2 text-xs font-bold disabled:opacity-40">Oldingi</button>
              <span className="text-xs text-slate-500">Sahifa {inquiryPage} / {Math.ceil(inquiryTotal / 20)} · {inquiryTotal} ta</span>
              <button type="button" disabled={inquiryPage >= Math.ceil(inquiryTotal / 20) || inquiriesLoading} onClick={() => void loadInquiries(inquiryPage + 1)} className="rounded-lg border px-3 py-2 text-xs font-bold disabled:opacity-40">Keyingi</button>
            </div>
          )}
        </div>
      ) : activeTab === 'lessons' ? (
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Add / Edit Lesson Form */}
          <form
            onSubmit={handleLessonSubmit}
            className="lg:col-span-5 bg-surface rounded-2xl p-5 border border-slate-200 space-y-3.5 h-fit"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-navy-900 text-sm flex items-center gap-2">
                <PlusIcon className="w-4 h-4 text-navy-700" />
                {editingId ? 'Darslikni tahrirlash' : "Yangi YouTube darslik qo'shish"}
              </h4>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs text-slate-500 hover:text-navy-900 underline"
                >
                  Bekor qilish
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1">
                YouTube silka (URL) *
              </label>
              <input
                type="url"
                required
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-navy-700"
              />
              {youtubeUrl && (
                <div className="mt-2">
                  {previewVideoId ? (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-navy-950 relative h-28">
                      <img
                        src={getYouTubeThumbnail(youtubeUrl)}
                        alt="YouTube preview"
                        className="w-full h-full object-cover opacity-85"
                      />
                      <span className="absolute bottom-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        ✓ YouTube video aniqlandi ({previewVideoId})
                      </span>
                    </div>
                  ) : (
                    <span className="text-[11px] text-amber-700 font-medium">
                      YouTube havola formatini tekshiring (youtube.com/watch?v=... yoki youtu.be/...)
                    </span>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1">
                Darslik sarlavhasi *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: Quduqlarni sementlash texnologiyasi"
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-navy-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">Yo'nalish</label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as Exclude<CourseCategory, 'all'>)
                  }
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-navy-700"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-navy-900 mb-1">Davomiyligi</label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="25 daqiqa"
                  className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-navy-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1">O'qituvchi</label>
              <input
                type="text"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                placeholder="Prof. A. Karimov"
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-navy-700"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1">Qisqacha tavsif</label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Darslik mazmuni haqida qisqacha ma'lumot..."
                className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-navy-700"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold text-sm py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-sm"
            >
              <YoutubeIcon className="w-4 h-4" />
              <span>{editingId ? 'Saqlash' : "YouTube darslikni joylashtirish"}</span>
            </button>
          </form>

          {/* Existing Lessons List */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-navy-900 text-sm">
                Joylashtirilgan darsliklar ({lessons.length})
              </h4>
              <span className="text-xs text-slate-500">Barchasi YouTube'ga yo'naltiriladi</span>
            </div>

            <div className="space-y-3 max-h-[54vh] overflow-y-auto pr-1">
              {lessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-col sm:flex-row gap-3.5 items-start sm:items-center justify-between hover:border-navy-700 transition"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <img
                      src={getYouTubeThumbnail(lesson.youtubeUrl)}
                      alt={lesson.title}
                      className="w-24 h-16 rounded-xl object-cover bg-navy-900 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-bold bg-blue-50 text-navy-700 px-2 py-0.5 rounded-full">
                        {lesson.category}
                      </span>
                      <h5 className="font-bold text-navy-900 text-sm leading-snug mt-1 line-clamp-1">
                        {lesson.title}
                      </h5>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {lesson.instructor} • {lesson.duration}
                      </p>
                      <a
                        href={lesson.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:underline mt-1 max-w-full truncate"
                      >
                        <YoutubeIcon className="w-3 h-3 shrink-0" />
                        <span className="truncate">{lesson.youtubeUrl}</span>
                        <ExternalLinkIcon className="w-3 h-3 shrink-0" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => startEdit(lesson)}
                      className="p-2 rounded-lg bg-slate-100 hover:bg-navy-900 hover:text-white text-slate-700 transition"
                      title="Tahrirlash"
                    >
                      <PencilIcon className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteLesson(lesson.id);
                        if (editingId === lesson.id) resetForm();
                        onToast("Darslik ro'yxatdan o'chirildi", 'info');
                      }}
                      className="p-2 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-600 transition"
                      title="O'chirish"
                    >
                      <Trash2Icon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-surface p-4 rounded-2xl border border-slate-200">
            <div>
              <h4 className="font-bold text-navy-900 text-sm">
                Kurs modullariga YouTube silka biriktirish
              </h4>
              <p className="text-xs text-slate-500">
                Talaba kursni ochib modulni bosganda to'g'ridan-to'g'ri YouTube darslikka o'tadi.
              </p>
            </div>
            <select
              value={selectedCourseId}
              onChange={(e) => setSelectedCourseId(Number(e.target.value))}
              className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-semibold text-navy-900 focus:outline-none focus:border-navy-700"
            >
              {courses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title}
                </option>
              ))}
            </select>
          </div>

          {selectedCourse && (
            <div className="space-y-3">
              {selectedCourse.modules.map((mod, idx) => {
                const key = `${selectedCourse.id}-${idx}`;
                const inputVal =
                  moduleUrls[key] !== undefined ? moduleUrls[key] : mod.youtubeUrl || '';
                return (
                  <div
                    key={mod.title}
                    className="p-4 rounded-2xl border border-slate-200 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="text-sm font-bold text-navy-900">{mod.title}</div>
                      <div className="text-xs text-slate-500">
                        {mod.videoTopic} • {mod.duration}
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 lg:w-1/2">
                      <input
                        type="url"
                        value={inputVal}
                        onChange={(e) =>
                          setModuleUrls((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="flex-1 border border-slate-300 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:border-navy-700"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const trimmed = inputVal.trim();
                          if (trimmed && !isValidYouTubeUrl(trimmed)) {
                            onToast("To'g'ri YouTube silka kiriting!", 'error');
                            return;
                          }
                          onUpdateModuleYoutubeUrl(
                            selectedCourse.id,
                            idx,
                            trimmed ? normalizeYouTubeUrl(trimmed) : '',
                          );
                          onToast(
                            trimmed
                              ? 'Modulga YouTube silka biriktirildi!'
                              : 'Modul YouTube silkasi olib tashlandi',
                            'success',
                          );
                        }}
                        className="bg-navy-900 hover:bg-navy-700 text-white text-xs font-bold px-4 py-2 rounded-xl transition shrink-0"
                      >
                        Saqlash
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </ModalBackdrop>
  );
};
