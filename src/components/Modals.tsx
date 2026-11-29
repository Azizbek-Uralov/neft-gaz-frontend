import React, { useEffect, useState } from 'react';
import {
  LIBRARY_BOOKS,
  NEWS_DATA,
  SCIENTIFIC_ARTICLES,
  TECHNICAL_STANDARDS,
} from '../data/platformData';
import { api } from '../services/api';
import type {
  CertificateRecord,
  Course,
  ResourceTab,
  ToastType,
  UserProfile,
  VerifiedCertificateResponse,
} from '../types';
import { getYouTubeThumbnail } from '../utils/youtube';
import {
  AwardIcon,
  CheckCircle2Icon,
  DownloadIcon,
  ExternalLinkIcon,
  FlameIcon,
  GraduationCapIcon,
  HardHatIcon,
  HeadphonesIcon,
  HelpCircleIcon,
  LibraryIcon,
  LockIcon,
  PlayCircleIcon,
  PlayIcon,
  SearchIcon,
  Share2Icon,
  ShieldCheckIcon,
  XIcon,
  YoutubeIcon,
} from './Icons';

interface ModalBackdropProps {
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const ModalBackdrop: React.FC<ModalBackdropProps> = ({
  onClose,
  maxWidthClass = 'max-w-4xl',
  children,
}) => (
  <div
    onClick={(e) => {
      if (e.target === e.currentTarget) onClose();
    }}
    className="fixed inset-0 bg-navy-950/75 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
  >
    <div
      className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto modal-animate relative`}
    >
      {children}
    </div>
  </div>
);

/* ==================== 1. COURSE MODAL ==================== */
interface CourseModalProps {
  course: Course;
  completedCourses: number[];
  currentUser: UserProfile | null;
  isAdmin: boolean;
  onClose: () => void;
  onSubmitQuiz: (courseId: number, answers: Array<{ questionId: number; selectedIndex: number }>) => Promise<void>;
  onOpenCertificate: (courseTitle: string) => void;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({
  course,
  completedCourses,
  currentUser,
  isAdmin,
  onClose,
  onSubmitQuiz,
  onOpenCertificate,
  onOpenAuth,
  onOpenAdmin,
  onToast,
}) => {
  const [activeModuleIdx, setActiveModuleIdx] = useState(0);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});

  const quizQuestions = course.quiz.questions?.length
    ? course.quiz.questions
    : [{ id: 0, question: course.quiz.question || '', options: course.quiz.options || [] }];

  useEffect(() => {
    setSelectedAnswers({});
    setActiveModuleIdx(0);
  }, [course.id]);

  const currentMod = course.modules[activeModuleIdx] || course.modules[0];
  const isCompleted = completedCourses.includes(course.id);

  const youtubeLink = currentMod?.youtubeUrl;
  const previewImage = youtubeLink
    ? getYouTubeThumbnail(youtubeLink, course.image)
    : course.image;

  const handleQuizSubmit = async () => {
    if (quizQuestions.some((question) => selectedAnswers[question.id] === undefined)) {
      onToast("Davom etishdan oldin barcha savollarga javob bering.", 'info');
      return;
    }
    setSubmittingQuiz(true);
    try {
      await onSubmitQuiz(
        course.id,
        quizQuestions.map((question) => ({
          questionId: question.id,
          selectedIndex: selectedAnswers[question.id],
        })),
      );
    } finally {
      setSubmittingQuiz(false);
    }
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="bg-gold-500 text-navy-950 text-xs font-extrabold px-2.5 py-1 rounded-full">
            {course.category}
          </span>
          <h3 className="font-bold text-base sm:text-lg">{course.title}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Video / YouTube Redirect Lesson Screen */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-navy-950 aspect-video flex flex-col items-center justify-center text-white p-6 text-center border border-slate-800 shadow-inner">
            <img
              src={previewImage}
              alt={currentMod?.videoTopic || course.title}
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <div className="relative z-10 max-w-md space-y-3">
              {youtubeLink ? (
                <a
                  href={youtubeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center mx-auto shadow-lg hover:scale-110 transition"
                  title="YouTube'da ochish"
                >
                  <PlayIcon className="w-7 h-7 ml-0.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    onToast(
                      "Ushbu modulga hali YouTube silka biriktirilmagan. Admin paneldan qo'shish mumkin.",
                      'info',
                    )
                  }
                  className="w-14 h-14 rounded-full bg-gold-500 text-navy-950 flex items-center justify-center mx-auto shadow-lg hover:scale-110 transition"
                >
                  <PlayIcon className="w-7 h-7 ml-0.5" />
                </button>
              )}

              <span className="inline-block text-xs uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full font-semibold">
                {currentMod?.title}
              </span>
              <h4 className="text-lg font-bold">{currentMod?.videoTopic}</h4>
              <p className="text-xs text-slate-300">
                O'qituvchi: {course.instructor} • Davomiyligi: {currentMod?.duration}
              </p>

              {youtubeLink ? (
                <div className="pt-1">
                  <a
                    href={youtubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md transition"
                  >
                    <YoutubeIcon className="w-4 h-4" />
                    <span>YouTube'da darslikni ochish</span>
                    <ExternalLinkIcon className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <div className="pt-1 flex flex-col items-center gap-2">
                  <span className="text-[11px] text-amber-300">
                    Ushbu modul uchun YouTube havola hali biriktirilmagan
                  </span>
                  <button
                    type="button"
                    onClick={onOpenAdmin}
                    className="text-[11px] bg-white/15 hover:bg-white/25 text-white font-semibold px-3 py-1.5 rounded-full transition"
                  >
                    {isAdmin ? "Admin: YouTube silka biriktirish" : "Admin orqali silka qo'shish"}
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80">
            <h5 className="font-bold text-navy-900 text-sm mb-1">Kurs haqida qisqacha</h5>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* Quick Knowledge Test */}
          <div className="bg-blue-50/80 border border-blue-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-navy-700 flex items-center gap-1.5">
                <HelpCircleIcon className="w-4 h-4" /> Yakuniy nazorat savoli
              </span>
              {isCompleted ? (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  ✓ Topshirilgan
                </span>
              ) : !currentUser ? (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="text-[11px] font-bold text-navy-700 underline"
                >
                  Sertifikatni saqlash uchun kabinetga kiring
                </button>
              ) : null}
            </div>
            <p className="text-[11px] text-slate-600">{quizQuestions.length} ta savol · sertifikat uchun barchasiga to‘g‘ri javob kerak · 24 soatda 3 urinish</p>
            {quizQuestions.map((question, questionIndex) => (
              <div key={question.id} className="space-y-2 rounded-xl border border-blue-100 bg-white/60 p-3">
                <p className="text-sm font-bold text-navy-900">{questionIndex + 1}. {question.question}</p>
                <div className="space-y-2">
                  {question.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={submittingQuiz || isCompleted}
                      aria-pressed={selectedAnswers[question.id] === idx}
                      onClick={() => setSelectedAnswers((prev) => ({ ...prev, [question.id]: idx }))}
                      className={`w-full text-left text-xs sm:text-sm disabled:opacity-60 border px-3.5 py-2.5 rounded-xl font-medium transition ${selectedAnswers[question.id] === idx ? 'bg-navy-900 text-white border-navy-900' : 'bg-white hover:bg-slate-100 border-slate-200'}`}
                    >
                      {String.fromCharCode(65 + idx)}) {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {!isCompleted && (
              <button
                type="button"
                disabled={submittingQuiz}
                onClick={() => void handleQuizSubmit()}
                className="w-full rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400 disabled:opacity-50"
              >
                {submittingQuiz ? 'Tekshirilmoqda...' : 'Test javoblarini yuborish'}
              </button>
            )}
          </div>
        </div>

        {/* Right Syllabus List */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-extrabold text-navy-900 text-sm">
                O'quv dasturi ({course.modules.length} modul)
              </h4>
              <span className="text-xs font-semibold text-slate-500">{course.duration}</span>
            </div>
            <div className="space-y-2">
              {course.modules.map((m, idx) => {
                const isActive = idx === activeModuleIdx;
                return (
                  <div
                    key={m.title}
                    className={`w-full text-left p-3 rounded-xl border transition ${
                      isActive
                        ? 'bg-navy-900 text-white border-navy-900 shadow-md'
                        : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveModuleIdx(idx)}
                      className="w-full text-left flex items-start justify-between gap-2"
                    >
                      <div className="flex items-start gap-2.5">
                        {isActive ? (
                          <PlayCircleIcon className="w-4 h-4 mt-0.5 shrink-0 text-gold-400" />
                        ) : (
                          <CheckCircle2Icon className="w-4 h-4 mt-0.5 shrink-0 text-navy-700" />
                        )}
                        <div>
                          <div className="text-xs font-bold leading-snug">{m.title}</div>
                          <div className="text-[11px] opacity-75 mt-0.5">{m.videoTopic}</div>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold shrink-0 opacity-80">
                        {m.duration}
                      </span>
                    </button>
                    {m.youtubeUrl && (
                      <div className="mt-2 pl-6">
                        <a
                          href={m.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full transition ${
                            isActive
                              ? 'bg-red-600 text-white hover:bg-red-500'
                              : 'bg-red-50 text-red-600 hover:bg-red-100'
                          }`}
                        >
                          <YoutubeIcon className="w-3 h-3" />
                          <span>YouTube'da ko'rish</span>
                          <ExternalLinkIcon className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenCertificate(course.title)}
              className="w-full bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs sm:text-sm py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition shadow-sm"
            >
              <AwardIcon className="w-4 h-4" />
              <span>Sertifikatni ko'rish</span>
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ==================== 2. CERTIFICATE MODAL ==================== */
interface CertificateModalProps {
  courseTitle: string;
  certificate?: CertificateRecord;
  currentUser: UserProfile | null;
  onUpdateHolderName?: (certificateId: number, holderName: string) => Promise<void>;
  onClose: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  courseTitle,
  certificate,
  currentUser,
  onUpdateHolderName,
  onClose,
  onToast,
}) => {
  const initialName = certificate?.holderName || currentUser?.fullName || 'Azizbek Rahmonov';
  const [holderName, setHolderName] = useState(initialName);
  const [savingName, setSavingName] = useState(false);

  const [verifyCode, setVerifyCode] = useState(certificate?.certificateCode || '');
  const [verifyResult, setVerifyResult] = useState<VerifiedCertificateResponse | null>(null);
  const [verifyError, setVerifyError] = useState('');
  const [verifying, setVerifying] = useState(false);

  const [fallbackCertId] = useState(
    () => `NG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
  );
  const displayedCode = certificate?.certificateCode || fallbackCertId;
  const displayedCourse = certificate?.courseTitle || courseTitle;
  const displayedDate = certificate?.issuedAt
    ? new Date(certificate.issuedAt).toLocaleDateString('uz-UZ')
    : '2026-yil';

  const handleSaveName = async () => {
    if (!certificate || !onUpdateHolderName) return;
    setSavingName(true);
    try {
      await onUpdateHolderName(certificate.id, holderName);
    } finally {
      setSavingName(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verifyCode.trim()) return;
    setVerifying(true);
    setVerifyError('');
    setVerifyResult(null);
    try {
      const res = await api.verifyCertificate(verifyCode);
      setVerifyResult(res);
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : 'Sertifikat topilmadi');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
          <AwardIcon className="w-5 h-5 text-gold-400" /> Elektron Sertifikat va Verifikatsiya
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 space-y-5">
        <div className="border-4 border-double border-navy-900 rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-white via-blue-50/40 to-amber-50/40 text-center relative overflow-hidden shadow-inner">
          <div className="inline-flex items-center gap-2 text-navy-700 font-extrabold text-sm tracking-widest uppercase mb-2">
            <FlameIcon className="w-5 h-5 text-gold-600" /> NEFT VA GAZ TA'LIM PLATFORMASI
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-900 tracking-tight">
            SERTIFIKAT
          </h2>
          <p className="text-xs text-slate-500 mt-1">Ushbu hujjat quyidagi tinglovchiga berildi:</p>

          <div className="my-4 text-xl sm:text-2xl font-extrabold text-navy-700 border-b-2 border-gold-500 inline-block px-8 pb-1">
            {holderName || 'Talaba F.I.SH.'}
          </div>

          <p className="text-xs sm:text-sm text-slate-700 max-w-lg mx-auto leading-relaxed">
            <strong>“{displayedCourse}”</strong> o'quv dasturini muvaffaqiyatli tamomlagani hamda
            yakuniy muhandislik testidan yuqori natija ko'rsatgani uchun taqdirlanadi.
          </p>

          <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
            <span>Qarshi shahri • {displayedDate}</span>
            <span className="font-mono font-bold text-navy-900">ID: {displayedCode}</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <ShieldCheckIcon className="w-4 h-4" />{' '}
              {certificate ? 'PostgreSQL bazasida tasdiqlangan' : 'Namuna'}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={holderName}
            onChange={(e) => setHolderName(e.target.value)}
            placeholder="Sertifikat egasining F.I.SH."
            className="w-full sm:flex-1 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-navy-700"
          />
          {certificate && onUpdateHolderName && (
            <button
              type="button"
              disabled={savingName}
              onClick={() => void handleSaveName()}
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm px-4 py-2.5 rounded-xl transition"
            >
              {savingName ? 'Saqlanmoqda...' : 'Ismni bazada saqlash'}
            </button>
          )}
          <button
            type="button"
            onClick={() =>
              onToast(`Sertifikat PDF formatida yuklab olindi (${displayedCode})`, 'success')
            }
            className="w-full sm:w-auto bg-navy-900 hover:bg-navy-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
          >
            <DownloadIcon className="w-4 h-4 text-gold-400" />
            <span>PDF Yuklab olish</span>
          </button>
        </div>

        {/* Certificate Verification Against DB */}
        <div className="bg-surface rounded-2xl p-4 border border-slate-200 space-y-3">
          <div className="text-xs font-extrabold text-navy-900 uppercase tracking-wider">
            Sertifikat haqiqiyligini bazadan tekshirish
          </div>
          <form onSubmit={(e) => void handleVerify(e)} className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              value={verifyCode}
              onChange={(e) => setVerifyCode(e.target.value)}
              placeholder="Masalan: NG-2026-11425"
              className="flex-1 bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm font-mono focus:outline-none focus:border-navy-700"
            />
            <button
              type="submit"
              disabled={verifying}
              className="bg-navy-700 hover:bg-navy-900 text-white font-bold text-xs sm:text-sm px-4 py-2 rounded-xl inline-flex items-center justify-center gap-1.5 transition"
            >
              <SearchIcon className="w-4 h-4" />
              <span>{verifying ? 'Tekshirilmoqda...' : 'Tekshirish'}</span>
            </button>
          </form>

          {verifyResult && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-3 text-xs space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldCheckIcon className="w-4 h-4 text-emerald-600" /> Haqiqiy sertifikat
                tasdiqlandi ({verifyResult.certificateCode})
              </div>
              <div>
                Egasi: <strong>{verifyResult.holderName}</strong> ({verifyResult.specialty})
              </div>
              <div>
                Kurs: <strong>{verifyResult.courseTitle}</strong> • Sana:{' '}
                {new Date(verifyResult.issuedAt).toLocaleDateString('uz-UZ')}
              </div>
            </div>
          )}

          {verifyError && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-xs font-medium">
              {verifyError}
            </div>
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ==================== 3. PRACTICE SIMULATOR MODAL ==================== */
interface PracticeModalProps {
  onClose: () => void;
}

export const PracticeModal: React.FC<PracticeModalProps> = ({ onClose }) => {
  const [depth, setDepth] = useState(2800);
  const [density, setDensity] = useState(1220);
  const pressureMPa = ((density * 9.81 * depth) / 1_000_000).toFixed(2);
  const isHighPressure = Number(pressureMPa) > 65;

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
          <HardHatIcon className="w-5 h-5 text-gold-400" /> Amaliy Mashg'ulot: Qatlam va Gidrostatik
          Bosim Simulyatori
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 space-y-5">
        <p className="text-sm text-slate-600">
          Burg'ilash muhandisi sifatida quduq chuqurligi (<strong>H</strong>) va burg'ilash
          eritmasi zichligi (<strong>ρ</strong>) asosida quduq tubidagi gidrostatik bosimni (
          <strong>P = ρ · g · H / 10⁶</strong>) hisoblang:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-surface p-4 rounded-2xl border border-slate-200">
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">
              Quduq chuqurligi H (metr): <span className="text-navy-700">{depth} m</span>
            </label>
            <input
              type="range"
              min={500}
              max={5500}
              step={100}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="w-full accent-navy-700"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">
              Eritma zichligi ρ (kg/m³): <span className="text-navy-700">{density} kg/m³</span>
            </label>
            <input
              type="range"
              min={1000}
              max={1800}
              step={20}
              value={density}
              onChange={(e) => setDensity(Number(e.target.value))}
              className="w-full accent-navy-700"
            />
          </div>
        </div>

        <div className="bg-navy-900 text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-300 uppercase tracking-wider">
              Hisoblangan gidrostatik bosim (P):
            </div>
            <div className="text-3xl font-extrabold text-gold-400 mt-1">{pressureMPa} MPa</div>
          </div>
          <div
            className={`text-xs px-3.5 py-2 rounded-xl font-semibold border ${
              isHighPressure
                ? 'bg-red-500/20 border-red-400/40 text-red-200'
                : 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
            }`}
          >
            {isHighPressure
              ? '⚠ Diqqat: Yuqori bosim! Qatlam yorilishi xavfi mavjud'
              : '✓ Normal rejim: Qatlam bosimi xavfsiz muvozanatda'}
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ==================== 4. RESOURCES MODAL ==================== */
interface ResourceModalProps {
  initialTab: ResourceTab;
  onClose: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const ResourceModal: React.FC<ResourceModalProps> = ({
  initialTab,
  onClose,
  onToast,
}) => {
  const [tab, setTab] = useState<ResourceTab>(initialTab);

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
          <LibraryIcon className="w-5 h-5 text-gold-400" /> Elektron Kutubxona va Ilmiy Resurslar
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
      <div className="p-6 space-y-5">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {(
            [
              { id: 'library', label: 'Elektron kutubxona' },
              { id: 'articles', label: 'Ilmiy maqolalar' },
              { id: 'standards', label: 'Foydali manbalar va GOST' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                tab === item.id
                  ? 'bg-navy-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {tab === 'library' &&
            LIBRARY_BOOKS.map((book) => (
              <div
                key={book.title}
                className="p-4 rounded-xl border border-slate-200 hover:border-navy-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 font-extrabold text-xs flex items-center justify-center shrink-0">
                    {book.type}
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-900 text-sm">{book.title}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {book.author} • {book.pages} • {book.size}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onToast(`Yuklanmoqda: ${book.title}`, 'success')}
                  className="bg-navy-900 hover:bg-navy-700 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center justify-center gap-1.5 shrink-0"
                >
                  <DownloadIcon className="w-3.5 h-3.5" /> Yuklab olish
                </button>
              </div>
            ))}

          {tab === 'articles' &&
            SCIENTIFIC_ARTICLES.map((art) => (
              <div
                key={art.title}
                className="p-4 rounded-xl border border-slate-200 hover:border-navy-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition"
              >
                <div>
                  <span className="text-[11px] font-bold text-navy-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                    {art.journal}
                  </span>
                  <h4 className="font-bold text-navy-900 text-sm mt-1.5">{art.title}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Mualliflar: {art.author}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToast('Ilmiy maqola matni ochildi', 'info')}
                  className="border border-navy-700 text-navy-700 hover:bg-navy-700 hover:text-white text-xs font-bold px-4 py-2 rounded-xl shrink-0 transition"
                >
                  O'qish
                </button>
              </div>
            ))}

          {tab === 'standards' &&
            TECHNICAL_STANDARDS.map((st) => (
              <div
                key={st.title}
                className="p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="font-bold text-navy-900 text-sm">{st.title}</h4>
                  <span className="text-xs text-slate-500">{st.code}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onToast('Standart hujjati yuklandi', 'success')}
                  className="bg-slate-100 hover:bg-navy-900 hover:text-white text-navy-900 text-xs font-bold px-3.5 py-2 rounded-xl transition"
                >
                  Ko'rish
                </button>
              </div>
            ))}
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ==================== 5. NEWS MODAL ==================== */
interface NewsModalProps {
  newsId: number;
  onClose: () => void;
  onToast: (message: string, type?: ToastType) => void;
}

export const NewsModal: React.FC<NewsModalProps> = ({ newsId, onClose, onToast }) => {
  const item = NEWS_DATA.find((n) => n.id === newsId) || NEWS_DATA[0];

  return (
    <ModalBackdrop onClose={onClose}>
      <div className="relative h-56 sm:h-64 bg-navy-900">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-75" />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-navy-950/70 hover:bg-navy-950 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
        <div className="absolute bottom-4 left-6 right-6 text-white">
          <span className="bg-gold-500 text-navy-950 text-xs font-extrabold px-3 py-1 rounded-full">
            {item.tag}
          </span>
          <span className="ml-2 text-xs font-medium text-slate-200">{item.date}</span>
        </div>
      </div>
      <div className="p-6 space-y-4">
        <h3 className="text-xl sm:text-2xl font-extrabold text-navy-900 leading-snug">
          {item.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{item.fullText}</p>
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onToast('Yangilik havolasi nusxalandi!', 'success')}
            className="text-xs font-bold text-navy-700 hover:underline flex items-center gap-1.5"
          >
            <Share2Icon className="w-4 h-4" /> Ulashish
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-navy-900 text-white text-xs font-bold px-5 py-2.5 rounded-xl"
          >
            Yopish
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

/* ==================== 6. CONSULTATION MODAL ==================== */
interface ConsultationModalProps {
  onSubmit: (payload: { fullName: string; phone: string; topic: string }) => Promise<void>;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  onSubmit,
  onClose,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState("Quduqlarni burg'ilash va qazib olish");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSubmit({ fullName, phone, topic });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-2xl">
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
          <HeadphonesIcon className="w-5 h-5 text-gold-400" /> Mutaxassislar Maslahatiga Yozilish
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>
      <form onSubmit={(e) => void handleSubmit(e)} className="p-6 space-y-4">
        <p className="text-sm text-slate-600">
          Qarshi muhandislik markazi professorlari va ishlab chiqarish ustozlaridan bepul onlayn
          maslahat oling.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">F.I.SH.</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ism familiyangiz"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">Telefon raqam</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 91 123 45 67"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-navy-900 mb-1">Yo'nalishni tanlang</label>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm bg-white"
          >
            <option>Quduqlarni burg'ilash va qazib olish</option>
            <option>Neft va gazni qayta ishlash texnologiyasi</option>
            <option>Magistral gaz quvurlari va SCADA</option>
            <option>Diplom ishi va ilmiy tadqiqot maslahati</option>
          </select>
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-navy-950 font-bold text-sm py-3 rounded-xl transition"
        >
          {submitting ? 'Yuborilmoqda...' : "So'rov yuborish"}
        </button>
      </form>
    </ModalBackdrop>
  );
};

/* ==================== 7. AUTH / STUDENT CABINET MODAL ==================== */
interface AuthModalProps {
  currentUser: UserProfile | null;
  courses: Course[];
  enrolledCourses: number[];
  completedCourses: number[];
  certificates: CertificateRecord[];
  onRegister: (payload: {
    fullName: string;
    contact: string;
    specialty: string;
    password: string;
  }) => Promise<void>;
  onLogin: (payload: { contact: string; password: string }) => Promise<void>;
  onLogout: () => void;
  onOpenCourse: (courseId: number) => void;
  onOpenCertificate: (courseTitle: string, cert?: CertificateRecord) => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  currentUser,
  courses,
  enrolledCourses,
  completedCourses,
  certificates,
  onRegister,
  onLogin,
  onLogout,
  onOpenCourse,
  onOpenCertificate,
  onClose,
}) => {
  const [mode, setMode] = useState<'register' | 'login'>('register');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (currentUser) {
    const enrolledList = courses.filter((c) => enrolledCourses.includes(c.id));
    const progressPercent =
      enrolledList.length > 0
        ? Math.round((completedCourses.length / enrolledList.length) * 100)
        : 0;

    return (
      <ModalBackdrop onClose={onClose} maxWidthClass="max-w-2xl">
        <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gold-500 text-navy-950 font-extrabold flex items-center justify-center">
              {currentUser.fullName.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-base">{currentUser.fullName}</h3>
              <p className="text-xs text-slate-300">
                {currentUser.specialty || 'Neft-gaz muhandisligi talabasi'} • {currentUser.contact}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-surface p-3 rounded-xl">
              <div className="text-xl font-extrabold text-navy-900">{enrolledList.length}</div>
              <div className="text-xs text-slate-500">Yozilgan kurslar</div>
            </div>
            <div className="bg-surface p-3 rounded-xl">
              <div className="text-xl font-extrabold text-emerald-600">{certificates.length}</div>
              <div className="text-xs text-slate-500">Sertifikatlar</div>
            </div>
            <div className="bg-surface p-3 rounded-xl">
              <div className="text-xl font-extrabold text-gold-600">{progressPercent}%</div>
              <div className="text-xs text-slate-500">Tugallangan</div>
            </div>
          </div>

          {/* Certificates List from PostgreSQL */}
          <div>
            <h4 className="font-bold text-navy-900 text-sm mb-2.5 flex items-center gap-1.5">
              <AwardIcon className="w-4 h-4 text-gold-600" /> Mening sertifikatlarim (
              {certificates.length})
            </h4>
            {certificates.length === 0 ? (
              <div className="p-3.5 rounded-xl bg-surface border border-slate-200 text-xs text-slate-600">
                Hali sertifikat olinmagan. Istalgan kursni ochib yakuniy nazorat savoliga to'g'ri
                javob bering — sertifikatingiz avtomatik yaratiladi va bazada saqlanadi!
              </div>
            ) : (
              <div className="space-y-2">
                {certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-bold text-navy-900">{cert.courseTitle}</div>
                      <div className="text-xs text-slate-600 font-mono">
                        ID: {cert.certificateCode} •{' '}
                        {new Date(cert.issuedAt).toLocaleDateString('uz-UZ')}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenCertificate(cert.courseTitle, cert)}
                      className="bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold px-3.5 py-2 rounded-lg shrink-0"
                    >
                      Ochish
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="font-bold text-navy-900 text-sm mb-2.5">Mening kurslarim</h4>
            {enrolledList.length === 0 ? (
              <div className="p-3.5 rounded-xl bg-surface border border-slate-200 text-xs text-slate-600">
                Siz hali birorta kursga yozilmagansiz. Bosh sahifadan kurs tanlab boshlashingiz
                mumkin.
              </div>
            ) : (
              <div className="space-y-2">
                {enrolledList.map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-xl border border-slate-200 flex items-center justify-between"
                  >
                    <div>
                      <div className="text-sm font-bold text-navy-900">{c.title}</div>
                      <div className="text-xs text-slate-500">
                        {c.duration} •{' '}
                        {completedCourses.includes(c.id) ? '✓ Tugatilgan' : 'Jarayonda'}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenCourse(c.id)}
                      className="bg-navy-900 text-white text-xs font-bold px-3.5 py-2 rounded-lg"
                    >
                      Davom etish
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between items-center pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onLogout}
              className="text-xs font-bold text-red-600 hover:underline"
            >
              Tizimdan chiqish
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenCertificate(
                  certificates[0]?.courseTitle || 'Neft va Gaz texnologiyalari',
                  certificates[0],
                )
              }
              className="bg-gold-500 text-navy-950 text-xs font-bold px-4 py-2 rounded-xl"
            >
              Sertifikat tekshirish
            </button>
          </div>
        </div>
      </ModalBackdrop>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (mode === 'register') {
        await onRegister({
          fullName: fullName.trim(),
          contact: contact.trim(),
          specialty: specialty.trim() || 'Neft-gaz mutaxassisi',
          password,
        });
      } else {
        await onLogin({
          contact: contact.trim(),
          password,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ModalBackdrop onClose={onClose} maxWidthClass="max-w-xl">
      <div className="bg-navy-900 text-white px-6 py-4 flex items-center justify-between">
        <h3 className="font-bold text-base sm:text-lg flex items-center gap-2">
          <GraduationCapIcon className="w-5 h-5 text-gold-400" /> Talaba Kabineti — Avtorizatsiya
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs: Register / Login */}
      <div className="px-6 pt-4 flex gap-2 border-b border-slate-200 bg-surface">
        <button
          type="button"
          onClick={() => setMode('register')}
          className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition ${
            mode === 'register'
              ? 'bg-white text-navy-900 border-navy-700'
              : 'text-slate-500 border-transparent hover:text-navy-900'
          }`}
        >
          Ro'yxatdan o'tish
        </button>
        <button
          type="button"
          onClick={() => setMode('login')}
          className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border-b-2 transition ${
            mode === 'login'
              ? 'bg-white text-navy-900 border-navy-700'
              : 'text-slate-500 border-transparent hover:text-navy-900'
          }`}
        >
          Kirish (Akkountim bor)
        </button>
      </div>

      <form onSubmit={(e) => void handleSubmit(e)} className="p-6 space-y-4">
        {mode === 'register' && (
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">
              To'liq ism-familiyangiz (Sertifikat uchun) *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Masalan: Sardorbek Karimov"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
        )}

        <div className={mode === 'register' ? 'grid grid-cols-1 sm:grid-cols-2 gap-4' : ''}>
          <div>
            <label className="block text-xs font-bold text-navy-900 mb-1">
              Telefon yoki Email *
            </label>
            <input
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-navy-900 mb-1">
                O'quv muassasasi / Korxona
              </label>
              <input
                type="text"
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="Qarshi MII / O'zbekneftgaz"
                className="w-full border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-bold text-navy-900 mb-1">
            Parol * {mode === 'register' ? '(kamida 12 ta belgi)' : ''}
          </label>
          <div className="relative">
            <input
              type="password"
              required
              minLength={mode === 'register' ? 12 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Parolingizni kiriting"
              className="w-full border border-slate-300 rounded-xl pl-3.5 pr-10 py-2.5 text-sm"
            />
            <LockIcon className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-60 text-navy-950 font-bold text-sm py-3 rounded-full shadow-md transition"
        >
          {submitting
            ? 'Bajarilmoqda...'
            : mode === 'register'
              ? "Ro'yxatdan o'tish va kabinetga kirish →"
              : 'Kabinetga kirish →'}
        </button>
      </form>
    </ModalBackdrop>
  );
};
