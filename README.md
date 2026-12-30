![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

# Sendeiros

> Aplicación web para publicar, consultar y gestionar actividades de una asociación de senderismo en Galicia.

Sendeiros combina un frontend desarrollado con React y TypeScript con una API REST creada con Express. Permite explorar rutas en un feed y calendario, consultar sus detalles, gestionar inscripciones de demostración y administrar actividades desde una zona restringida simulada.

| Despliegue | URL |
|------------|-----|
| Frontend | [sendeiros.vercel.app](https://sendeiros.vercel.app) |
| API | [sendeiros-q8jk.vercel.app](https://sendeiros-q8jk.vercel.app/api/v1) |
| Tablero | [Trello](https://trello.com/b/FLduS9lG/sendeiros-desarrollo-fullstack) |

---

## Evolución del proyecto

### Sendeiros V1

Primera versión académica con API REST de actividades,
interfaces de demostración y despliegue en Vercel.

### Sendeiros V2 (en desarrollo)

La segunda versión incorporará:

- Persistencia con PostgreSQL y Prisma.
- Autenticación y autorización reales.
- Inscripciones y asistencias persistentes.
- Subida de fotografías mediante Vercel Blob.
- Estadísticas basadas en datos persistentes.

El desarrollo se realiza en la rama `develop-v2`.

La planificación está documentada en
[Gestión del proyecto](./docs/project-management.md).

---

## Características

- Feed y detalle de actividades.
- Calendario mensual localizado en español.
- Acceso y registro demostrativos.
- Inscripción y cancelación simuladas.
- «Mis rutas» y estadísticas de inscripciones.
- Gestión CRUD de actividades.
- Gestión simulada de participantes y usuarios.
- Diseño responsive y navegación adaptable a móvil y escritorio.

Esta versión utiliza usuarios y datos simulados para demostrar los flujos. No incluye autenticación real, persistencia en base de datos ni subida de fotografías.

---

## Tecnologías

| Frontend | Uso |
|----------|-----|
| React 19 | Interfaz y gestión de componentes |
| TypeScript | Tipado de datos y componentes |
| Vite | Desarrollo y compilación |
| Tailwind CSS | Estilos responsive |
| React Router | Navegación de la aplicación |
| React DayPicker | Calendario de actividades |
| Context API | Usuario e inscripciones compartidos |

| Backend | Uso |
|---------|-----|
| Node.js | Entorno de ejecución |
| Express | API REST |
| TypeScript | Tipado y validación |
| CORS | Comunicación con el frontend |

| Auxiliares | Uso |
|------------|-----|
| Oxlint | Análisis del código |
| Vercel | Despliegue del frontend y API |
| Trello | Gestión Kanban del proyecto |
| Git y GitHub | Control de versiones |

---

## Estructura del proyecto

```text
sendeiros/
├── src/
│   ├── api/             # Cliente Fetch y operaciones HTTP
│   ├── components/      # Componentes reutilizables
│   ├── context/         # Usuario e inscripciones simulados
│   ├── data/            # Datos ficticios
│   ├── hooks/           # Hooks personalizados
│   ├── pages/           # Páginas de la aplicación
│   ├── types/           # Tipos TypeScript
│   ├── App.tsx          # Configuración de rutas
│   └── main.tsx         # Punto de entrada
├── server/
│   └── src/
│       ├── routes/      # Endpoints
│       ├── controllers/ # Peticiones y respuestas
│       ├── validators/  # Validación de datos
│       ├── services/    # Operaciones de actividades
│       ├── data/        # Actividades en memoria
│       └── types/       # Contratos del backend
├── public/images/       # Fotografías estáticas
├── docs/                # Documentación técnica
├── package.json         # Dependencias del frontend
└── README.md
```

---

## Descargar y ejecutar

### Requisitos

- Node.js 20 o superior.
- npm.

### Frontend

```bash
git clone https://github.com/rosalia-cm/sendeiros.git
cd sendeiros
npm install
npm run dev
```

El frontend se inicia normalmente en `http://localhost:5173`.

### Backend

Desde otra terminal:

```bash
cd sendeiros/server
npm install
npm run dev
```

Express escucha por defecto en `http://localhost:3000`.

La comprobación de salud está disponible en:

```text
http://localhost:3000/api/v1/health
```

En desarrollo, el proxy de Vite dirige las peticiones `/api` al backend.

---

## Comandos disponibles

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

Desde `server/`:

```bash
npm run dev
npm run typecheck
npm run build
npm run start
```

---

## Despliegue en Vercel

El proyecto se despliega como dos proyectos independientes.

### Frontend

- Root Directory: raíz del repositorio.
- Comando de compilación: `npm run build`.
- Variable: `VITE_API_URL=https://sendeiros-q8jk.vercel.app/api/v1`.

### Backend

- Root Directory: `server`.
- Framework: Express.
- Variable: `CORS_ORIGIN=https://sendeiros.vercel.app`.

Los detalles de configuración y resolución de incidencias están en [docs/deployment.md](./docs/deployment.md).

---

## Documentación

La documentación técnica se encuentra en `docs/`:

- [Idea del proyecto](./docs/idea.md)
- [Diseño y arquitectura](./docs/design.md)
- [Componentes](./docs/components.md)
- [Rutas](./docs/routing.md)
- [Context API](./docs/context.md)
- [Hooks](./docs/hooks.md)
- [Formularios](./docs/forms.md)
- [API REST](./docs/api.md)
- [Cliente HTTP](./docs/api-client.md)
- [Pruebas](./docs/testing.md)
- [Despliegue](./docs/deployment.md)
- [Gestión del proyecto](./docs/project-management.md)
- [Metodologías ágiles](./docs/agile.md)
- [Retrospectiva](./docs/retrospective.md)

---

*Desarrollado como proyecto académico de Desarrollo de Aplicaciones Web — 2026.*
