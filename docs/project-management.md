# Gestión del proyecto Sendeiros

## 1. Objetivo de la planificación

**Sendeiros** es una aplicación web para una asociación de senderismo. El trabajo se organiza para entregar una primera versión académica **antes del 31 de diciembre de 2026**, con un diseño responsive para escritorio y móvil y una parte funcional limitada a la consulta y gestión CRUD de actividades mediante React, TypeScript y Express.

La planificación busca mantener un tablero sencillo, con **15 tarjetas** que agrupan funcionalidades y contienen checklists de subtareas técnicas. No se desarrollará PostgreSQL en esta fase, pero se prepararán modelos y contratos que faciliten su incorporación posterior.

## 2. Metodología y herramientas

Se utilizará **Kanban** mediante **Trello** para visualizar el estado del trabajo y ajustar las prioridades según los avances. No se establecerán sprints formales de Scrum, ya que el plazo es corto y las tareas se gestionarán mediante un flujo continuo.

- **Trello:** tablero de tareas, checklists, etiquetas y fechas límite.
- **Git y GitHub:** control de versiones y repositorio del proyecto.
- **React, TypeScript, Vite, Tailwind CSS y React Router:** frontend.
- **Node.js, Express y TypeScript:** backend y API REST.
- **Vercel:** despliegue previsto del frontend y la API.
- **`docs/`:** documentación técnica, pruebas y reflexión final.

**Enlace al tablero Trello:** https://trello.com/b/FLduS9lG/sendeiros-desarrollo-fullstack


## 3. Estructura del tablero

Se mantendrán las cinco listas solicitadas en el ejercicio:

1. **Backlog:** tareas previstas, todavía no priorizadas para ejecución inmediata.
2. **To Do:** tareas preparadas para comenzar.
3. **In Progress:** tareas que se están desarrollando.
4. **Review:** tareas terminadas, pendientes de revisión o prueba.
5. **Done:** tareas comprobadas y finalizadas.

Cada tarjeta se moverá de una lista a otra según su estado. Las **fases** se identificarán con prefijos en el título, por ejemplo, `[F3] Implementar la API REST de actividades`. Las listas no representan fases, sino estados de trabajo.

### Etiquetas

| Etiqueta | Color propuesto | Uso |
| --- | --- | --- |
| Diseño | Morado | Diseño visual y arquitectura |
| Frontend | Azul | Componentes, páginas y navegación |
| Backend | Rojo | Express y endpoints REST |
| Datos | Amarillo | Modelos, contratos y datos ficticios |
| Integración | Naranja | Comunicación entre frontend y backend |
| Pruebas | Verde | Validaciones y comprobaciones |
| Documentación | Gris | Archivos de `docs/`, README y despliegue documentado |

Una tarjeta puede llevar varias etiquetas. Cada una contendrá un **checklist** para marcar las subtareas terminadas sin crear tarjetas adicionales.

## 4. Fases y calendario

| Fase | Objetivo | Tarjetas | Fecha límite |
| --- | --- | --- | --- |
| **F1** | Planificación y arquitectura | 01–03 | 22/12/2026 |
| **F2** | Base de la aplicación | 04–06 | 24/12/2026 |
| **F3** | Rutas y API REST | 07–10 | 27/12/2026 |
| **F4** | Funcionalidades de usuario | 11–12 | 28/12/2026 |
| **F5** | Administración | 13 | 29/12/2026 |
| **F6** | Pruebas, despliegue y documentación | 14–15 | 31/12/2026 |

Se fija el **29 de diciembre** como objetivo para finalizar nuevas funcionalidades. Los días **30 y 31** se reservan para correcciones, comprobaciones finales y entrega. Las pruebas básicas se realizan durante el desarrollo y el despliegue se verifica con llamadas GET desde producción.

### Tarjetas planificadas

