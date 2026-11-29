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
    id: 1,
    title: 'Neft va Gaz texnologiyalari',
    category: 'Qazib olish',
    duration: '40 soat',
    level: "Boshlang'ich",
    instructor: 'Prof. A. Karimov (Qarshi MII)',
    rating: '4.9',
    students: 412,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=700&q=80',
    description:
      "Uglevodorod konlarini qidirish, qatlam fizikasi, neft va gazni dastlabki tayyorlash hamda zamonaviy texnologik jarayonlar asoslari.",
    modules: [
      {
        title: '1-modul: Neft va gaz geologiyasi va qatlam xususiyatlari',
        duration: '8 soat',
        videoTopic: "Qatlam bosimi va g'ovaklik tahlili",
        youtubeUrl: 'https://www.youtube.com/watch?v=9xJ1e4yN_jE',
      },
      {
        title: '2-modul: Quduqlarni ishlatish usullari (Fontan va nasos)',
        duration: '12 soat',
        videoTopic: 'Shtangali chuqurlik nasoslari ishlash prinsipi',
        youtubeUrl: 'https://www.youtube.com/watch?v=f3f7d-5y4rQ',
      },
      {
        title: '3-modul: Neftni suv va tuzlardan tozalash (ELOU)',
        duration: '10 soat',
        videoTopic: 'Elektrodegidratorlar texnologiyasi',
        youtubeUrl: 'https://www.youtube.com/watch?v=o8m1s5S2y3A',
      },
      {
        title: '4-modul: Sanoat xavfsizligi va ekologiya',
        duration: '10 soat',
        videoTopic: 'Konlarda mehnat muhofazasi standartlari',
        youtubeUrl: 'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
      },
    ],
    quiz: {
      question:
        'Neft tarkibidagi suv va mineral tuzlarni ajratish qurilmasi qanday ataladi?',
      options: [
        'ELOU (Elektr tuzsizlantirish qurilmasi)',
        'Rektifikatsiya kolonnasi',
        'Kompressor stansiyasi',
      ],
    },
  },
  {
    id: 2,
    title: 'Gaz transporti va saqlash tizimi',
    category: 'Transport va saqlash',
    duration: '35 soat',
    level: "O'rta",
    instructor: 'Dots. B. Xolmatov',
    rating: '4.8',
    students: 328,
    image:
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80',
    description:
      "Magistral gaz quvurlari, kompressor stansiyalari, gazni yer osti omborlarida saqlash (Gazli, Xo'jaobod) va SCADA dispetcherlik nazorati.",
    modules: [
      {
        title: '1-modul: Magistral gaz quvurlari gidravlik hisobi',
        duration: '9 soat',
        videoTopic: "Quvurlarda bosim yo'qotilishini hisoblash",
        youtubeUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
      },
      {
        title: '2-modul: Gaz haydash agregatlari (GPA) va kompressorlar',
        duration: '10 soat',
        videoTopic: 'Markazdan qochma kompressorlar diagnostikasi',
        youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      },
      {
        title: '3-modul: Yer osti gaz omborlari (YOGO)',
        duration: '8 soat',
        videoTopic: 'Mavsumiy gaz zaxiralarini boshqarish',
      },
      {
        title: '4-modul: Quvurlarni korroziyadan katodli himoyalash',
        duration: '8 soat',
        videoTopic: 'Elektrokimyoviy himoya tizimlari',
      },
    ],
    quiz: {
      question:
        'Magistral gaz quvurlarida bosimni oshirish va gazni haydash uchun qaysi inshoot qoʻllaniladi?',
      options: ['Kompressor stansiyasi (KS)', 'Neft bazasi', "Burg'ilash minorasi"],
    },
  },
  {
    id: 3,
    title: "Quduqlarni burg'ilash texnologiyasi",
    category: 'Qazib olish',
    duration: '50 soat',
    level: "Ilg'or",
    instructor: "PhD S. Toshpo'latov",
    rating: '4.9',
    students: 289,
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=700&q=80',
    description:
      "Chuqur va gorizontal quduqlarni burg'ilash, burg'ilash eritmalari kimyosi, dolotolar tanlash hamda murakkabliklarni bartaraf etish.",
    modules: [
      {
        title: "1-modul: Burg'ilash qurilmalari va minora mexanizmlari",
        duration: '12 soat',
        videoTopic: 'Zamonaviy rotorli va yuqori yuritmali (Top Drive) tizimlar',
      },
      {
        title: "2-modul: Burg'ilash eritmalari va gidravlika",
        duration: '14 soat',
        videoTopic: 'Gilli va polimer eritmalar zichligini boshqarish',
      },
      {
        title: "3-modul: Qiyalatib va gorizontal burg'ilash (MWD/LWD)",
        duration: '14 soat',
        videoTopic: 'Telemetriya orqali quduq trayektoriyasini boshqarish',
      },
      {
        title: '4-modul: Quduqlarni mustahkamlash va sementlash',
        duration: '10 soat',
        videoTopic: 'Mustahkamlash quvurlari (obsadnaya kolonna) hisobi',
      },
    ],
    quiz: {
      question: "Burg'ilash eritmasining asosiy vazifalaridan biri nima?",
      options: [
        'Qatlam bosimini muvozanatlash va jinslarni yuqoriga olib chiqish',
        'Gazni suyultirish',
        'Benzin oktan sonini oshirish',
      ],
    },
  },
  {
    id: 4,
    title: 'Neftni qayta ishlash jarayoni',
    category: 'Qayta ishlash',
    duration: '45 soat',
    level: "O'rta",
    instructor: 'Prof. M. Raximov',
    rating: '4.9',
    students: 365,
    image:
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=700&q=80',
    description:
      "Neftni birlamchi haydash (AT/AVT), katalitik kreking, riforming, gidrotozalash va Euro-5 standartidagi motor yoqilg'ilarini ishlab chiqarish.",
    modules: [
      {
        title: '1-modul: Neftning fraksion tarkibi va laboratoriya tahlili',
        duration: '10 soat',
        videoTopic: 'Benzin, kerosin va dizel fraksiyalari qaynash harorati',
      },
      {
        title: '2-modul: Atmosfera-vakuum quvurli qurilmasi (AVT)',
        duration: '12 soat',
        videoTopic: 'Rektifikatsiya kolonnasida issiqlik almashinuvi',
      },
      {
        title: '3-modul: Katalitik riforming va izomerizatsiya',
        duration: '13 soat',
        videoTopic: 'Yuqori oktanli benzin komponentlarini olish',
      },
      {
        title: '4-modul: Gidrotozalash va oltingugurtdan xalos etish',
        duration: '10 soat',
        videoTopic: "Ekologik toza Euro-5 dizel yoqilg'isi",
      },
    ],
    quiz: {
      question:
        "Neftni qaynash harorati bo'yicha fraksiyalarga ajratish jarayoni qaysi apparatda kechadi?",
      options: ['Rektifikatsiya kolonnasi', 'Separator', "Burg'ilash nasosi"],
    },
  },
  {
    id: 5,
    title: 'Gazni qayta ishlash va GTL texnologiyasi',
    category: 'Qayta ishlash',
    duration: '38 soat',
    level: "Ilg'or",
    instructor: 'Dots. J. Qodirov',
    rating: '5.0',
    students: 215,
    image:
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=700&q=80',
    description:
      "Tabiiy gazni nordon komponentlardan (H2S, CO2) tozalash, quritish va Uzbekistan GTL sintetik suyuq yoqilg'i ishlab chiqarish jarayonlari.",
    modules: [
      {
        title: '1-modul: Gazni aminli tozalash (MDEA)',
        duration: '10 soat',
        videoTopic: 'Oltingugurt vodorodini ajratish',
      },
      {
        title: '2-modul: Seolitlar yordamida chuqur quritish',
        duration: '9 soat',
        videoTopic: 'Shudring nuqtasini pasaytirish',
      },
      {
        title: '3-modul: Sintez-gaz olish va Fisher-Tropsh sintezi',
        duration: '19 soat',
        videoTopic: 'GTL zavodi texnologik sxemasi',
      },
    ],
    quiz: {
      question: 'GTL (Gas-to-Liquids) texnologiyasida xomashyo sifatida nima ishlatiladi?',
      options: ['Tabiiy gaz (Metan)', "Ko'mir smolasi", 'Mazut'],
    },
  },
  {
    id: 6,
    title: 'Neft-gaz sanoatida avtomatlashtirish (SCADA)',
    category: 'Transport va saqlash',
    duration: '30 soat',
    level: "O'rta",
    instructor: "Kat. o'qit. D. Nazarov",
    rating: '4.7',
    students: 194,
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=700&q=80',
    description:
      'Sanoat kontrollerlari (PLC), bosim va sarf datchiklari, hamda konlar va quvurlarni masofadan boshqarish tizimlari.',
    modules: [
      {
        title: "1-modul: Nazorat-o'lchov asboblari (KIPiA)",
        duration: '10 soat',
        videoTopic: 'Bosim, harorat va sarf datchiklari',
      },
      {
        title: '2-modul: PLC dasturlash va SCADA interfeyslari',
        duration: '20 soat',
        videoTopic: 'Real vaqt rejimidagi dispetcherlik monitoringi',
      },
    ],
    quiz: {
      question:
        'Sanoat obyektlarini masofadan kuzatish va boshqarish tizimi nima deb ataladi?',
      options: ['SCADA', 'ELOU', 'AVT'],
    },
  },
  {
    id: 7,
    title: 'Qatlam neft beruvchanligini oshirish (EOR)',
    category: 'Qazib olish',
    duration: '32 soat',
    level: "Ilg'or",
    instructor: 'Prof. A. Karimov',
    rating: '4.8',
    students: 176,
    image:
      'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=700&q=80',
    description:
      'Qatlamga suv va gaz haydash, gidravlik yorish (GRP), kislotali ishlov berish va qoldiq neft zaxiralarini qazib olish usullari.',
    modules: [
      {
        title: '1-modul: Qatlam bosimini saqlash (PPD)',
        duration: '12 soat',
        videoTopic: "Suv haydash quduqlari tarmog'i",
      },
      {
        title: '2-modul: Qatlamni gidravlik yorish (GRP)',
        duration: '20 soat',
        videoTopic: 'Proppant va yorish suyuqliklari',
      },
    ],
    quiz: {
      question: 'GRP qisqartmasi nimani anglatadi?',
      options: [
        'Qatlamni gidravlik yorish',
        'Gazni qayta ishlash',
        'Geologik razvedka punkti',
      ],
    },
  },
  {
    id: 8,
    title: 'Neft bazalari va rezervuarlar ekspluatatsiyasi',
    category: 'Transport va saqlash',
    duration: '28 soat',
    level: "Boshlang'ich",
    instructor: 'Dots. B. Xolmatov',
    rating: '4.8',
    students: 240,
    image:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=700&q=80',
    description:
      "Vertikal po'lat rezervuarlar (RVS), bug'lanishdan yo'qotishlarni kamaytirish, yong'in xavfsizligi va neft mahsulotlari hisobi.",
    modules: [
      {
        title: '1-modul: Rezervuar parklari konstruksiyasi',
        duration: '14 soat',
        videoTopic: 'Pontonli va suzuvchi tomli rezervuarlar',
      },
      {
        title: '2-modul: Neft mahsulotlarini qabul qilish va tarqatish',
        duration: '14 soat',
        videoTopic: 'Avtomatlashtirilgan quyish estakadalari',
      },
    ],
    quiz: {
      question:
        "RVS rezervuarlarida yengil fraksiyalar bug'lanishini kamaytirish uchun nima o'rnatiladi?",
      options: [
        'Ponton yoki suzuvchi tom',
        "Burg'ilash dolotosi",
        'Issiqlik almashtirgich',
      ],
    },
  },
];

