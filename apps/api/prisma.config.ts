import { defineConfig } from 'prisma/config';

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // Permite validar el esquema en una clonación nueva sin crear un .env real.
    url: process.env.DATABASE_URL ?? 'file:./data/casino-garage.db',
  },
});
