# Navegación y rutas de Sendeiros

> **Estado:** documentación de la navegación básica comprobada en la tarea **F2-04**. Las páginas adicionales son una propuesta para las siguientes tareas, no funcionalidades implementadas.

## 1. Objetivo

Sendeiros utiliza **React Router** para navegar entre las pantallas de una aplicación de asociación de senderismo sin recargar completamente la página. El diseño es responsive y mantiene una apariencia de red social: cabecera blanca, contenido central y navegación inferior en móvil.

Se utiliza el paquete `react-router` instalado en el proyecto, con importaciones desde `"react-router"`.

## 2. Organización de componentes

```text
src/
├── components/
│   └── layout/
│       ├── Layout.tsx
│       ├── Header.tsx
│       └── Navigation.tsx
├── pages/             # Páginas definitivas, pendientes de desarrollar
├── App.tsx             # Configuración actual de rutas
├── main.tsx            # Entrada de React
└── index.css           # Paleta y estilos Tailwind
```

- **`Layout.tsx`:** estructura compartida, con `Header`, contenido principal mediante `<Outlet />` y barra inferior móvil.
- **`Header.tsx`:** cabecera blanca con el nombre de Sendeiros, navegación de escritorio y enlace al perfil.
- **`Navigation.tsx`:** enlaces reutilizables con `NavLink` y estilos distintos para la opción activa.
- **`App.tsx`:** define las rutas mediante `BrowserRouter`, `Routes` y `Route`.

`BrowserRouter` debe envolver la aplicación **una sola vez**. Si se configura en `main.tsx`, no debe duplicarse en `App.tsx`.

## 3. Rutas implementadas en la navegación básica

En esta fase, las páginas son provisionales.
| URL | Contenido actual | Estado |
| --- | --- | --- |
| `/` | `Home`: mensaje provisional donde irá el feed | Navegable |
| `/my-activities` | `Placeholder`: Mis rutas | Navegable, contenido pendiente |
| `/statistics` | `Placeholder`: Mis estadísticas | Navegable, contenido pendiente |
| `/profile` | `Placeholder`: Mi perfil | Navegable, contenido pendiente |
| `*` | `NotFound`: página no encontrada | Navegable |

La ruta `*` captura direcciones no definidas y muestra la página 404. En esta etapa se ha comprobado la navegación básica, no la lógica de las futuras páginas.

## 4. Rutas previstas para la aplicación completa

Estas URL se añadirán progresivamente; **no deben marcarse como implementadas todavía**.

| URL prevista | Página propuesta | Función |
| --- | --- | --- |
| `/register` | `Register` | Registro maquetado |
| `/login` | `Login` | Acceso simulado con usuarios de demostración |
| `/activities/:id` | `ActivityDetail` | Detalle de una actividad obtenida de la API |
| `/admin` | `AdminDashboard` | Panel de administración |
| `/admin/activities` | `ManageActivities` | Consulta y gestión CRUD de actividades |
| `/admin/activities/new` | `ActivityFormPage` | Crear actividad |
| `/admin/activities/:id/edit` | `ActivityFormPage` | Editar actividad |
| `/admin/activities/:id/registrations` | `ActivityRegistrations` | Participantes y asistencia simulados |
| `/admin/users` | `ManageUsers` | Usuarios y bloqueos simulados |

Las pantallas definitivas de `/`, `/my-activities`, `/statistics` y `/profile` sustituirán los contenidos provisionales existentes.

**Convención de nombres:** `Activity` designa una salida organizada, `Trail` el sendero o recorrido (por ejemplo, `trailType`) y `Route` las rutas de navegación o HTTP.

## 5. Navegación responsive

### Escritorio

- Cabecera blanca con nombre de la aplicación a la izquierda.
- Enlaces principales visibles en la cabecera.
- Avatar/enlace al perfil a la derecha.
- La opción activa se destaca con el azul `#2878A8`.

### Móvil

- Cabecera blanca simplificada.
- Navegación inferior fija con Inicio, Mis rutas, Estadísticas y Perfil.
- El contenido principal tiene espacio inferior adicional para que la barra fija no lo tape.

La cabecera usa `sticky top-0`; la barra inferior móvil se oculta desde el breakpoint `md` de Tailwind. El fondo general es `#F7F9FB`, las superficies son blancas y el texto principal es `#172D43`.

## 6. Navegación según el rol

La primera versión utilizará **usuarios ficticios** con dos roles: `user` y `admin`. La selección del usuario y su rol se compartirá mediante Context API en la tarea **F2-06**.

- Ambos roles podrán navegar por Inicio, Mis rutas, Estadísticas y Perfil.
- El rol `admin` verá también el acceso al área de administración.
- Las pantallas de registro e inicio de sesión serán simuladas en esta entrega.

**Limitación de seguridad:** ocultar un enlace en React no protege la URL ni los endpoints. La autenticación y autorización reales se incorporarán en una segunda fase con PostgreSQL y comprobaciones en el servidor.

## 7. Navegación a detalles y acciones

Cuando se implemente el feed, el botón **«Ver detalles»** llevará a `/activities/:id`, donde `:id` identifica la actividad. React Router permitirá leer ese parámetro mediante `useParams`.

El botón **«Inscribirse»** abrirá un modal de segunda confirmación en la misma pantalla; no se creará una ruta específica para el modal. La inscripción será simulada y mostrará los estados previstos de usuario inscrito, bloqueado o actividad completa.

Los enlaces externos del detalle (mapas, Wikiloc, Strava o meteorología) no forman parte de las rutas internas de React Router.

## 8. Ejemplo de configuración básica

El esquema actual en `App.tsx` utiliza un layout común y páginas provisionales:

```tsx
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/my-activities" element={<Placeholder title="Mis rutas" />} />
          <Route path="/statistics" element={<Placeholder title="Mis estadísticas" />} />
          <Route path="/profile" element={<Placeholder title="Mi perfil" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

`Home`, `Placeholder` y `NotFound` son los componentes provisionales definidos en el mismo archivo `App.tsx` durante F2-04.

## 9. Comprobaciones realizadas y pendientes

### Comprobado en F2-04

- Componentes `Layout`, `Header` y `Navigation` incorporados.
- Navegación básica comprobada.
- Diseño de escritorio y móvil revisado.
- Paleta configurada en `src/index.css` y Vite arrancando.

### Pendiente

- Sustituir las páginas provisionales por páginas definitivas.
- Añadir las rutas de detalle y administración.
- Incorporar navegación por rol simulado con Context API.
- Probar parámetros dinámicos, estados de navegación y acceso a URLs desconocidas.
- Revisar navegación con teclado y pantallas móviles tras completar las páginas.
- Verificar que las rutas internas funcionan al abrirlas directamente en el despliegue de Vercel.

## 10. Evolución futura

En una segunda fase, las rutas privadas se asociarán a sesiones autenticadas y el servidor comprobará permisos antes de permitir operaciones administrativas. El diseño actual separa navegación, presentación y lógica de datos para facilitar esa evolución sin rehacer el layout.
