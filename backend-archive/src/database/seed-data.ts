export interface SeedCourseModule {
  title: string;
  duration: string;
  videoTopic: string;
  youtubeUrl?: string;
}

export interface SeedCourse {
  id: number;
  title: string;
  category: string;
  duration: string;
  level: string;
  instructor: string;
  rating: string;
  students: number;
  image: string;
  description: string;
  modules: SeedCourseModule[];
  quiz: {
    question: string;
    options: string[];
    correct: number;
  };
  additionalQuizQuestions?: Array<{
    question: string;
    options: string[];
    correct: number;
  }>;
}

export interface SeedLesson {
  id: string;
  title: string;
  category: string;
  instructor: string;
  duration: string;
  youtubeUrl: string;
  description: string;
  createdAt: string;
}

export const SEED_COURSES: SeedCourse[] = [
  {
    id: 9,
    title: 'Neft konlarini ishlatish',
    category: 'Qazib olish',
    duration: '150/120 soat',
    level: '4-kurs • 7-semestr',
    instructor: 'Oripova Shahlo Karimovna',
    rating: '—',
    students: 0,
    image: '/materials/neft-konlarini-ishlatish-cover.svg',
    description:
      'Neft konlarini ishlatish texnologiyalari va rejimlari, ishlatish tizimlari, quduqlarni joylashtirish, quduq tubiga ta’sir etish hamda neft beraoluvchanlikni oshirish usullari.',
    modules: [
      {
        title: '1-bo‘lim: Neft konlarini ishlatish texnologiyalari va rejimlari',
        duration: 'O‘quv dasturi bo‘yicha',
        videoTopic: 'Konni ishlashga tayyorlash, ishlatish rejimlari va qatlam jarayonlari',
        youtubeUrl: 'https://www.youtube.com/watch?v=znBKNcW3gZo',
      },
      {
        title: '2-bo‘lim: Ishlash tizimlari va quduqlarni joylashtirish',
        duration: 'O‘quv dasturi bo‘yicha',
        videoTopic: 'Ishlash obyekti, tizimlari va quduqlar to‘rini tanlash',
      },
      {
        title: '3-bo‘lim: Quduqlarni ishlatish usullari',
        duration: 'O‘quv dasturi bo‘yicha',
        videoTopic: 'Favvora, gazlift va chuqurlik nasoslari yordamida ishlatish',
        youtubeUrl: 'https://www.youtube.com/watch?v=0tO1aGYv12Q',
      },
      {
        title: '4-bo‘lim: Qatlamga ta’sir va neft beraoluvchanlik',
        duration: 'O‘quv dasturi bo‘yicha',
        videoTopic: 'Quduq tubiga ta’sir etish va neft beraoluvchanlikni oshirish',
        youtubeUrl: 'https://www.youtube.com/watch?v=gnz6HCcd2ts',
      },
      {
        title: '5-bo‘lim: Chuqurlik nasoslari bilan ishlatish',
        duration: 'O‘quv dasturi bo‘yicha',
        videoTopic: 'Shtangali chuqurlik nasoslari ish jarayoni',
        youtubeUrl: 'https://www.youtube.com/watch?v=SIBPo-Bl54E',
      },
    ],
    quiz: {
      question: 'Fan o‘quv dasturida konni ishlatishning qaysi usullari keltirilgan?',
      options: [
        'Favvora, gazlift va chuqurlik nasoslari',
        'Faqat ochiq usulda qazib olish',
        'Faqat magistral quvur orqali tashish',
      ],
      correct: 0,
    },
    additionalQuizQuestions: [
      {
        question: 'O‘quv dasturida fan/modul kodi qaysi?',
        options: ['NKI 4809', 'NGIA 2306', 'KNGSY 4810'],
        correct: 0,
      },
      {
        question: 'Fan dasturida neft beraoluvchanlikni oshirish mavzusi bormi?',
        options: ['Ha, fan mazmuniga kiritilgan', 'Yo‘q, faqat gaz transporti o‘tiladi', 'Faqat neftni qayta ishlash o‘tiladi'],
        correct: 0,
      },
      {
        question: 'Dasturdagi mustaqil ta’lim yuklamasi qanday ko‘rsatilgan?',
        options: ['90/60 soat', '30/30 soat', '150/120 soat'],
        correct: 0,
      },
    ],
  },
];

export const SEED_LESSONS: SeedLesson[] = [];
