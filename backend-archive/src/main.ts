import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  validateProductionConfig();
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.getHttpAdapter().getInstance().disable('x-powered-by');
  const proxyHops = Number(process.env.TRUST_PROXY_HOPS || 0);
  app.getHttpAdapter().getInstance().set('trust proxy', proxyHops);
  const frontendOrigins = process.env.FRONTEND_URL?.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
  app.enableCors({
    origin: frontendOrigins?.length
      ? frontendOrigins
      : ['http://localhost:5173'],
    credentials: true,
  });
  app.use(
    (
      _request: unknown,
      response: { setHeader: (name: string, value: string) => void },
      next: () => void,
    ) => {
      response.setHeader('X-Content-Type-Options', 'nosniff');
      response.setHeader('X-Frame-Options', 'DENY');
      response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
      response.setHeader(
        'Permissions-Policy',
        'camera=(), microphone=(), geolocation=()',
      );
      response.setHeader(
        'Content-Security-Policy',
        "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
      );
      if (process.env.NODE_ENV === 'production') {
        response.setHeader('Strict-Transport-Security', 'max-age=31536000');
      }
      next();
    },
  );

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
}

function validateProductionConfig() {
  const configuredProxyHops = process.env.TRUST_PROXY_HOPS;
  if (
    configuredProxyHops &&
    (!Number.isInteger(Number(configuredProxyHops)) ||
      Number(configuredProxyHops) < 0 ||
      Number(configuredProxyHops) > 5)
  ) {
    throw new Error('TRUST_PROXY_HOPS must be an integer from 0 to 5');
  }
  if (process.env.NODE_ENV !== 'production') return;

  const required = [
    'DATABASE_URL',
    'ADMIN_EMAIL',
    'ADMIN_PASSWORD',
    'JWT_SECRET',
    'FRONTEND_URL',
    'TRUST_PROXY_HOPS',
  ];
  const missing = required.filter((key) => !process.env[key]?.trim());
  if (missing.length) {
    throw new Error(
      `Missing required production environment variables: ${missing.join(', ')}`,
    );
  }
  const placeholderPatterns = /REPLACE_|DB_HOST|your-domain|example\.com/i;
  const placeholders = required.filter((key) =>
    placeholderPatterns.test(process.env[key] || ''),
  );
  if (placeholders.length) {
    throw new Error(
      `Replace placeholder production environment values: ${placeholders.join(', ')}`,
    );
  }
  if ((process.env.JWT_SECRET || '').length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters in production');
  }
  if ((process.env.ADMIN_PASSWORD || '').length < 12) {
    throw new Error(
      'ADMIN_PASSWORD must be at least 12 characters in production',
    );
  }
  const proxyHops = Number(process.env.TRUST_PROXY_HOPS);
  if (!Number.isInteger(proxyHops) || proxyHops < 0 || proxyHops > 5) {
    throw new Error('TRUST_PROXY_HOPS must be an integer from 0 to 5');
  }
}

void bootstrap();