| Tarjeta | Nombre | Etiquetas | Fecha límite |
| --- | --- | --- | --- |
| **F1-01** | Revisar planificación y documentación inicial | Diseño, Documentación | 22/12/2026 |
| **F1-02** | Definir modelos de datos y contratos API | Diseño, Datos, Backend | 22/12/2026 |
| **F1-03** | Revisar y preparar estructura del proyecto | Frontend, Backend | 22/12/2026 |
| **F2-04** | Diseñar layout y navegación responsive | Diseño, Frontend | 23/12/2026 |
| **F2-05** | Maquetar registro, inicio de sesión y perfil | Diseño, Frontend | 24/12/2026 |
| **F2-06** | Implementar Context API y usuarios de demostración | Frontend, Datos | 24/12/2026 |
| **F3-07** | Implementar API REST de actividades | Backend, Datos | 25/12/2026 |
| **F3-08** | Crear cliente HTTP y hooks de actividades | Frontend, Integración | 26/12/2026 |
| **F3-09** | Desarrollar feed y detalle de rutas | Diseño, Frontend, Integración | 27/12/2026 |
| **F3-10** | Implementar gestión CRUD de rutas | Frontend, Backend, Integración | 27/12/2026 |
| **F4-11** | Implementar calendario e inscripción simulada | Frontend, Datos | 28/12/2026 |
| **F4-12** | Maquetar Mis rutas y estadísticas personales | Frontend, Datos | 28/12/2026 |
| **F5-13** | Maquetar gestión de participantes y usuarios | Diseño, Frontend, Datos | 29/12/2026 |
| **F6-14** | Realizar pruebas y corregir errores | Pruebas, Frontend, Backend | 30/12/2026 |
| **F6-15** | Desplegar y completar documentación | Documentación, Integración, Pruebas | 31/12/2026 |

## 5. Subtareas de las tarjetas

Las siguientes checklists son la referencia para crear y revisar las tarjetas en Trello. Su estado real se actualizará en el tablero.

### F1. Planificación y arquitectura

**F1-01. Revisar planificación y documentación inicial**
- Revisar `docs/idea.md` y `docs/design.md` con el alcance reducido.
- Incluir el recorrido lineal/circular y las fotografías previstas.
- Documentar Agile, Scrum y Kanban en `docs/agile.md`.
- Configurar tablero, listas, etiquetas y fechas en Trello.
- Añadir enlace del tablero al README y documentar la planificación.

**F1-02. Definir modelos de datos y contratos API**
- Definir `Activity` con fecha, distancia, dificultad, `trailType`, aforo, imágenes y enlaces externos.
- Definir modelos futuros `User`, `Registration` y `Attendance`.
- Preparar datos ficticios coherentes.
- Definir endpoints, validaciones y contratos de respuesta.

**F1-03. Revisar y preparar estructura del proyecto**
- Comprobar React, TypeScript, Vite, Tailwind y React Router.
- Revisar carpetas del frontend y del backend Express.
- Comprobar el endpoint de salud y el arranque de ambos proyectos.
- Verificar Git, GitHub y la configuración básica del repositorio.

### F2. Base de la aplicación

**F2-04. Diseñar layout y navegación responsive**
- Definir estilos generales y componentes `Layout`, `Header` y navegación.
- Configurar páginas y rutas con React Router, incluida la 404.
- Adaptar navegación y estructura a móvil y escritorio.
- Documentar `docs/routing.md`.

**F2-05. Maquetar registro, inicio de sesión y perfil**
- Crear las tres pantallas.
- Construir campos reutilizables y formularios controlados.
- Añadir validaciones y mensajes visuales de demostración.
- Documentar `docs/forms.md`.

**F2-06. Implementar Context API y usuarios de demostración**
- Crear usuarios ficticios `user` y `admin`, activos o bloqueados.
- Implementar contexto, Provider y hook de acceso.
- Simular selección de usuario y navegación según rol.
- Documentar `docs/context.md`.

### F3. Rutas y API REST

**F3-07. Implementar API REST de actividades**
- Preparar actividades en memoria.
- Implementar routes, controllers y services.
- Implementar `GET` de listado y detalle y `POST`, `PATCH`, `DELETE`.
- Validar entradas y gestionar códigos de respuesta y errores.
- Documentar `docs/api.md`.

