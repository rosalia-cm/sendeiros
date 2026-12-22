# Diseño y arquitectura de Sendeiros

## 1. Objetivo y alcance

**Sendeiros** es una aplicación fullstack para una asociación de senderismo. Los usuarios registrados podrán consultar un feed de publicaciones de rutas programadas, ver sus detalles, inscribirse y revisar su actividad personal. El administrador podrá publicar rutas, definir plazas, consultar inscritos, controlar asistencia y bloquear usuarios.

Este documento define la **arquitectura prevista**, no acredita que las funcionalidades ya estén implementadas. Para el **Ejercicio 5: Integración y despliegue de tu propia idea con React**, se construirá un frontend responsive completo, pero la integración funcional con Express se centrará en la **consulta y CRUD de rutas**. El registro, las inscripciones, el control de asistencia, los bloqueos y las estadísticas usarán interfaces y datos de demostración. La segunda fase incorporará PostgreSQL y lógica de negocio persistente.


## 2. Arquitectura general

Se mantiene un único repositorio con dos proyectos:

- **Frontend:** React, TypeScript, Vite, Tailwind CSS y React Router.
- **Backend:** Node.js, Express y TypeScript, con API REST por capas.
- **Comunicación:** `fetch` con un cliente tipado, respuestas JSON y códigos HTTP adecuados.
- **Persistencia inicial:** rutas de demostración en memoria de Express; sin base de datos.

### Flujo de datos

```text
Usuario -> React (páginas y componentes)
        -> hooks / cliente fetch tipado
        -> HTTP /api/v1/activities
        -> Express routes -> controllers -> services -> data (memoria)
        -> JSON + código HTTP
        -> cliente fetch -> estado React -> interfaz
```

El feed consultará la API y mostrará una publicación por actividad. El detalle consultará una actividad por ID. Los formularios administrativos enviarán peticiones para crear, editar y eliminar rutas. Las otras secciones mostrarán datos ficticios sin escribir en el backend.

## 3. Organización del frontend

```text
src/
├── api/             # Cliente HTTP y funciones de actividades
├── components/      # Componentes reutilizables
├── context/         # Usuario y rol de demostración
├── hooks/           # Hooks personalizados
├── pages/           # Páginas de React Router
├── types/           # Tipos e interfaces
├── utils/           # Fechas, kilómetros y otras utilidades
├── data/            # Datos ficticios para pantallas simuladas
├── App.tsx          # Navegación y rutas
├── main.tsx         # Entrada de React
└── index.css        # Tailwind y estilos globales
```

Las páginas gestionarán la carga de datos y las acciones; los componentes recibirán **props tipadas**. Los formularios serán controlados con React.

### 3.1. Rutas de navegación propuestas

| URL | Página | Primera fase |
| --- | --- | --- |
| `/register` | `Register` | Maquetada |
| `/login` | `Login` | Selección simulada de usuario/administrador |
| `/` | `HomeFeed` | Feed desde API y calendario de filtrado |
| `/activities/:id` | `ActivityDetail` | Detalle desde API, enlaces externos |
| `/my-activities` | `MyActivities` | Pendientes y realizadas ficticias |
| `/statistics` | `Statistics` | Estadísticas anuales y estado ficticios |
| `/profile` | `Profile` | Maquetada |
| `/admin` | `AdminDashboard` | Panel navegable |
| `/admin/activities` | `ManageActivities` | CRUD con API |
| `/admin/activities/new` | `ActivityFormPage` | Crear ruta con API |
| `/admin/activities/:id/edit` | `ActivityFormPage` | Editar ruta con API |
| `/admin/activities/:id/registrations` | `ActivityRegistrations` | Listado de inscritos y asistencia simulados |
| `/admin/users` | `ManageUsers` | Estados y bloqueos simulados |
| `*` | `NotFound` | Página 404 |

La confirmación de inscripción será un **modal**, no una página independiente. En la versión definitiva, las páginas privadas requerirán sesión y las administrativas autorización de servidor. En esta entrega la navegación por rol solo será una demostración visual.

### 3.2. Componentes reutilizables

