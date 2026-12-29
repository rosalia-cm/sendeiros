# Diseño y arquitectura de Sendeiros

## 1. Visión general

Sendeiros es un proyecto fullstack con dos aplicaciones independientes dentro del mismo repositorio:

```text
raíz/
├── src/          React, TypeScript y Tailwind
├── public/       Fotografías estáticas
├── server/src/   Express y API REST
└── docs/         Documentación técnica
```

- El frontend presenta las actividades y coordina la interacción.
- Express expone y valida la API de actividades.
- React Router controla la navegación.
- Context API mantiene el usuario y las inscripciones de demostración.

## 2. Flujo de datos

```text
Página o hook
  -> src/api/activities.ts
  -> src/api/client.ts
  -> /api/v1
  -> ruta -> controlador -> validador -> servicio
  -> respuesta JSON
  -> estado React -> interfaz
```

Las actividades proceden de Express. Los usuarios, bloqueos, inscripciones y asistencias son estados simulados del frontend.

## 3. Frontend

La estructura principal es:

```text
src/
├── api/          Cliente HTTP y operaciones
├── components/   Layout, formularios y actividades
├── context/      Usuario e inscripciones
├── data/         Usuarios y asistentes de ejemplo
├── hooks/        Consultas reutilizables
├── pages/        Vistas de la aplicación
├── types/        Contratos TypeScript
├── App.tsx       Rutas
└── index.css     Tailwind y ajustes del calendario
```

Las páginas coordinan consultas y estados. Los componentes reciben datos mediante props tipadas. Para el detalle de componentes, consultar [components.md](./components.md).

## 4. Estado compartido

`DemoUserProvider` mantiene el usuario seleccionado y los bloqueos. `RegistrationProvider` mantiene las inscripciones y calcula las plazas disponibles.

Ambos Providers envuelven `App` desde `main.tsx`. Los datos se reinician al recargar.

El detalle de usuarios e inscripciones está en [context.md](./context.md).

## 5. Backend

```text
server/src/
├── routes/       Métodos y URLs
├── controllers/  Respuestas HTTP
├── validators/   Validación de entrada
├── services/     Operaciones sobre actividades
├── data/         Datos iniciales en memoria
├── types/        Contratos compartidos
├── app.ts        Configuración Express
└── index.ts      Arranque local
```

La especificación completa está en [api.md](./api.md).

## 6. Modelos principales

`Activity` representa una actividad organizada. Sus campos principales describen título, fecha, ubicación, recorrido, dificultad, aforo, imágenes y enlaces.

`Registration` relaciona un usuario con una actividad y puede estar confirmada o cancelada. `Attendance` representa el resultado separado de haber asistido.

Los tipos frontend están en `src/types/`; los contratos del backend están en `server/src/types/`.

## 7. Navegación y diseño

- `/` y `/login` muestran el acceso público.
- `/register` permite el registro demostrativo.
- `/feed`, `/activities/:id`, `/calendar`, `/my-activities` y `/profile` requieren un usuario seleccionado.
- Las rutas `/admin/*` requieren el rol `admin` en el frontend.
- `*` muestra la página no encontrada.

La descripción completa está en [routing.md](./routing.md).

El diseño usa tarjetas, rejillas y distribución flexible con Tailwind. El calendario se adapta a móvil mediante React DayPicker y variables CSS específicas.

## 8. Persistencia y límites

Las actividades residen en memoria de Express y pueden perderse al reiniciar. Usuarios, inscripciones y asistencias tampoco persisten. Las restricciones de React no sustituyen la autorización del servidor.

Para la evolución prevista: PostgreSQL o Neon con Prisma, autenticación real y almacenamiento público de fotografías mediante Vercel Blob.