**F3-08. Crear cliente HTTP y hooks de actividades**
- Crear cliente `fetch` tipado y funciones CRUD.
- Implementar `useActivity` y efectos de carga.
- Gestionar estados loading, success y error.
- Aplicar `useCallback` cuando aporte utilidad y documentar hooks y capa de red.

**F3-09. Desarrollar feed y detalle de rutas**
- Crear publicaciones verticales con imágenes, datos clave y botones.
- Crear página de detalle con recorrido lineal/circular, plazas y enlaces externos.
- Conectar ambas páginas a la API.
- Adaptar feed y detalle a móvil y escritorio.

**F3-10. Implementar gestión CRUD de rutas**
- Crear panel de rutas y formulario reutilizable `ActivityForm`.
- Incluir campos y selección de fotografías estáticas existentes.
- Conectar crear, editar y eliminar a Express.
- Mostrar validaciones, confirmaciones y errores.
- Comprobar que los cambios se reflejan en el feed.

### F4. Funcionalidades de usuario

**F4-11. Implementar calendario e inscripción simulada**
- Crear calendario y filtro por fecha sobre rutas de la API.
- Simular estados inscrito, ruta completa y usuario bloqueado.
- Adaptar el calendario a móvil.

**F4-12. Maquetar Mis rutas y estadísticas personales**
- Mostrar rutas pendientes y realizadas ficticias.
- Calcular rutas realizadas y kilómetros anuales sobre datos de ejemplo.
- Mostrar estado activo/bloqueado.
- Adaptar la interfaz a móvil y escritorio.

### F5. Administración

**F5-13. Maquetar gestión de participantes y usuarios**
- Crear accesos desde el panel de administración.
- Mostrar listados ficticios de inscritos, plazas y asistencia.
- Simular bloqueo y desbloqueo manual de usuarios.
- Adaptar tablas y formularios a móvil.

### F6. Pruebas y entrega

**F6-14. Realizar pruebas y corregir errores**
- Comprobar navegación, formularios y 404.
- Probar endpoints, CRUD, carga y errores.
- Probar calendario, estados simulados y estadísticas.
- Revisar responsive y consola; corregir incidencias.
- Documentar `docs/testing.md`.

**F6-15. Desplegar y completar documentación**
- Desplegar frontend y API en Vercel y configurar variables de entorno.
- Verificar la comunicación en producción y documentar sus límites.
- Completar `docs/deployment.md`, README y enlaces.
- Revisar documentación técnica, uso de IA y `docs/retrospective.md`.
- Verificar el entregable final.

## 6. Seguimiento y criterio de finalización

Una tarjeta pasará a **Review** cuando su checklist esté completada y exista un resultado verificable (código, pantalla, prueba o documento). Se moverá a **Done** después de revisar su funcionamiento, comprobar que no introduce errores y actualizar la documentación relacionada.

Al finalizar cada jornada de trabajo se revisarán las tareas abiertas, las dependencias y los plazos. Si una tarea se retrasa, se priorizarán los requisitos obligatorios: **API REST, CRUD de rutas, navegación, hooks, Context API, formularios, responsive, pruebas, despliegue y documentación**. Las simulaciones podrán simplificarse sin presentarlas como funciones reales.

## 7. Dependencias y riesgos

- Los modelos y contratos de `Activity` deben quedar definidos antes de implementar el CRUD y el cliente HTTP.
- La API debe responder correctamente antes de integrar el feed y el detalle.
- El CRUD de actividades es la parte funcional prioritaria y necesita tiempo de pruebas.
- El plazo incluye días festivos y es ajustado: conviene evitar nuevas funcionalidades después del 29/12.
- El almacenamiento en memoria de Express no garantiza persistencia tras reinicios ni entre instancias de Vercel.
- Las inscripciones, asistencias, bloqueos y cuentas ficticias no ofrecen seguridad ni consistencia real; la segunda fase requerirá validaciones en el servidor y PostgreSQL.

## 8. Alcance excluido y evolución posterior