| Componente | Responsabilidad |
| --- | --- |
| `Layout`, `Header`, `Navigation` | Estructura y navegación adaptadas al rol |
| `ActivityFeed` | Composición vertical de publicaciones |
| `ActivityPost` | Fotografía, datos clave y botones «Ver detalles» e «Inscribirse» |
| `ActivityCalendar` | Selección de fecha para filtrar el feed |
| `ActivityDetailInfo` | Información ampliada, plazas y enlaces externos |
| `RegistrationDialog` | Segunda confirmación o mensaje de bloqueo/plazas agotadas |
| `CapacityBadge` | Plazas disponibles o «Ruta completa» |
| `ActivityForm` | Crear y editar rutas |
| `ActivityHistoryItem` | Resumen de ruta pendiente o realizada |
| `StatisticsPanel` | Número de rutas, kilómetros anuales y estado activo/bloqueado |
| `StatusBadge`, `FormField`, `StatusMessage` | Elementos comunes de estado y formularios |

El feed será **una columna de publicaciones**, no una cuadrícula de fichas. Se usarán imágenes estáticas del proyecto; no se implementará subida de fotografías en esta primera fase.

## 4. Roles, acceso y reglas de negocio

### 4.1. Roles

- `user`: consulta rutas, calendario, detalle, inscripción, historial, estadísticas y perfil.
- `admin`: dispone de las mismas opciones y además de gestión de rutas, inscritos, asistencia y usuarios.

En la aplicación definitiva, todos deberán registrarse e iniciar sesión. En el MVP se simulará el acceso con cuentas ficticias gestionadas mediante Context API. **Esto no es autenticación ni control de acceso seguro**; la API de demostración no debe contener datos personales reales.

### 4.2. Reglas previstas para inscripciones

1. Solo un usuario identificado y **activo** podrá inscribirse.
2. El botón «Inscribirse» solicitará una segunda confirmación.
3. No se admitirán inscripciones duplicadas del mismo usuario en la misma actividad.
4. El administrador definirá `capacity` (plazas máximas) al crear la ruta.
5. Si las inscripciones confirmadas alcanzan `capacity`, la interfaz mostrará **«Ruta completa»** y deshabilitará el botón.
6. Si el usuario está bloqueado, al intentar inscribirse aparecerá un mensaje explicativo; seguirá pudiendo consultar las rutas.
7. El administrador podrá marcar asistencia o ausencia y bloquear o desbloquear manualmente. No habrá bloqueo automático por número de ausencias.

**En esta primera versión estas reglas se mostrarán con datos de ejemplo**, sin garantías reales de aforo, bloqueo ni inscripción. En la segunda fase, las validaciones deberán ejecutarse en el backend y las plazas se reservarán de forma transaccional en PostgreSQL para evitar sobreocupación por solicitudes simultáneas.

### 4.3. Estadísticas

Se mostrarán rutas realizadas y kilómetros recorridos **en el año seleccionado**. Una ruta contará como realizada cuando exista asistencia confirmada, no solo porque su fecha haya pasado. En el MVP se calcularán a partir de registros ficticios. Las medallas por hitos de kilómetros serán opcionales.

## 5. Gestión del estado y hooks

| Herramienta | Uso previsto |
| --- | --- |
| `useState` | Formularios, fecha seleccionada, modal de confirmación y mensajes |
| `useEffect` | Consultas a la API y sincronización de datos cargados |
| `useMemo` | Filtrado por fecha y estadísticas derivadas de ejemplos |
| `useCallback` | Funciones compartidas cuando sea útil evitar renderizados |
| `useParams` | ID de la ruta en el detalle y edición |
| `useActivity(id)` | Hook personalizado para carga, datos y error de una actividad |
| Context API | `DemoUserContext` con usuario ficticio, rol y estado simulado |

La Context API **no duplicará el catálogo completo**. Las rutas que viven en Express se consultarán mediante la API, que será su fuente de verdad durante la demostración.

## 6. Organización del backend

```text
server/
├── src/
│   ├── routes/        # Endpoints REST
│   ├── controllers/   # Entrada, validación y respuestas HTTP
│   ├── services/      # Operaciones de consulta y CRUD
│   ├── data/          # Actividades ficticias en memoria
│   ├── config/        # Configuración
│   ├── app.ts         # Aplicación Express
│   └── index.ts       # Arranque
├── package.json
└── tsconfig.json
```

- **Routes:** asocian método y URL con el controlador.
- **Controllers:** interpretan parámetros, validan las peticiones y construyen las respuestas.
- **Services:** ejecutan las operaciones sobre las actividades.
- **Data:** proporciona el almacenamiento temporal.

El tipado TypeScript no sustituye la validación de entradas en tiempo de ejecución.

## 7. Modelos de datos

### 7.1. Modelo funcional de la primera fase: `Activity`

