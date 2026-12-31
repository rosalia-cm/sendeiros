# Backend

## Requisitos

Prisma ORM 8 requiere Node.js 22.18 o posterior en la línea 22, 24.11 o posterior en la línea 24, o Node.js 26 o posterior.

## Variables de entorno

Copia `.env.example` a `.env` para desarrollo local y completa:

- `DATABASE_URL`: conexión agrupada de Neon, usada por la aplicación.
- `DATABASE_URL_UNPOOLED`: conexión directa de Neon, usada por Prisma CLI.
- `CORS_ORIGIN`: origen exacto del frontend permitido por el backend.
- `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`: credenciales del Redis compartido para limitar intentos de login.
- `AUTH_RATE_LIMIT_HMAC_KEY`: secreto aleatorio de al menos 32 bytes para seudonimizar identificadores del limitador.

No guardes valores reales en Git. En Vercel, configura esas variables en los ajustes de entorno del proyecto backend; usa la conexión agrupada para la función y reserva la conexión directa para las operaciones de Prisma CLI.

El limitador permite hasta 30 intentos por IP y 8 por correo en 15 minutos. Si falta la configuración de Upstash o el servicio no está disponible, el login responde `503` en vez de omitir la protección.

## Sesiones y endpoints de autenticación

- `POST /api/v1/auth/login` verifica Argon2id y emite una cookie de sesión HttpOnly y una cookie CSRF legible por el cliente.
- `GET /api/v1/auth/me` devuelve el usuario público autenticado.
- `POST /api/v1/auth/logout` requiere cookie y encabezado `X-CSRF-Token`, revoca la sesión y elimina las cookies.
- Las sesiones se guardan en PostgreSQL; el token aleatorio no se almacena, solo su hash SHA-256. La caducidad es de 30 minutos de inactividad y 24 horas absolutas.
- En producción, las cookies requieren HTTPS. La cookie de sesión usa `SameSite=None` para permitir llamadas cross-origin entre los proyectos Vercel; el navegador aún puede bloquear cookies de terceros. Además, la cookie CSRF es host-only: el JavaScript del proyecto frontend separado no puede leerla. El cliente también debe enviar credenciales. Por ello, el flujo de navegador requiere servir `/api/v1/*` bajo el mismo origen del frontend (o una integración equivalente autorizada) y enviar `X-CSRF-Token` en operaciones mutables.

## Administración

- `GET /api/v1/admin/users` lista usuarios con el contrato público.
- `PATCH /api/v1/admin/users/:id` permite cambiar `role` y/o `status`. No permite editarse a sí mismo ni bloquear/degradar al último administrador activo; los cambios de rol o bloqueo revocan sus sesiones.
- `POST`, `PATCH` y `DELETE` de actividades requieren usuario activo con rol `admin`, Origin permitido y CSRF válido. Las lecturas de actividades continúan públicas.

El primer administrador se asigna una sola vez a un usuario ya registrado y activo. Antes de usar el comando, verifica en Neon Console que la conexión directa pertenece a `development`, y configura en `.env` `NEON_BRANCH=development` y `NEON_DEVELOPMENT_ENDPOINT_ID` con el ID exacto del endpoint de esa rama. El script compara el endpoint, rechaza producción y aborta si ya existe cualquier administrador:

```powershell
npm run auth:bootstrap-admin -- --email usuario@example.test --confirm-development
```

El comando modifica el rol de ese usuario en la base seleccionada; no se ejecuta durante el build ni las pruebas.

## Comprobaciones

- `npm run typecheck`
- `npm run build`
- `npm test` ejecuta pruebas automáticas de seguridad sin conectar a Neon.

## Prisma ORM 8

- `npm run prisma:contract:emit` emite el contrato y sus tipos en `src/prisma`.
- Los archivos emitidos del contrato deben incluirse en Git.
- La aplicación usa la URL agrupada `DATABASE_URL`; Prisma CLI toma la conexión directa desde `DATABASE_URL_UNPOOLED`.

La edición/escritura del esquema en Neon, las migraciones y la carga inicial de datos requieren una etapa posterior autorizada.
