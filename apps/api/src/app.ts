import cors from '@fastify/cors';
import Fastify from 'fastify';

export function buildApp() {
  const app = Fastify({ logger: true });

  void app.register(cors, {
    origin: process.env.CORS_ORIGIN ?? false,
  });

  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}
