# Backend

## Requisitos

Prisma ORM 7 con el adapter serverless de Neon requiere Node.js 22.12 o posterior.

## Variables de entorno

Copia `.env.example` a `.env` para desarrollo local y completa:

- `DATABASE_URL`: conexión agrupada de Neon, usada por la aplicación.
- `DATABASE_URL_UNPOOLED`: conexión directa de Neon, usada por Prisma CLI.

No guardes valores reales en Git. En Vercel, configura esas variables en los ajustes de entorno del proyecto backend; usa la conexión agrupada para la función y reserva la conexión directa para las operaciones de Prisma CLI.

## Prisma

- `npm run prisma:validate` valida el esquema.
- `npm run prisma:generate` genera el cliente en `src/generated/prisma`.
- La instalación de dependencias ejecuta `prisma generate` automáticamente.

Las migraciones y la carga inicial de datos requieren una etapa posterior autorizada.
