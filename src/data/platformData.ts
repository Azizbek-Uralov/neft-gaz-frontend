import type {
  Course,
  Language,
  LessonVideo,
  LibraryBook,
  NewsItem,
  ScientificArticle,
  TechnicalStandard,
} from '../types';

export const COURSES_DATA: Course[] = [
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
    },
  },
];

export const INITIAL_LESSONS_DATA: LessonVideo[] = [];

export const NEWS_DATA: NewsItem[] = [];

export const LIBRARY_BOOKS: LibraryBook[] = [];

export const SCIENTIFIC_ARTICLES: ScientificArticle[] = [];

export const TECHNICAL_STANDARDS: TechnicalStandard[] = [
  {
    title: 'Neft konlarini ishlatish fanining o‘quv dasturi (NKI 4809)',
    code: '2026–2027 o‘quv yili',
  },
  {
    title: '60721800 – Neft va gaz ishi malaka talablari',
    code: '2023-yilgi hujjat',
  },
  {
    title: 'Neft va gaz ishi faoliyat turlari bo‘yicha hujjat',
    code: '60721800 ta’lim yo‘nalishi',
  },
];

export const TRANSLATIONS: Record<
  Language,
  {
    location: string;
    platform_sub: string;
    nav_home: string;
    nav_courses: string;
    nav_lessons: string;
    nav_resources: string;
    nav_news: string;
    nav_about: string;
    nav_contact: string;
    hero_title_1: string;
    hero_title_2: string;
    hero_subtitle: string;
    hero_cta: string;
    popular_courses: string;
    video_lessons: string;
    latest_news: string;
  }
> = {
  UZ: {
    location: "Qarshi, O'zbekiston",
    platform_sub: "Ta'lim Platformasi",
    nav_home: 'Bosh sahifa',
    nav_courses: 'Kurslar',
    nav_lessons: 'Darsliklar',
    nav_resources: 'Resurslar',
    nav_news: 'Yangiliklar',
    nav_about: 'Biz haqimizda',
    nav_contact: 'Aloqa',
    hero_title_1: 'Neft va Gaz sohasida',
    hero_title_2: 'bilim – muvaffaqiyat kaliti!',
    hero_subtitle:
      "Zamonaviy ta'lim, innovatsion texnologiyalar va amaliy ko'nikmalar bilan kelajak kasbiga tayyorlaning.",
    hero_cta: "Kurslarni ko'rish",
    popular_courses: 'Mashhur Kurslar',
    video_lessons: 'Video Darsliklar (YouTube)',
    latest_news: "So'nggi Yangiliklar",
  },
  RU: {
    location: 'Карши, Узбекистан',
    platform_sub: 'Образовательная платформа',
    nav_home: 'Главная',
    nav_courses: 'Курсы',
    nav_lessons: 'Уроки',
    nav_resources: 'Ресурсы',
    nav_news: 'Новости',
    nav_about: 'О нас',
    nav_contact: 'Контакты',
    hero_title_1: 'В нефтегазовой отрасли',
    hero_title_2: 'знания – ключ к успеху!',
    hero_subtitle:
      'Готовьтесь к профессии будущего с современным образованием, инновационными технологиями и практическими навыками.',
    hero_cta: 'Смотреть курсы',
    popular_courses: 'Популярные курсы',
    video_lessons: 'Видеоуроки (YouTube)',
    latest_news: 'Последние новости',
  },
  EN: {
    location: 'Karshi, Uzbekistan',
    platform_sub: 'Education Platform',
    nav_home: 'Home',
    nav_courses: 'Courses',
    nav_lessons: 'Lessons',
    nav_resources: 'Resources',
    nav_news: 'News',
    nav_about: 'About Us',
    nav_contact: 'Contact',
    hero_title_1: 'In Oil and Gas industry',
    hero_title_2: 'knowledge is the key to success!',
    hero_subtitle:
      'Prepare for the profession of the future with modern education, innovative technologies, and practical skills.',
    hero_cta: 'Explore Courses',
    popular_courses: 'Popular Courses',
    video_lessons: 'Video Lessons (YouTube)',
    latest_news: 'Latest News',
  },
};