Cada `Activity` representa **una salida programada**, no un sendero genérico. Se utilizará `Activity` para evitar confundirla con las rutas de navegación de React Router.

| Campo | Tipo | Finalidad |
| --- | --- | --- |
| `id` | `number` | Identificador |
| `title` | `string` | Nombre de la actividad |
| `summary` | `string` | Texto breve para la publicación |
| `description` | `string` | Información ampliada |
| `date` | `string` | Fecha y hora ISO 8601 |
| `location` | `string` | Ubicación y punto de encuentro |
| `routeDescription` | `string` | Recorrido |
| `distanceKm` | `number` | Distancia en km |
| `difficulty` | `'Fácil' \| 'Media' \| 'Alta'` | Dificultad |
| `imageUrls` | `string[]` | Fotografías estáticas |
| `capacity` | `number` | Número máximo de participantes |
| `externalLinks` | `{ label: string; url: string }[]` | Enlaces a mapa, Wikiloc, Strava o tiempo |

`capacity` deberá ser un entero positivo. Los enlaces externos se validarán y abrirán de forma segura. El número de inscritos **no se guardará como contador independiente** en el modelo definitivo: se obtendrá de las inscripciones confirmadas. En el MVP podrá mostrarse un número ficticio asociado a la actividad para visualizar los estados de aforo.

### 7.2. Modelos previstos para PostgreSQL

- **`User`**: `id`, nombre, email único, hash de contraseña, `role` (`user`/`admin`) y `status` (`active`/`blocked`).
- **`Registration`**: `id`, `userId`, `activityId`, fecha y estado de inscripción. Se impondrá unicidad de usuario y actividad para evitar duplicados.
- **`Attendance`**: `id`, `registrationId` único, estado de asistencia y fecha de registro.
- **`Activity`**: los campos de la ruta, incluido su aforo, conservando el contrato público de la API cuando sea posible.

Relaciones: un usuario puede tener muchas inscripciones; una actividad puede tener muchas inscripciones; cada inscripción pertenece a un usuario y una actividad y puede tener un registro de asistencia. Las estadísticas se derivarán de asistencias confirmadas. Estos modelos **no implican tablas implementadas en la primera fase**.

## 8. API REST de la primera fase

Prefijo propuesto: `/api/v1`.

| Método | Endpoint | Operación | Respuesta esperada |
| --- | --- | --- | --- |
| `GET` | `/api/v1/health` | Estado del servidor | `200` |
| `GET` | `/api/v1/activities` | Obtener rutas para el feed | `200`, array de `Activity` |
| `GET` | `/api/v1/activities/:id` | Consultar detalle | `200`, actividad; `404` si no existe |
| `POST` | `/api/v1/activities` | Crear ruta | `201`, actividad creada; `400` si es inválida |
| `PATCH` | `/api/v1/activities/:id` | Editar ruta | `200`, actividad editada; `400`/`404` |
| `DELETE` | `/api/v1/activities/:id` | Eliminar ruta | `204` sin cuerpo; `404` si no existe |

Los errores inesperados devolverán `500` sin detalles internos. El contrato de peticiones, respuestas y validaciones se concretará en `docs/api.md`. El CRUD se ofrecerá **solo como demostración**, sin protección administrativa real; no se desplegará como sistema de gestión de una asociación en producción.

En esta fase **no habrá endpoints de registro, inicio de sesión, inscripción, asistencia, bloqueo o estadísticas**. En la segunda fase se podrán añadir recursos REST separados, manteniendo las operaciones existentes sobre actividades.

## 9. Almacenamiento y persistencia

| Información | Primera fase | Persistencia |
| --- | --- | --- |
| Rutas y publicaciones | Express, array en memoria | Temporal |
| Fotografías | `public/images/` | Estática |
| Usuario/rol/estado de demostración | Context API y datos ficticios | Temporal |
| Inscripciones y asistencias ficticias | Datos de demostración del frontend | Sin persistencia real |
| Fecha del calendario y formularios | Estado React | Temporal |

La API será la **única fuente de verdad de las rutas**. No se copiará el catálogo a LocalStorage para realizar operaciones CRUD. Los cambios en memoria se perderán al reiniciar el proceso y no estarán garantizados entre instancias serverless; esta limitación se explicará al probar el despliegue en Vercel.

## 10. Cliente HTTP y gestión de errores