export const INITIAL_LESSONS_DATA: LessonVideo[] = [
  {
    id: 'lesson-1',
    title: "Neft va gaz quduqlarini burg'ilash jarayoni (1-darslik)",
    category: 'Qazib olish',
    instructor: "PhD S. Toshpo'latov",
    duration: '24 daqiqa',
    youtubeUrl: 'https://www.youtube.com/watch?v=9xJ1e4yN_jE',
    description:
      "Rotorli burg'ilash qurilmalari, doloto turlari va quduq tubidagi bosimni boshqarish bo'yicha video darslik.",
    createdAt: '2026-11-20',
  },
  {
    id: 'lesson-2',
    title: 'Neftni birlamchi qayta ishlash va rektifikatsiya kolonnasi',
    category: 'Qayta ishlash',
    instructor: 'Prof. M. Raximov',
    duration: '19 daqiqa',
    youtubeUrl: 'https://www.youtube.com/watch?v=M7lc1UVf-VE',
    description:
      'Atmosfera-vakuum qurilmalarida benzin, kerosin va dizel fraksiyalarini ajratib olish texnologiyasi.',
    createdAt: '2026-11-22',
  },
  {
    id: 'lesson-3',
    title: 'Magistral gaz quvurlari va kompressor stansiyalari ishlashi',
    category: 'Transport va saqlash',
    instructor: 'Dots. B. Xolmatov',
    duration: '28 daqiqa',
    youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    description:
      "Tabiiy gazni uzoq masofalarga uzatishda kompressor agregatlari va SCADA nazorat tizimining o'rni.",
    createdAt: '2026-11-25',
  },
  {
    id: 'lesson-4',
    title: 'Uzbekistan GTL: Tabiiy gazdan sintetik yoqilgʻi olish',
    category: 'Qayta ishlash',
    instructor: 'Dots. J. Qodirov',
    duration: '32 daqiqa',
    youtubeUrl: 'https://www.youtube.com/watch?v=f3f7d-5y4rQ',
    description:
      'Fisher-Tropsh sintezi yordamida metan gazidan ekologik toza Euro-5 dizel va aviakerosin ishlab chiqarish.',
    createdAt: '2026-11-26',
  },
];

