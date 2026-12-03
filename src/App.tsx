import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AuthModal, CertificateModal, CourseModal } from './components/Modals';
import { SubjectWorkspace } from './components/SubjectWorkspace';
import { ToastContainer } from './components/ToastContainer';
import { TopBar } from './components/TopBar';
import { COURSES_DATA } from './data/platformData';
import type { CertificateRecord, Course, CourseCategory, Language, ToastItem, ToastType, UserProfile } from './types';

type ActiveModal =
  | { type: 'course'; courseId: number }
  | { type: 'certificate'; courseTitle: string; certificate?: CertificateRecord }
  | { type: 'auth' }
  | { type: 'subject' }
  | null;

export function App() {
  const [lang, setLang] = useState<Language>('UZ');
  const [activeNav, setActiveNav] = useState('home');
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [courses] = useState<Course[]>(COURSES_DATA);
  // Deliberately memory-only: refresh/closing this page clears all session data.
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [completedCourses, setCompletedCourses] = useState<number[]>([]);
  const [enrolledCourses, setEnrolledCourses] = useState<number[]>([]);
  const [userCertificates, setUserCertificates] = useState<CertificateRecord[]>([]);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((items) => [...items, { id, message, type }]);
    window.setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 3400);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToCourses = () => document.getElementById('kurslar-bolimi')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const handleResetFilters = () => { setActiveCategory('all'); setShowAllCourses(false); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const handleFilterCategory = (category: CourseCategory) => { setActiveCategory(category); setShowAllCourses(false); scrollToCourses(); };

  const handleOpenCourse = async (courseId: number) => {
    setEnrolledCourses((items) => items.includes(courseId) ? items : [...items, courseId]);
    setActiveModal({ type: 'course', courseId });
  };

  const handleCompleteCourse = async (courseId: number, answers: Array<{ questionId: number; selectedIndex: number }>) => {
    if (!currentUser) {
      showToast('Test topshirish va sertifikat olish uchun avval ro‘yxatdan o‘ting.', 'info');
      setActiveModal({ type: 'auth' });
      return;
    }
    const course = courses.find((item) => item.id === courseId);
    if (!course) return;
    const questions = course.quiz.questions?.length ? course.quiz.questions : [{ id: 0, question: course.quiz.question || '', options: course.quiz.options || [] }];
    const passed = answers.length === questions.length && answers.every((answer) => answer.selectedIndex === 0);
    if (!passed) {
      showToast('Javob noto‘g‘ri. Qayta urinib ko‘ring.', 'error');
      return;
    }
    const certificate: CertificateRecord = {
      id: Date.now(),
      certificateCode: `NG-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      holderName: currentUser.fullName,
      courseId,
      courseTitle: course.title,
      issuedAt: new Date().toISOString(),
    };
    setCompletedCourses((items) => items.includes(courseId) ? items : [...items, courseId]);
    setUserCertificates((items) => [...items, certificate]);
    showToast('Tabriklaymiz! Sertifikatingiz shu sessiya uchun tayyor.', 'success');
    setActiveModal({ type: 'certificate', courseTitle: course.title, certificate });
  };

  const handleRegisterUser = async (payload: { fullName: string; contact: string; specialty?: string }) => {
    const user: UserProfile = {
      id: Date.now(), fullName: payload.fullName, contact: payload.contact,
      specialty: payload.specialty || 'Neft-gaz mutaxassisi', role: 'student', createdAt: new Date().toISOString(),
    };
    setCurrentUser(user);
    setEnrolledCourses([]);
    setCompletedCourses([]);
    setUserCertificates([]);
    showToast(`Xush kelibsiz, ${user.fullName}! Hisob faqat shu sahifa sessiyasida faol.`, 'success');
    setActiveModal(null);
  };

  const handleLogoutUser = () => {
    setCurrentUser(null); setEnrolledCourses([]); setCompletedCourses([]); setUserCertificates([]);
    setActiveModal(null); showToast('Sessiya yakunlandi', 'info');
  };

  const handleVerifyCertificate = async (code: string) => {
    const certificate = userCertificates.find((item) => item.certificateCode.toLowerCase() === code.trim().toLowerCase());
    if (!certificate) throw new Error('Sertifikat bu sessiyada topilmadi.');
    return { verified: true, certificateCode: certificate.certificateCode, holderName: certificate.holderName, specialty: currentUser?.specialty || '', courseTitle: certificate.courseTitle, issuedAt: certificate.issuedAt };
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar lang={lang} onChangeLang={setLang} currentUser={currentUser} onOpenAuth={() => setActiveModal({ type: 'auth' })} onToast={showToast} />
      <Header lang={lang} courses={courses} activeNav={activeNav} onSelectNav={setActiveNav} onResetFilters={handleResetFilters} onOpenSubject={() => setActiveModal({ type: 'subject' })} onOpenCourse={handleOpenCourse} />
      <HeroSection onScrollToCourses={scrollToCourses} onOpenSubject={() => setActiveModal({ type: 'subject' })} onOpenCertificate={() => setActiveModal({ type: 'certificate', courseTitle: 'Neft konlarini ishlatish' })} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-11 w-full">
        <div className="grid grid-cols-1 gap-7 items-start"><div className="space-y-12">
          <CoursesSection lang={lang} courses={courses} activeCategory={activeCategory} showAllCourses={showAllCourses} completedCourses={completedCourses} onFilterCategory={handleFilterCategory} onToggleShowAll={() => setShowAllCourses((show) => !show)} onOpenCourse={handleOpenCourse} onOpenSubject={() => setActiveModal({ type: 'subject' })} />
        </div></div>
      </main>
      <AboutSection />
      <Footer onScrollToCourses={scrollToCourses} onOpenSubject={() => setActiveModal({ type: 'subject' })} />

      {activeModal?.type === 'course' && <CourseModal course={courses.find((item) => item.id === activeModal.courseId) || courses[0]} completedCourses={completedCourses} currentUser={currentUser} onClose={() => setActiveModal(null)} onSubmitQuiz={handleCompleteCourse} onOpenCertificate={(courseTitle) => setActiveModal({ type: 'certificate', courseTitle })} onOpenAuth={() => setActiveModal({ type: 'auth' })} onToast={showToast} />}
      {activeModal?.type === 'certificate' && <CertificateModal courseTitle={activeModal.courseTitle} currentUser={currentUser} certificate={activeModal.certificate} onVerifyCertificate={handleVerifyCertificate} onClose={() => setActiveModal(null)} onToast={showToast} />}
      {activeModal?.type === 'auth' && <AuthModal currentUser={currentUser} courses={courses} enrolledCourses={enrolledCourses} completedCourses={completedCourses} certificates={userCertificates} onRegister={handleRegisterUser} onLogout={handleLogoutUser} onOpenCourse={handleOpenCourse} onOpenCertificate={(courseTitle, certificate) => setActiveModal({ type: 'certificate', courseTitle, certificate })} onClose={() => setActiveModal(null)} />}
      {activeModal?.type === 'subject' && <SubjectWorkspace onClose={() => setActiveModal(null)} onOpenOfficialTest={() => void handleOpenCourse(9)} />}
      <ToastContainer toasts={toasts} />
    </div>
  );
}

export default App;
