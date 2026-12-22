# Sendeiros: aplicación web para una asociación de senderismo

## 1. Descripción del proyecto

**Sendeiros** es una aplicación web para publicar y organizar actividades de una asociación de senderismo en Galicia. Las rutas programadas se presentan en la página de inicio como un **feed de publicaciones**, similar al de una red social, con fotografías e información breve. Los usuarios registrados pueden consultar detalles, solicitar una inscripción y seguir su actividad personal. El administrador publica rutas y supervisa las plazas y los participantes.

El proyecto se desarrolla para el **Ejercicio 5: Integración y despliegue de tu propia idea con React**. La primera versión académica mostrará la experiencia completa con pantallas responsive y datos de demostración, pero limitará la funcionalidad conectada al backend para cumplir los requisitos del ejercicio. La persistencia en PostgreSQL y los procesos reales de registro e inscripción se incorporarán en una segunda fase.

## 2. Problema que intenta resolver

La organización de rutas suele requerir comunicar fechas, lugares, características del recorrido y disponibilidad de plazas, además de llevar el control de los participantes. Sendeiros busca reunir esta información en una aplicación accesible desde móvil y escritorio. También permitirá a cada participante revisar sus rutas pendientes y realizadas, y a la asociación conocer quién se ha inscrito y quién ha asistido.

## 3. Usuarios objetivo y roles

La aplicación definitiva requerirá **registro e inicio de sesión** para acceder a las rutas. Solo habrá dos roles:

- **Usuario:** consulta el feed y el calendario, ve los detalles de las rutas, se inscribe con una segunda confirmación, consulta sus rutas pendientes y realizadas, estadísticas anuales, estado activo/bloqueado y perfil.
- **Administrador:** dispone también de las funciones de usuario y, además, crea, edita y elimina publicaciones, define el aforo de cada ruta, consulta el número y listado de inscritos, registra asistencia y puede bloquear o desbloquear usuarios.

En la primera entrega, el acceso y los roles se **simularán con cuentas ficticias**. No se implementarán registro de cuentas, contraseñas ni autorización real hasta contar con una solución de autenticación segura.

## 4. Funcionalidades previstas

### 4.1. Feed de publicaciones

La página principal mostrará publicaciones verticales. Cada publicación incluirá fotografía, título, fecha, ubicación, distancia, dificultad, descripción breve y botones **«Ver detalles»** e **«Inscribirse»**. En la misma pantalla habrá un **calendario para buscar rutas por fecha**.

### 4.2. Detalle de ruta

La página de detalle ampliará la descripción, horario, punto de encuentro, recorrido, distancia, tipo, dificultad y plazas. Podrá incluir enlaces externos a mapas, Wikiloc, Strava o previsión meteorológica, sin integrar esos servicios mediante API.

### 4.3. Inscripción y aforo

Al pulsar «Inscribirse», se pedirá una **segunda confirmación** antes de registrar la solicitud. Una persona no podrá apuntarse dos veces a la misma actividad. Cada ruta tendrá un **máximo de plazas definido por el administrador**. Al agotarse, se mostrará **«Ruta completa»** y se deshabilitará la inscripción.

Si el usuario está bloqueado, al intentar inscribirse verá un mensaje explicativo y no podrá completar la acción. El bloqueo no impedirá consultar publicaciones ni su historial.

### 4.4. Área personal

- **Mis rutas:** actividades pendientes y realizadas, con fecha, lugar, distancia y estado.
- **Estadísticas:** número de rutas realizadas y kilómetros recorridos durante el año; indicador visible **«Activo»** o **«Bloqueado»**.
- **Perfil:** consulta y futura edición de datos personales.

Las rutas se considerarán realizadas a efectos estadísticos cuando conste la asistencia, no simplemente por haber pasado la fecha.

### 4.5. Administración

- Crear, editar y eliminar publicaciones de rutas.
- Establecer el máximo de participantes.
- Consultar inscritos y plazas disponibles.
- Marcar asistencia o ausencia.
- Bloquear o desbloquear manualmente a usuarios que no hayan asistido a actividades.

No se aplicarán bloqueos automáticos por un número determinado de ausencias en esta versión.

## 5. Alcance de la primera versión académica (MVP)

**Funcionalidades implementadas y conectadas a Express:**

- Obtener publicaciones para el feed desde la API REST.
- Obtener el detalle de una ruta desde la API.
- **CRUD de rutas:** crear, consultar, editar y eliminar publicaciones desde el área de administración, con validación de formularios y respuestas HTTP adecuadas.

**Funcionalidades de interfaz y demostración:**

