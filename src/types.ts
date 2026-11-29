export type Language = 'UZ' | 'RU' | 'EN';

export type CourseCategory = 'all' | 'Qazib olish' | 'Qayta ishlash' | 'Transport va saqlash';

export type ResourceTab = 'library' | 'articles' | 'standards';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

export interface CourseModule {
  title: string;
  duration: string;
  videoTopic: string;
  youtubeUrl?: string;
}

export interface CourseQuiz {
  questions?: Array<{
    id: number;
    question: string;
    options: string[];
  }>;
  question?: string;
  options?: string[];
}

export interface Course {
  id: number;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  duration: string;
  level: string;
  instructor: string;
  rating: string;
  students: number;
  image: string;
  description: string;
  modules: CourseModule[];
  quiz: CourseQuiz;
}

export interface LessonVideo {
  id: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  instructor: string;
  duration: string;
  youtubeUrl: string;
  description: string;
  createdAt: string;
}

export interface NewsItem {
  id: number;
  date: string;
  tag: string;
  title: string;
  summary: string;
  image: string;
  fullText: string;
}

export interface LibraryBook {
  title: string;
  author: string;
  pages: string;
  size: string;
  type: string;
}

export interface ScientificArticle {
  title: string;
  journal: string;
  author: string;
}

export interface TechnicalStandard {
  title: string;
  code: string;
}

export interface UserProfile {
  id: number;
  fullName: string;
  contact: string;
  specialty: string;
  role: 'student' | 'admin';
  createdAt?: string;
}

export interface CertificateRecord {
  id: number;
  certificateCode: string;
  holderName: string;
  courseId: number;
  courseTitle: string;
  issuedAt: string;
}

export interface VerifiedCertificateResponse {
  verified: boolean;
  certificateCode: string;
  holderName: string;
  specialty: string;
  courseTitle: string;
  issuedAt: string;
}
