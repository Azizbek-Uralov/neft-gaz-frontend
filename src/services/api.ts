import type {
  CertificateRecord,
  Course,
  LessonVideo,
  UserProfile,
  VerifiedCertificateResponse,
} from '../types';

const API_ORIGIN = ((import.meta.env.VITE_API_URL as string | undefined) || '').replace(/\/+$/, '');

const SESSION_ROLE_KEY = 'neftgaz_session_role';

export function getUserToken(): string | null {
  localStorage.removeItem('neftgaz_user_token');
  return sessionStorage.getItem(SESSION_ROLE_KEY) === 'student' ? 'cookie' : null;
}

export function setUserToken(token: string | null) {
  localStorage.removeItem('neftgaz_user_token');
  if (token) sessionStorage.setItem(SESSION_ROLE_KEY, 'student');
  else if (sessionStorage.getItem(SESSION_ROLE_KEY) === 'student') sessionStorage.removeItem(SESSION_ROLE_KEY);
}

export function getAdminToken(): string | null {
  localStorage.removeItem('neftgaz_admin_token');
  return sessionStorage.getItem(SESSION_ROLE_KEY) === 'admin' ? 'cookie' : null;
}

export function setAdminToken(token: string | null) {
  localStorage.removeItem('neftgaz_admin_token');
  if (token) sessionStorage.setItem(SESSION_ROLE_KEY, 'admin');
  else if (sessionStorage.getItem(SESSION_ROLE_KEY) === 'admin') sessionStorage.removeItem(SESSION_ROLE_KEY);
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  token?: string | null,
): Promise<T> {
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && token !== 'cookie') {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_ORIGIN}/api${path}`, {
    ...options,
    credentials: 'include',
    headers,
  });

  const text = await response.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = { message: text };
    }
  }

  if (!response.ok) {
    const errMessage =
      data &&
      typeof data === 'object' &&
      'message' in data &&
      typeof (data as { message: unknown }).message === 'string'
        ? (data as { message: string }).message
        : Array.isArray((data as { message?: unknown })?.message)
          ? String((data as { message: unknown[] }).message[0])
          : `Server xatoligi (${response.status})`;
    throw new Error(errMessage);
  }

  return data as T;
}

export interface AuthResponse {
  user: UserProfile;
}

export interface ProfileResponse {
  user: UserProfile;
  enrolledCourseIds: number[];
  completedCourseIds: number[];
  certificates: CertificateRecord[];
}

export interface QuizSubmitResponse {
  passed: boolean;
  message: string;
  attemptsRemaining?: number;
  score?: number;
  totalQuestions?: number;
  certificate?: CertificateRecord;
}

export interface AdminInquiry {
  id: string;
  type: 'consultation' | 'contact';
  name: string;
  phone: string;
  subject: string;
  message: string | null;
  status: 'new' | 'handled';
  createdAt: string;
}

export interface AdminInquiryPage {
  items: AdminInquiry[];
  page: number;
  pageSize: number;
  total: number;
}

export const api = {
  // Public catalog
  getCourses: () => request<Course[]>('/courses'),
  getLessons: () => request<LessonVideo[]>('/lessons'),

  // Auth
  register: (payload: {
    fullName: string;
    contact: string;
    specialty?: string;
    password: string;
  }) =>
    request<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  login: (payload: { contact: string; password: string }) =>
    request<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  adminLogin: (password: string) =>
    request<AuthResponse>('/auth/admin-login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  changeAdminPassword: (currentPassword: string, newPassword: string) =>
    request<{ changed: boolean; reauthenticationRequired: boolean }>(
      '/auth/admin-password',
      { method: 'PATCH', body: JSON.stringify({ currentPassword, newPassword }) },
    ),

  getProfile: (token?: string | null) => request<ProfileResponse>('/auth/me', {}, token),
  logout: () => request<{ loggedOut: boolean }>('/auth/logout', { method: 'POST' }),

  // Student course & certificate actions
  enrollCourse: (courseId: number, token: string) =>
    request<{ enrolled: boolean; courseId: number }>(
      `/courses/${courseId}/enroll`,
      { method: 'POST' },
      token,
    ),

  submitQuiz: (courseId: number, answers: Array<{ questionId: number; selectedIndex: number }>, token: string) =>
    request<QuizSubmitResponse>(
      `/courses/${courseId}/quiz`,
      {
        method: 'POST',
        body: JSON.stringify({ answers }),
      },
      token,
    ),

  updateCertificateHolderName: (
    certificateId: number,
    holderName: string,
    token: string,
  ) =>
    request<CertificateRecord>(
      `/certificates/${certificateId}`,
      {
        method: 'PATCH',
        body: JSON.stringify({ holderName }),
      },
      token,
    ),

  verifyCertificate: (code: string) =>
    request<VerifiedCertificateResponse>(
      `/certificates/verify/${encodeURIComponent(code.trim())}`,
    ),

  // Admin lessons & module links
  createLesson: (
    payload: Omit<LessonVideo, 'id' | 'createdAt'>,
    adminToken: string,
  ) =>
    request<LessonVideo>(
      '/lessons',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      },
      adminToken,
    ),

  updateLesson: (
    id: string,
    payload: Omit<LessonVideo, 'id' | 'createdAt'>,
    adminToken: string,
  ) =>
    request<LessonVideo>(
      `/lessons/${encodeURIComponent(id)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      },
      adminToken,
    ),

  deleteLesson: (id: string, adminToken: string) =>
    request<{ deleted: boolean; id: string }>(
      `/lessons/${encodeURIComponent(id)}`,
      { method: 'DELETE' },
      adminToken,
    ),

  resetDefaults: (adminToken: string) =>
    request<{ reset: boolean }>(
      '/lessons/reset',
      { method: 'POST' },
      adminToken,
    ),

  updateModuleYoutubeUrl: (
    courseId: number,
    moduleIndex: number,
    youtubeUrl: string,
    adminToken: string,
  ) =>
    request<{ courseId: number; moduleIndex: number; youtubeUrl?: string }>(
      `/courses/${courseId}/modules/${moduleIndex}`,
      {
        method: 'PUT',
        body: JSON.stringify({ youtubeUrl }),
      },
      adminToken,
    ),

  // Inquiries
  getAdminInquiries: (adminToken: string, page = 1) =>
    request<AdminInquiryPage>(`/admin/inquiries?page=${page}&pageSize=20`, {}, adminToken),
  setAdminInquiryStatus: (type: AdminInquiry['type'], id: string, status: AdminInquiry['status'], adminToken: string) => {
    const numericId = id.slice(id.indexOf('-') + 1);
    return request<{ updated: boolean; id: number; status: AdminInquiry['status'] }>(
      `/admin/inquiries/${type}/${numericId}`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      adminToken,
    );
  },

  submitConsultation: (payload: {
    fullName: string;
    phone: string;
    topic: string;
  }) =>
    request<{ saved: boolean; id: number }>('/consultations', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  submitContact: (payload: { name: string; phone: string; message: string }) =>
    request<{ saved: boolean; id: number }>('/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