export const NEWS_DATA: NewsItem[] = [
  {
    id: 1,
    date: '24 Noyabr, 2026',
    tag: 'Konferensiya',
    title:
      'Qarshida “Neft va Gaz sanoatida raqamli transformatsiya” xalqaro forumi bo‘lib o‘tdi',
    summary:
      "Forumda O'zbekiston va xorijiy energetika kompaniyalari mutaxassislari sun'iy intellekt yordamida konlarni modellashtirish tajribasi bilan o'rtoqlashdilar.",
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80',
    fullText:
      "Qarshi shahrida neft va gaz sohasi olimlari, muhandislar va talabalar ishtirokida yirik ilmiy-amaliy konferensiya o'tkazildi. Tadbir davomida quduqlarni raqamli egizaklar (Digital Twin) asosida boshqarish, energiya samaradorligini oshirish va yosh kadrlarni dual ta'lim tizimi orqali tayyorlash bo'yicha yangi memorandumlar imzolandi.",
  },
  {
    id: 2,
    date: '19 Noyabr, 2026',
    tag: 'Amaliyot',
    title:
      "Talabalar uchun Sho'rtan gaz-kimyo majmuasida amaliy stajirovka dasturi boshlandi",
    summary:
      "Platformamizda eng yuqori ball to'plagan 50 nafar talaba ishlab chiqarish jarayonlarida bevosita ishtirok etish imkoniyatiga ega bo'ldi.",
    image:
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=700&q=80',
    fullText:
      "Neft va Gaz Ta'lim Platformasi hamda ishlab chiqarish korxonalari hamkorligida eng faol bitiruvchilar uchun haq to'lanadigan amaliyot dasturi yo'lga qo'yildi. Talabalar markaziy dispetcherlik pulti, laboratoriya tahlillari va texnologik qurilmalar ekspluatatsiyasi bo'yicha tajribali ustozlarga biriktirildi.",
  },
  {
    id: 3,
    date: '12 Noyabr, 2026',
    tag: 'Innovatsiya',
    title: 'Platformaga yangi 3D burg‘ilash simulyatori va elektron kutubxona qo‘shildi',
    summary:
      "Endi foydalanuvchilar quduq bosimi va quvur gidravlikasini onlayn hisoblash hamda 120 dan ortiq darsliklardan bepul foydalanishlari mumkin.",
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=700&q=80',
    fullText:
      "Talabalar va yosh muhandislarning amaliy ko'nikmalarini mustahkamlash maqsadida platformamizning 'Amaliy topshiriqlar' va 'Elektron kutubxona' bo'limlari yangilandi. Yangi qo'llanmalar o'zbek tilidagi zamonaviy terminologiya va xalqaro API standartlari asosida tayyorlangan.",
  },
];