- Navegación completa con React Router y página 404.
- Registro e inicio de sesión maquetados, con selector de usuarios ficticios para simular el acceso y los dos roles.
- Calendario funcional como filtro de fecha sobre las rutas cargadas.
- Modal de confirmación de inscripción y estados de «Inscrito», «Ruta completa» y «Usuario bloqueado» **simulados con datos de ejemplo**; no habrá inscripciones reales ni garantía de plazas entre usuarios.
- «Mis rutas», estadísticas anuales y estado activo/bloqueado con datos de demostración.
- Perfil maquetado.
- Listado de inscritos, control de asistencia y bloqueo/desbloqueo en administración maquetados o simulados, sin persistencia real.
- Componentes reutilizables, hooks, Context API, formularios controlados, estados de carga/éxito/error y diseño responsive.

**Límite importante:** las inscripciones, asistencias, bloqueos y cuentas no se guardarán de forma duradera. No se presentarán como operaciones reales de una asociación. El CRUD de rutas utilizará datos temporales en memoria del backend y podrá perder cambios al reiniciarse.

## 6. Funcionalidades opcionales

- **Medallas por hitos de kilómetros recorridos**, calculadas a partir de rutas realizadas y asistencia confirmada.
- Pequeñas animaciones y mejoras de presentación, siempre después de cumplir el ejercicio.

## 7. Pantallas previstas

| Pantalla | Objetivo | Primera fase |
| --- | --- | --- |
| Registro | Crear una cuenta | Maquetada |
| Inicio de sesión | Acceder a la aplicación | Acceso simulado por rol |
| Inicio / feed | Ver publicaciones y calendario | Publicaciones desde API; filtro por fecha |
| Detalle de ruta | Ver información ampliada y enlaces externos | Datos desde API |
| Confirmación de inscripción | Confirmar, cancelar o mostrar impedimentos | Modal simulado |
| Mis rutas | Pendientes y realizadas | Datos ficticios |
| Estadísticas | Rutas, kilómetros anuales y estado de usuario | Datos ficticios |
| Perfil | Consultar y editar datos personales | Maquetada |
| Panel de administración | Acceso a herramientas | Navegable |
| Gestión de rutas | Publicar, editar y eliminar rutas | CRUD con API |
| Inscritos y asistencia | Consultar participantes y registrar asistencia | Maquetada/simulada |
| Gestión de usuarios | Ver estado y bloquear/desbloquear | Maquetada/simulada |
| Página 404 | Ruta de navegación inexistente | Funcional |

## 8. Tecnologías y organización

- **Frontend:** React, TypeScript, Vite, Tailwind CSS y React Router.
- **Backend:** Node.js, Express y TypeScript con API REST por capas (`routes`, `controllers`, `services`).
- **Comunicación:** `fetch` mediante cliente HTTP tipado; carga, éxito y error visibles en la interfaz.
- **Estado:** hooks de React y Context API para compartir el usuario ficticio y su rol.
- **Datos:** rutas de ejemplo en memoria en Express; datos ficticios de usuarios e inscripciones para las pantallas no conectadas.
- **Imágenes:** archivos estáticos del proyecto; sin subida de archivos.
- **Persistencia:** sin base de datos en la primera fase; PostgreSQL previsto para la segunda.
- **Organización y entrega:** GitHub, Trello, documentación en `docs/` y despliegue en Vercel, verificando la conexión entre frontend y API.

El diseño será **mobile-first**, adaptado a móvil y escritorio: feed de una columna, calendario accesible en ambos tamaños y formularios y paneles administrativos responsivos.

## 9. Mejoras futuras: segunda fase con PostgreSQL

- Registro e inicio de sesión reales con contraseñas protegidas y sesiones seguras.
- Autorización de operaciones administrativas comprobada en el backend.
- Persistencia de usuarios, rutas, inscripciones, asistencia y bloqueos.
- Inscripciones reales con comprobación en servidor de usuario activo, ausencia de duplicados y plazas disponibles, evitando sobreocupación incluso con solicitudes simultáneas.
- Cálculo de estadísticas desde asistencias confirmadas y posible sistema de medallas.
- Edición real de perfil y gestión de fotografías si se considera necesaria.

El modelo se diseñará desde el principio con entidades separadas `User`, `Activity`, `Registration` y `Attendance`, para facilitar la futura incorporación de PostgreSQL sin rehacer el frontend.

## 10. Objetivo del entregable

Publicar una primera versión académica de Sendeiros que muestre una aplicación coherente para una asociación de senderismo y demuestre React, TypeScript, Tailwind, componentes reutilizables, hooks, Context API, navegación, formularios, API REST, CRUD, pruebas manuales, documentación y despliegue. La diferencia entre **funciones conectadas** y **simulaciones de interfaz** quedará claramente documentada.