El frontend centralizará `fetch` en `src/api/client.ts` y podrá separar las operaciones en `src/api/activities.ts`. Los tipos de respuesta estarán alineados con los del servidor.

Cada consulta y mutación contemplará:

1. **Loading:** indicador de carga y prevención de acciones repetidas cuando proceda.
2. **Success:** visualización de datos o confirmación de la operación real.
3. **Error:** mensaje comprensible, con opción de reintentar cuando sea útil.

Se configurará la URL base mediante variables de entorno. En local podrá usarse proxy de Vite o CORS; en Vercel se comprobará la conectividad entre frontend y API. Los mensajes de demostración no afirmarán que se han guardado inscripciones reales.

## 11. Formularios e interacción

El componente `ActivityForm` se reutilizará para crear y editar rutas. Será un formulario controlado con `useState` y validación de título, fecha, distancia no negativa, aforo entero positivo y enlaces externos válidos. Mostrará mensajes de error y confirmación tras las respuestas de la API.

El registro, el inicio de sesión y el perfil se maquetarán. La selección de usuario ficticio permitirá recorrer la aplicación sin crear cuentas reales. El modal de inscripción permitirá confirmar o cancelar la **simulación**, y mostrará los estados de plazas agotadas, inscripción existente o bloqueo según los datos de prueba.

## 12. Diseño responsive

El enfoque será **mobile-first**, con Tailwind CSS:

- **Móvil:** feed en una columna, imágenes adaptables, navegación compacta, calendario accesible mediante botón o sección desplegable y formularios de una columna.
- **Escritorio:** feed central, calendario lateral cuando haya espacio, navegación visible y administración con formularios y tablas adaptables.
- **Ambos:** controles táctiles cómodos, contraste suficiente, etiquetas de formulario, mensajes accesibles y modal manejable con teclado.

Las tablas administrativas podrán convertirse en tarjetas en pantallas pequeñas para evitar desplazamientos horizontales de toda la página.

## 13. Pruebas y documentación

Se realizarán pruebas manuales de:

- Navegación y página 404.
- Feed y detalle obtenidos de la API.
- Crear, editar y eliminar rutas; validaciones y errores HTTP.
- Calendario y filtrado por fecha.
- Cambio de rol ficticio y visibilidad de pantallas.
- Estados simulados de inscripción, ruta completa y usuario bloqueado.
- Estadísticas ficticias y distinción entre pendientes y realizadas.
- Diseño responsive en móvil y escritorio, y revisión de consola.
- Despliegue y conexión frontend/API.

Se mantendrá la organización en GitHub y Trello y la documentación requerida por el ejercicio en `docs/`: `agile.md`, `idea.md`, `projectmanagement.md`, `design.md`, `components.md`, `hooks.md`, `context.md`, `routing.md`, `forms.md`, `api.md`, `api-client.md` (o su contenido en `design.md`), `testing.md`, `deployment.md` y `retrospective.md`. El README incluirá el tablero y las URL del despliegue.

## 14. Decisiones y límites del MVP

- Solo existen los roles **usuario** y **administrador**; no hay socios, cuotas, costes ni pagos.
- Todos deberán registrarse en la aplicación definitiva; el MVP utiliza acceso ficticio.
- El inicio será un **feed de publicaciones**, con calendario de búsqueda por fecha.
- El CRUD de rutas, el feed y el detalle serán las operaciones conectadas a Express.
- El calendario filtrará los datos obtenidos de la API en el frontend.
- Las inscripciones con segunda confirmación, aforo, asistencia y bloqueo serán simulaciones sin persistencia real.
- Las estadísticas se calcularán con datos ficticios y las medallas serán opcionales.
- El frontend se diseñará para móvil y escritorio.
- La estructura de tipos y servicios facilitará la incorporación futura de PostgreSQL.

## 15. Estado del trabajo y siguientes tareas

**Base existente según la documentación anterior:** React con Vite y TypeScript, Tailwind CSS, React Router, estructura inicial de frontend, Express con TypeScript y endpoint de salud probado. La implementación concreta deberá comprobarse en el repositorio antes de marcar tareas como completadas.

**Pendiente para el nuevo alcance:** definir `Activity` y los contratos HTTP; implementar feed, detalle, calendario y CRUD; maquetar registro, acceso, perfil, mis rutas, estadísticas y administración; preparar usuarios y estados ficticios; probar responsive, API y despliegue; actualizar el resto de `docs/`.

El documento se revisará para reflejar las decisiones y el estado real del código conforme avance el proyecto.