export const LIBRARY_BOOKS: LibraryBook[] = [
  {
    title: "Neft va gaz quduqlarini burg'ilash asoslari (Darslik)",
    author: 'Prof. A. Karimov',
    pages: '340 bet',
    size: '14.2 MB',
    type: 'PDF',
  },
  {
    title: 'Magistral gaz quvurlari va kompressor stansiyalari',
    author: 'Dots. B. Xolmatov',
    pages: '285 bet',
    size: '11.8 MB',
    type: 'PDF',
  },
  {
    title: 'Neftni qayta ishlash kimyosi va texnologiyasi',
    author: 'Prof. M. Raximov',
    pages: '410 bet',
    size: '18.5 MB',
    type: 'PDF',
  },
  {
    title: 'Qatlam fizikasi va gidrodinamik modellashtirish',
    author: "PhD S. Toshpo'latov",
    pages: '220 bet',
    size: '9.4 MB',
    type: 'PDF',
  },
];

export const SCIENTIFIC_ARTICLES: ScientificArticle[] = [
  {
    title:
      "Qashqadaryo havzasi chuqur qatlamlarida burg'ilash eritmalarini optimallashtirish",
    journal: "O'zbekiston Neft va Gaz Jurnali • 2026",
    author: "S. Toshpo'latov, A. Karimov",
  },
  {
    title:
      'GTL texnologiyasi asosida sintetik aviakerosin olishning ekologik samaradorligi',
    journal: 'Energetika va Innovatsiyalar • 2026',
    author: 'J. Qodirov',
  },
  {
    title:
      'Magistral gaz quvurlarida SCADA tizimi yordamida sizib chiqishni erta aniqlash',
    journal: 'Sanoat Avtomatikasi • 2026',
    author: 'D. Nazarov',
  },
];

export const TECHNICAL_STANDARDS: TechnicalStandard[] = [
  {
    title: "O'z DSt 1094:2024 — Tabiiy yonuvchi gazlar. Texnik shartlar",
    code: 'Davlat standarti',
  },
  {
    title: 'API Spec 5CT — Mustahkamlash va nasos-kompressor quvurlari',
    code: 'Xalqaro standart',
  },
  {
    title:
      "Sanoat xavfsizligi qoidalari — Neft va gaz konlarida yong'in xavfsizligi",
    code: "Me'yoriy hujjat",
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
