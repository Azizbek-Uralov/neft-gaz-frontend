import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdminPanelModal } from './components/AdminPanelModal';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LessonsSection } from './components/LessonsSection';
import {
  AuthModal,
  CertificateModal,
  ConsultationModal,
  CourseModal,
  NewsModal,
  PracticeModal,
  ResourceModal,
} from './components/Modals';
import { NewsSection } from './components/NewsSection';
import { Sidebar } from './components/Sidebar';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { COURSES_DATA, INITIAL_LESSONS_DATA } from './data/platformData';
import {
  api,
  getAdminToken,
  getUserToken,
  setAdminToken,
  setUserToken,
} from './services/api';
import type {
  CertificateRecord,
  Course,
  CourseCategory,
  Language,
  LessonVideo,
  ResourceTab,
  ToastItem,
  ToastType,
  UserProfile,
} from './types';

type ActiveModal =
  | { type: 'course'; courseId: number }
  | { type: 'certificate'; courseTitle: string; certificate?: CertificateRecord }
  | { type: 'practice' }
  | { type: 'resource'; tab: ResourceTab }
  | { type: 'news'; newsId: number }
  | { type: 'consultation' }
  | { type: 'auth' }
  | { type: 'admin' }
  | null;

export function App() {
  const [lang, setLang] = useState<Language>('UZ');
  const [activeNav, setActiveNav] = useState<string>('home');
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [showAllCourses, setShowAllCourses] = useState(false);

  // Data state — loaded from API first, falls back to static data
  const [courses, setCourses] = useState<Course[]>(COURSES_DATA);
  const [lessons, setLessons] = useState<LessonVideo[]>(INITIAL_LESSONS_DATA);

  // Auth state
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [completedCourses, setCompletedCourses] = useState<number[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);
  const [userCertificates, setUserCertificates] = useState<CertificateRecord[]>([]);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Track if profile is currently being loaded to avoid double calls
  const profileLoadingRef = useRef(false);

  // ─── Toast helper ────────────────────────────────────────────────────────────
  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  // ─── Load profile from API ───────────────────────────────────────────────────
  const loadProfile = useCallback(
    async (token: string) => {
      if (profileLoadingRef.current) return;
      profileLoadingRef.current = true;
      try {
        const profile = await api.getProfile(token);
        setCurrentUser(profile.user);
        setEnrolledCourses(profile.enrolledCourseIds);
        setCompletedCourses(profile.completedCourseIds);
        setUserCertificates(profile.certificates);
        setIsAdmin(profile.user.role === 'admin');
      } catch {
        // Token invalid — clear it
        setUserToken(null);
      } finally {
        profileLoadingRef.current = false;
      }
    },
    [],
  );

  // ─── Load admin profile ───────────────────────────────────────────────────────
  const loadAdminProfile = useCallback(async (token: string) => {
    try {
      const profile = await api.getProfile(token);
      if (profile.user.role === 'admin') {
        setCurrentUser(profile.user);
        setIsAdmin(true);
      } else {
        setAdminToken(null);
        setIsAdmin(false);
      }
    } catch {
      setAdminToken(null);
      setIsAdmin(false);
    }
  }, []);

  // ─── Bootstrap: load catalog + restore session ───────────────────────────────
  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      setIsLoadingData(true);
      try {
        // Load courses & lessons in parallel
        const [fetchedCourses, fetchedLessons] = await Promise.all([
          api.getCourses().catch(() => null),
          api.getLessons().catch(() => null),
        ]);
        if (!cancelled) {
          if (fetchedCourses && fetchedCourses.length > 0) setCourses(fetchedCourses);
          if (fetchedLessons) setLessons(fetchedLessons);
        }
      } catch {
        // Keep static data as fallback
      } finally {
        if (!cancelled) setIsLoadingData(false);
      }

      // Restore the HttpOnly cookie session even when the tab role marker is absent.
      if (!cancelled) {
        try {
          const profile = await api.getProfile();
          if (cancelled) return;
          setCurrentUser(profile.user);
          setEnrolledCourses(profile.enrolledCourseIds);
          setCompletedCourses(profile.completedCourseIds);
          setUserCertificates(profile.certificates);
          if (profile.user.role === 'admin') {
            setAdminToken('cookie');
            setUserToken(null);
            setIsAdmin(true);
          } else {
            setUserToken('cookie');
            setAdminToken(null);
            setIsAdmin(false);
          }
        } catch {
          setUserToken(null);
          setAdminToken(null);
        }
      }
    }

    void bootstrap();
    return () => {
      cancelled = true;
    };
  }, [loadProfile, loadAdminProfile]);

  // ─── Keyboard handler ─────────────────────────────────────────────────────────
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // ─── Scroll helpers ───────────────────────────────────────────────────────────
  const scrollToCourses = () => {
    document
      .getElementById('kurslar-bolimi')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToLessons = () => {
    document
      .getElementById('darsliklar-bolimi')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFilterCategory = (category: CourseCategory) => {
    setActiveCategory(category);
    scrollToCourses();
  };

  const handleResetFilters = () => {
    setActiveCategory('all');
    setShowAllCourses(false);
  };

  // ─── Course actions ───────────────────────────────────────────────────────────
  const handleOpenCourse = async (courseId: number) => {
    // Enroll via API if logged in and not yet enrolled
    const token = getUserToken();
    if (token && !enrolledCourses.includes(courseId)) {
      try {
        await api.enrollCourse(courseId, token);
        setEnrolledCourses((prev) => [...prev, courseId]);
      } catch {
        // Silently ignore enroll error — still open the modal
      }
    } else if (!token) {
      setEnrolledCourses((prev) =>
        prev.includes(courseId) ? prev : [...prev, courseId],
      );
    }
    setActiveModal({ type: 'course', courseId });
  };

  const handleCompleteCourse = async (
    courseId: number,
    answers: Array<{ questionId: number; selectedIndex: number }>,
  ) => {
    const token = getUserToken();
    if (!token) {
      showToast('Test topshirish va sertifikat olish uchun tizimga kiring.', 'info');
      setActiveModal({ type: 'auth' });
      return;
    }

    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    try {
      const result = await api.submitQuiz(courseId, answers, token);
      if (result.passed) {
        if (!completedCourses.includes(courseId)) {
          setCompletedCourses((prev) => [...prev, courseId]);
        }
        if (result.certificate) {
          setUserCertificates((prev) => [...prev, result.certificate!]);
        }
        showToast("Tabriklaymiz! Sertifikatingiz tayyor!", 'success');
        setActiveModal({
          type: 'certificate',
          courseTitle: course.title,
          certificate: result.certificate,
        });
      } else {
        showToast(result.message || "Javob noto'g'ri. Qayta urinib ko'ring.", 'error');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Xatolik yuz berdi";
      showToast(msg, 'error');
    }
  };

  // ─── Auth handlers ────────────────────────────────────────────────────────────
  const handleRegisterUser = async (payload: {
    fullName: string;
    contact: string;
    specialty?: string;
    password: string;
  }) => {
    try {
      const response = await api.register(payload);
      setUserToken('cookie');
      setAdminToken(null);
      setCurrentUser(response.user);
      setIsAdmin(false);
      setEnrolledCourses([]);
      setCompletedCourses([]);
      setUserCertificates([]);
      showToast(`Xush kelibsiz, ${response.user.fullName}! Kabinetingiz faollashtirildi.`, 'success');
      setActiveModal(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Ro'yxatdan o'tishda xatolik";
      showToast(msg, 'error');
      throw err; // rethrow so modal can show error
    }
  };

  const handleLoginUser = async (payload: { contact: string; password: string }) => {
    try {
      const response = await api.login(payload);
      if (response.user.role === 'admin') {
        setAdminToken('cookie');
        setUserToken(null);
      } else {
        setUserToken('cookie');
        setAdminToken(null);
      }
      setCurrentUser(response.user);
      setIsAdmin(response.user.role === 'admin');
      // Load full profile
      await loadProfile('cookie');
      showToast(`Xush kelibsiz, ${response.user.fullName}!`, 'success');
      setActiveModal(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Kirishda xatolik";
      showToast(msg, 'error');
      throw err;
    }
  };

  const handleLogoutUser = () => {
    void api.logout().catch(() => undefined);
    setUserToken(null);
    setCurrentUser(null);
    setEnrolledCourses([]);
    setCompletedCourses([]);
    setUserCertificates([]);
    if (!getAdminToken()) setIsAdmin(false);
    setActiveModal(null);
    showToast('Tizimdan chiqildi', 'info');
  };

  const handleAdminLogin = async (password: string): Promise<boolean> => {
    try {
      const response = await api.adminLogin(password);
      setAdminToken('cookie');
      setUserToken(null);
      setCurrentUser(response.user);
      setIsAdmin(true);
      showToast('Admin panel muvaffaqiyatli faollashtirildi!', 'success');
      return true;
    } catch {
      return false;
    }
  };

  const handleAdminLogout = () => {
    void api.logout().catch(() => undefined);
    setAdminToken(null);
    // If not regular user, clear user too
    if (!getUserToken()) {
      setCurrentUser(null);
    }
    setIsAdmin(false);
    showToast('Admin rejimidan chiqildi', 'info');
  };

  // ─── Lesson CRUD (admin only) ─────────────────────────────────────────────────
  const handleAddLesson = async (lessonData: Omit<LessonVideo, 'id' | 'createdAt'>) => {
    const adminToken = getAdminToken();
    if (!adminToken) {
      showToast('Admin huquqi yo\'q', 'error');
      return;
    }
    try {
      const created = await api.createLesson(lessonData, adminToken);
      setLessons((prev) => [created, ...prev]);
      showToast('Darslik muvaffaqiyatli qo\'shildi', 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Darslik qo'shishda xatolik";
      showToast(msg, 'error');
      throw err;
    }
  };

  const handleUpdateLesson = async (
    id: string,
    lessonData: Omit<LessonVideo, 'id' | 'createdAt'>,
  ) => {
    const adminToken = getAdminToken();
    if (!adminToken) return;
    try {
      const updated = await api.updateLesson(id, lessonData, adminToken);
      setLessons((prev) =>
        prev.map((item) => (item.id === id ? updated : item)),
      );
      showToast("Darslik yangilandi", 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Yangilashda xatolik";
      showToast(msg, 'error');
      throw err;
    }
  };

  const handleDeleteLesson = async (id: string) => {
    const adminToken = getAdminToken();
    if (!adminToken) return;
    try {
      await api.deleteLesson(id, adminToken);
      setLessons((prev) => prev.filter((item) => item.id !== id));
      showToast("Darslik o'chirildi", 'info');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "O'chirishda xatolik";
      showToast(msg, 'error');
    }
  };

  const handleUpdateModuleYoutubeUrl = async (
    courseId: number,
    moduleIdx: number,
    youtubeUrl: string,
  ) => {
    const adminToken = getAdminToken();
    if (!adminToken) return;
    try {
      await api.updateModuleYoutubeUrl(courseId, moduleIdx, youtubeUrl, adminToken);
      // Update local state immediately for snappy UI
      setCourses((prev) =>
        prev.map((course) => {
          if (course.id !== courseId) return course;
          const updatedModules = course.modules.map((mod, idx) =>
            idx === moduleIdx ? { ...mod, youtubeUrl: youtubeUrl || undefined } : mod,
          );
          return { ...course, modules: updatedModules };
        }),
      );
      showToast("YouTube havolasi saqlandi", 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Saqlashda xatolik";
      showToast(msg, 'error');
    }
  };

  const handleResetDefaults = async () => {
    const adminToken = getAdminToken();
    if (!adminToken) {
      showToast('Admin huquqi talab qilinadi.', 'error');
      return;
    }
    try {
      await api.resetDefaults(adminToken);
      const [fetchedCourses, fetchedLessons] = await Promise.all([
        api.getCourses(),
        api.getLessons(),
      ]);
      setCourses(fetchedCourses);
      setLessons(fetchedLessons);
      showToast("Darsliklar va modullar asl holatiga qaytarildi", 'success');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Tiklashda xatolik yuz berdi.', 'error');
    }
  };

  // ─── Contact / Consultation ───────────────────────────────────────────────────
  const handleSubmitContact = async (payload: {
    name: string;
    phone: string;
    message: string;
  }) => {
    await api.submitContact(payload);
  };

  const handleSubmitConsultation = async (payload: {
    fullName: string;
    phone: string;
    topic: string;
  }) => {
    await api.submitConsultation(payload);
    showToast("Maslahat so'rovingiz yuborildi.", 'success');
  };

  // ─── Certificate holder name update ──────────────────────────────────────────
  const handleUpdateHolderName = async (certificateId: number, holderName: string) => {
    const token = getUserToken();
    if (!token) return;
    try {
      const updated = await api.updateCertificateHolderName(certificateId, holderName, token);
      setUserCertificates((prev) =>
        prev.map((cert) => (cert.id === certificateId ? updated : cert)),
      );
    } catch {
      // Silently ignore
    }
  };

  // ─── Render ───────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        lang={lang}
        onChangeLang={setLang}
        currentUser={currentUser}
        isAdmin={isAdmin}
        onOpenAuth={() => setActiveModal({ type: 'auth' })}
        onOpenAdmin={() => setActiveModal({ type: 'admin' })}
        onToast={showToast}
      />

      <Header
        lang={lang}
        courses={courses}
        lessons={lessons}
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        onFilterCategory={handleFilterCategory}
        onResetFilters={handleResetFilters}
        onOpenCourse={handleOpenCourse}
        onOpenResource={(tab) => setActiveModal({ type: 'resource', tab })}
        onOpenPractice={() => setActiveModal({ type: 'practice' })}
        onOpenNews={(newsId) => setActiveModal({ type: 'news', newsId })}
      />

      <HeroSection
        lang={lang}
        onScrollToCourses={scrollToCourses}
        onScrollToLessons={scrollToLessons}
        onOpenPractice={() => setActiveModal({ type: 'practice' })}
        onOpenCertificate={() =>
          setActiveModal({ type: 'certificate', courseTitle: 'Neft va Gaz texnologiyalari' })
        }
        onOpenConsultation={() => setActiveModal({ type: 'consultation' })}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 w-full">
        {isLoadingData && (
          <div className="text-center py-8 text-[var(--color-gold)] font-semibold animate-pulse">
            Ma'lumotlar yuklanmoqda...
          </div>
        )}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-9 space-y-12">
            <CoursesSection
              lang={lang}
              courses={courses}
              activeCategory={activeCategory}
              showAllCourses={showAllCourses}
              completedCourses={completedCourses}
              onFilterCategory={setActiveCategory}
              onToggleShowAll={() => setShowAllCourses((p) => !p)}
              onOpenCourse={handleOpenCourse}
            />

            <LessonsSection
              lang={lang}
              lessons={lessons}
              isAdmin={isAdmin}
              onOpenAdmin={() => setActiveModal({ type: 'admin' })}
            />

            <NewsSection
              lang={lang}
              onOpenNews={(newsId) => setActiveModal({ type: 'news', newsId })}
              onShowAllNews={() => {
                setActiveModal({ type: 'news', newsId: 1 });
                showToast('Barcha yangiliklar arxivi ochildi', 'info');
              }}
            />
          </div>

          <Sidebar
            onScrollToCourses={scrollToCourses}
            onScrollToLessons={scrollToLessons}
            onOpenResource={(tab) => setActiveModal({ type: 'resource', tab })}
            onOpenPractice={() => setActiveModal({ type: 'practice' })}
            onOpenAuth={() => setActiveModal({ type: 'auth' })}
          />
        </div>
      </main>

      <AboutSection
        onOpenCertificate={() =>
          setActiveModal({ type: 'certificate', courseTitle: 'Neft va Gaz texnologiyalari' })
        }
        onOpenConsultation={() => setActiveModal({ type: 'consultation' })}
      />

      <Footer
        onScrollToCourses={scrollToCourses}
        onScrollToLessons={scrollToLessons}
        onOpenResource={(tab) => setActiveModal({ type: 'resource', tab })}
        onOpenPractice={() => setActiveModal({ type: 'practice' })}
        onOpenCertificate={() =>
          setActiveModal({ type: 'certificate', courseTitle: 'Neft va Gaz texnologiyalari' })
        }
        onOpenAuth={() => setActiveModal({ type: 'auth' })}
        onOpenAdmin={() => setActiveModal({ type: 'admin' })}
        onSubmitContact={handleSubmitContact}
      />

      {/* ── Modals ── */}
      {activeModal?.type === 'course' && (
        <CourseModal
          course={courses.find((c) => c.id === activeModal.courseId) || courses[0]}
          completedCourses={completedCourses}
          currentUser={currentUser}
          isAdmin={isAdmin}
          onClose={() => setActiveModal(null)}
          onSubmitQuiz={handleCompleteCourse}
          onOpenCertificate={(courseTitle) =>
            setActiveModal({ type: 'certificate', courseTitle })
          }
          onOpenAuth={() => setActiveModal({ type: 'auth' })}
          onOpenAdmin={() => setActiveModal({ type: 'admin' })}
          onToast={showToast}
        />
      )}

      {activeModal?.type === 'certificate' && (
        <CertificateModal
          courseTitle={activeModal.courseTitle}
          currentUser={currentUser}
          certificate={activeModal.certificate}
          onUpdateHolderName={handleUpdateHolderName}
          onClose={() => setActiveModal(null)}
          onToast={showToast}
        />
      )}

      {activeModal?.type === 'practice' && (
        <PracticeModal onClose={() => setActiveModal(null)} />
      )}

      {activeModal?.type === 'resource' && (
        <ResourceModal
          initialTab={activeModal.tab}
          onClose={() => setActiveModal(null)}
          onToast={showToast}
        />
      )}

      {activeModal?.type === 'news' && (
        <NewsModal
          newsId={activeModal.newsId}
          onClose={() => setActiveModal(null)}
          onToast={showToast}
        />
      )}

      {activeModal?.type === 'consultation' && (
        <ConsultationModal
          onSubmit={handleSubmitConsultation}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal?.type === 'auth' && (
        <AuthModal
          currentUser={currentUser}
          courses={courses}
          enrolledCourses={enrolledCourses}
          completedCourses={completedCourses}
          certificates={userCertificates}
          onRegister={handleRegisterUser}
          onLogin={handleLoginUser}
          onLogout={handleLogoutUser}
          onOpenCourse={handleOpenCourse}
          onOpenCertificate={() =>
            setActiveModal({ type: 'certificate', courseTitle: 'Neft va Gaz texnologiyalari' })
          }
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal?.type === 'admin' && (
        <AdminPanelModal
          isAdmin={isAdmin}
          lessons={lessons}
          courses={courses}
          onLogin={handleAdminLogin}
          onLogout={handleAdminLogout}
          onAddLesson={handleAddLesson}
          onUpdateLesson={handleUpdateLesson}
          onDeleteLesson={handleDeleteLesson}
          onUpdateModuleYoutubeUrl={handleUpdateModuleYoutubeUrl}
          onResetDefaults={handleResetDefaults}
          onClose={() => setActiveModal(null)}
          onToast={showToast}
        />
      )}

      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
