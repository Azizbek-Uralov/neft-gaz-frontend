# Neft va Gaz ta'lim platformasi — frontend

## Production build

`VITE_API_URL` brauzer kira oladigan backend API originini (protokol va port bilan, `/api` yo'lisiz) ko'rsatadi. Frontend va API'ni bir xil site ostidagi domenlarda (masalan, `example.uz` va `api.example.uz`) joylang: sessiya cookie'si `SameSite=Lax` bilan beriladi. Production build haqiqiy HTTPS origin talab qiladi va placeholder bilan buildni rad etadi. `VITE_` prefiksli qiymatlar bundle ichida ochiq bo'ladi; bu yerga sir yoki parol qo'ymang.

```bash
cp .env.example .env.production
# .env.production ichida VITE_API_URL ni haqiqiy HTTPS API manziliga almashtiring
npm ci
npm run build -- --mode production
```

`dist/` papkasini Nginx, CDN yoki static hostingga joylang. SPA sahifalari uchun hosting noma'lum URL'larni `index.html` ga yo'naltirsin. Backend `FRONTEND_URL` qiymatida frontend domeni ko'rsatilishi kerak. HTTPS ishlating.

## Static hosting security headers

Static hostingda quyidagi siyosatni qo'llang. `api.example.uz` ni production API hostname bilan almashtiring. Agar hosting `_headers` faylini qo'llasa, ushbu blokni `public/_headers` ichiga joylashtiring; aks holda provider dashboardidagi custom header sozlamasiga kiriting.

```text
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://images.unsplash.com https://img.youtube.com https://placehold.co; connect-src 'self' https://api.example.uz; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), microphone=(), geolocation=()
```

`unsafe-inline` is needed by the current styling setup. Revisit it when styles are extracted to static CSS or when a nonce based setup is added.
