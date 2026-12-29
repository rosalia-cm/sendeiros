# Navegación y rutas

## 1. Configuración

Sendeiros utiliza `react-router` con `BrowserRouter`, `Routes` y `Route`. `App.tsx` contiene las restricciones de navegación.

Para reducir duplicación de arquitectura, la estructura general está en [design.md](./design.md).

## 2. Rutas implementadas

| URL | Página | Acceso |
| --- | --- | --- |
| `/` | Landing o redirección al feed | Público |
| `/login` | Landing con `LoginPanel` | Público |
| `/register` | Registro demostrativo | Sin usuario |
| `/feed` | Feed de actividades | Usuario seleccionado |
| `/activities/:id` | Detalle e inscripción | Usuario seleccionado |
| `/calendar` | Calendario | Usuario seleccionado |
| `/my-activities` | Mis rutas | Usuario seleccionado |
| `/profile` | Perfil y estadísticas | Usuario seleccionado |
| `/admin` | Panel administrativo | Administrador |
| `/admin/activities` | Gestión CRUD | Administrador |
| `/admin/activities/new` | Nueva actividad | Administrador |
| `/admin/activities/:id/edit` | Editar actividad | Administrador |
| `/admin/participants` | Participantes y asistencia | Administrador |
| `/admin/users` | Usuarios y bloqueos | Administrador |
| `*` | Página no encontrada | Público |

## 3. Layout y navegación

`Layout` contiene `Header`, `Outlet` y la navegación móvil fija.

- Escritorio: navegación visible en la cabecera.
- Móvil: barra inferior con Inicio, Calendario, Mis rutas, Perfil y Administración si corresponde.
- `NavLink` aplica estilos a la ruta activa.

Los componentes están descritos en [components.md](./components.md).

## 4. Restricciones simuladas

- `PublicLanding` redirige a `/feed` si existe usuario.
- `GuestAuthLayout` impide `/register` con una sesión demostrativa activa.
- `ProtectedLayout` exige usuario seleccionado.
- `AdminOnly` exige el rol `admin`.

Estas comprobaciones mejoran la experiencia, pero no protegen las llamadas HTTP. La autorización real deberá implementarse en Express.
