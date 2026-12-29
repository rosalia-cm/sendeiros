# Sendeiros: idea del proyecto

## 1. Propósito

Sendeiros es una aplicación académica fullstack para una asociación de senderismo en Galicia. Permite consultar actividades, ver su recorrido y participar en ellas, además de ofrecer una zona administrativa de demostración.

La interfaz sigue una estructura de red social: landing pública, feed, calendario, perfil y gestión administrativa.

## 2. Usuarios y alcance

- **Visitante:** puede consultar la presentación y los formularios demostrativos.
- **Usuario:** accede al feed, calendario, detalle, inscripciones y perfil.
- **Administrador:** además de las funciones anteriores, gestiona actividades, participantes y usuarios.

Los usuarios, roles, inscripciones y asistencias son simulados en esta versión. Los formularios de acceso y registro no autentican, ni las restricciones de React protegen el backend.

## 3. Funcionalidades actuales

- CRUD de actividades conectado a Express.
- Feed, detalle y calendario.
- Inscripción y cancelación simuladas.
- «Mis rutas» y estadísticas básicas de inscripciones.
- Gestión administrativa de participantes y bloqueos.
- Diseño responsive para móvil y escritorio.
- Despliegue del frontend y backend en proyectos independientes de Vercel.

Las fotografías se seleccionan entre archivos estáticos de `public/images/`; todavía no existe subida de archivos.

## 4. Tecnologías

- Frontend: React, TypeScript, Vite, Tailwind CSS y React Router.
- Backend: Node.js, Express y TypeScript.
- API: REST con JSON bajo `/api/v1`.
- Despliegue: Vercel.
- Gestión: Kanban mediante Trello.

## 5. Persistencia y limitaciones

| Datos | Estado actual |
| --- | --- |
| Actividades | Array en memoria de Express |
| Usuarios y bloqueos | Estado React |
| Inscripciones | `RegistrationContext` |
| Asistencias | Estado local de administración |
| Fotografías | Archivos estáticos |

No hay PostgreSQL, autenticación real ni autorización de API. Esta versión demuestra los flujos; no administra datos reales de forma segura.

## 6. Documentación relacionada

- Arquitectura: [design.md](./design.md)
- Componentes: [components.md](./components.md)
- API REST: [api.md](./api.md)
- Despliegue: [deployment.md](./deployment.md)
- Pruebas: [testing.md](./testing.md)
