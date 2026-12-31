# Backend

## Requisitos

Prisma ORM 8 requiere Node.js 22.18 o posterior en la línea 22, 24.11 o posterior en la línea 24, o Node.js 26 o posterior.

## Variables de entorno

Copia `.env.example` a `.env` para desarrollo local y completa:

- `DATABASE_URL`: conexión agrupada de Neon, usada por la aplicación.
- `DATABASE_URL_UNPOOLED`: conexión directa de Neon, usada por Prisma CLI.

No guardes valores reales en Git. En Vercel, configura esas variables en los ajustes de entorno del proyecto backend; usa la conexión agrupada para la función y reserva la conexión directa para las operaciones de Prisma CLI.

## Prisma ORM 8

- `npm run prisma:contract:emit` emite el contrato y sus tipos en `src/prisma`.
- Los archivos emitidos del contrato deben incluirse en Git.
- La aplicación usa la URL agrupada `DATABASE_URL`; Prisma CLI toma la conexión directa desde `DATABASE_URL_UNPOOLED`.

La edición/escritura del esquema en Neon, las migraciones y la carga inicial de datos requieren una etapa posterior autorizada.
