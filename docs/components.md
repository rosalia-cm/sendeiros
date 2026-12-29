# Componentes de React

## 1. Organización

```text
src/components/
├── activities/  Feed, publicación y formulario
├── auth/        Panel de acceso demostrativo
├── forms/       Campos y mensajes reutilizables
└── layout/      Cabecera, navegación y layouts
```

Las páginas coordinan lógica y consultas; los componentes representan bloques reutilizables de interfaz.

## 2. Layout

- `Layout`: cabecera, `Outlet` y navegación móvil fija.
- `Header`: nombre de la aplicación, navegación y acceso al perfil.
- `Navigation`: enlaces comunes y Administración para administradores.
- `AuthLayout`: presentación mínima para la ruta de registro.

## 3. Autenticación y formularios

- `LoginPanel`: validación demostrativa y selector de usuarios.
- `FormField`: etiqueta, input, error, `aria-invalid` y `aria-describedby`.
- `FormMessage`: mensaje visual con rol `alert` o `status`.

Los formularios se describen en [forms.md](./forms.md).

## 4. Actividades

- `ActivityFeed`: recibe actividades y representa `ActivityPost` por elemento.
- `ActivityPost`: tarjeta con imagen, resumen, etiquetas y enlace al detalle.
- `ActivityForm`: formulario reutilizado en creación y edición.

`ActivityForm` valida datos y delega el envío HTTP mediante `onSubmit`. No consulta ni modifica la API directamente.

## 5. Páginas principales

| Página | Coordinación principal |
| --- | --- |
| `LandingPage` | Presentación y `LoginPanel` |
| `HomeFeed` | Consulta el listado y representa `ActivityFeed` |
| `ActivityDetail` | Consulta detalle y registra inscripciones |
| `ActivityCalendar` | Filtra actividades por fecha |
| `MyActivities` | Agrupa inscripciones |
| `Profile` | Datos e estadísticas |
| `Register` | Registro demostrativo |
| `ActivityFormPage` | Creación o edición |
| `ManageActivities` | CRUD administrativo |
| `ManageParticipants` | Participantes y asistencia local |
| `ManageUsers` | Bloqueo y desbloqueo |

## 6. Convenciones

- Props tipadas mediante interfaces.
- Identificadores únicos como claves de listas.
- Estados de carga y error con roles accesibles.
- Texto alternativo para imágenes de actividad.
- Lógica compartida en contextos y hooks, no duplicada entre componentes.

El flujo completo de datos está explicado en [design.md](./design.md).
