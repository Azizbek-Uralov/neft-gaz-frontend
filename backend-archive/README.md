# Backend production deploy

NestJS API va PostgreSQL. `backend/.env.example` dagi kalitlarni deploy platformasining secret/environment sozlamalarida belgilang. Haqiqiy `.env` ni repoga qo'shmang. `NODE_ENV=production` bo'lganda server quyidagilarni talab qiladi: `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `JWT_SECRET`, `FRONTEND_URL`, `TRUST_PROXY_HOPS`. Admin paroli kamida 12, JWT secret kamida 32 belgidan iborat bo'lsin. `TRUST_PROXY_HOPS` reverse proxy zanjirining ishonchli hop soni (0–5); hosting topologiyasiga moslang.

## Build va ishga tushirish

```bash
pnpm install --frozen-lockfile
pnpm run db:generate
pnpm run db:migrate:deploy
pnpm run build
pnpm run start:prod
```

Migratsiya release paytida bir marta bajariladi. Server startida faqat bo'sh kurs va dars jadvallari seed qilinadi. `ADMIN_EMAIL` bo'yicha admin bo'lmasa, akkaunt `ADMIN_PASSWORD` bilan yaratiladi; mavjud akkaunt paroli server startida o'zgartirilmaydi. Admin parolini paneldagi Xavfsizlik bo'limidan almashtiring; amaldagi parol talab qilinadi va almashtirish barcha sessiyalarni bekor qiladi.

## Production amaliyot

- API'ni TLS bilan reverse proxy ortida joylashtiring; `FRONTEND_URL` ga frontend origin(lar)ni vergul bilan ajratib kiriting.
- PostgreSQL uchun managed yoki muntazam backup qilinadigan xizmat, cheklangan DB user va TLS ulanishdan foydalaning.
- Sessiya tokenlari `HttpOnly`, productionda `Secure`, `SameSite=Lax` cookie'da saqlanadi. Cookie bilan yuborilgan o'zgartiruvchi so'rovlar `FRONTEND_URL` Origin tekshiruvidan o'tadi.
- `/api/health` endpointini monitoring qiling.
- Ilovada login, registration, quiz va public form endpointlariga so'rov limiti bor. Ko'p instansli deployda reverse proxy/WAF rate limitini ham yoqing, chunki ichki hisoblagich har bir process ichida ishlaydi.
- Deploydan oldin DB backup oling; migratsiyalarni tekshirib keyin release qiling.
- `/api` prefiksi ostidagi API'ni monitoring qiling. Secret qiymatlarini logga chiqarmang.