No se implementarán ahora base de datos PostgreSQL, registro y autenticación reales, inscripciones persistentes, control real de asistencia o bloqueos, subida de fotografías ni medallas. Se mantendrán modelos y pantallas preparados para su futura integración, sin añadir tarjetas obligatorias de segunda fase al tablero actual.

## 9. Entregable

El entregable previsto para el **31/12/2026** es un repositorio GitHub con Sendeiros, frontend React + TypeScript + Tailwind, backend/API Express, feed y detalle de actividades, CRUD conectado, interfaces complementarias de demostración, diseño responsive, pruebas manuales, despliegue en Vercel y documentación completa en `docs/`.



---

# Planificación de Sendeiros V2

## 1. Objetivo

La segunda versión de Sendeiros tiene como objetivo
incorporar persistencia de datos y autenticación real,
evolucionando la aplicación demostrativa desarrollada
en la primera versión.

Se mantendrá la arquitectura existente con React,
TypeScript y Express, incorporando PostgreSQL,
Prisma y almacenamiento externo de fotografías.

## 2. Organización del trabajo

El desarrollo continuará utilizando Kanban mediante
Trello, con las columnas:

- Backlog
- To Do
- In Progress
- Review
- Done

Se mantiene la planificación de la V1 como histórico
del proyecto.

Para la V2 se han definido cinco tarjetas que agrupan
las principales funcionalidades, con tres subtareas
cada una.

El desarrollo se realizará en la rama `develop-v2`,
manteniendo `main` como referencia de la V1.

## 3. Tarjetas planificadas

| Tarjeta | Funcionalidad |
|---------|---------------|
| V2-01 | Incorporar PostgreSQL y Prisma |
| V2-02 | Implementar autenticación y usuarios |
| V2-03 | Persistir inscripciones y asistencias |
| V2-04 | Implementar subida de fotografías |
| V2-05 | Pruebas, despliegue y documentación |

### V2-01. Incorporar PostgreSQL y Prisma

- Crear la base de datos en Neon y configurar Prisma.
- Definir los modelos y ejecutar las migraciones.
- Migrar el CRUD de actividades y comprobar la persistencia.

### V2-02. Implementar autenticación y usuarios

- Implementar registro, inicio y cierre de sesión.
- Persistir usuarios, roles y bloqueos.
- Proteger las rutas y operaciones administrativas.

### V2-03. Persistir inscripciones y asistencias

- Implementar inscripciones, cancelaciones y control de aforo.
- Persistir asistencias y actualizar estadísticas.
- Conectar las funcionalidades existentes con la API.

### V2-04. Implementar subida de fotografías

- Configurar Vercel Blob.
- Implementar subida y validación de fotografías.
- Guardar las URL y mostrar las imágenes.

### V2-05. Pruebas, despliegue y documentación

- Probar CRUD, autenticación, inscripciones y permisos.
- Desplegar en Vercel y comprobar la persistencia.
- Actualizar README y documentación técnica.

## Estrategia de ramas Git

El desarrollo de Sendeiros V2 utiliza ramas por funcionalidad.

- `main`: versión estable de la aplicación.
- `develop-v2`: integración de las funcionalidades de la V2.
- `v2-XX*`: desarrollo de cada tarjeta de Trello.

Cada funcionalidad se implementará en una rama creada
desde `develop-v2`.

Una vez desarrollada y probada, se integrará mediante
una Pull Request hacia `develop-v2`.

Cuando la V2 esté completamente probada, se podrá
fusionar `develop-v2` con `main`.


## 4. Seguimiento

Las tarjetas avanzarán por las columnas Kanban según
su estado de desarrollo.

Una tarea se considerará finalizada cuando su
funcionalidad esté implementada, probada y documentada.

No se establecen fechas límite inicialmente.
Las prioridades se ajustarán según los avances.

## 5. Estado inicial

- Rama de desarrollo: `develop-v2`.
- Planificación: creada.
- Implementación de persistencia: pendiente.
- Autenticación real: pendiente.
- Almacenamiento de fotografías: pendiente.

La primera tarea será configurar Neon PostgreSQL
y Prisma para incorporar persistencia al CRUD
de actividades.