# Gestión del proyecto Sendeiros

## 1. Metodología de trabajo

Para organizar el desarrollo de **Sendeiros**, un catálogo web de senderos de Galicia, he elegido **Kanban** y he creado un tablero en **Trello**.

Se trata de un proyecto individual y con un alcance limitado, por lo que prefiero organizar el trabajo mediante un flujo continuo de tareas en lugar de establecer sprints. Kanban me permite visualizar las actividades pendientes, las que estoy realizando y las que ya he completado.

La investigación sobre Agile, Scrum y Kanban está recogida en `docs/agile.md`.

## 2. Organización del tablero

El tablero se llama **Sendeiros | Desarrollo Fullstack** y contiene cinco listas:

| Lista | Finalidad |
| --- | --- |
| **Backlog** | Funcionalidades y tareas pendientes de comenzar. |
| **Ready** | Tareas preparadas y priorizadas para abordar próximamente. |
| **In Progress** | Trabajo que se está realizando. |
| **In Review** | Trabajo pendiente de comprobación o revisión. |
| **Done** | Tareas finalizadas y verificadas. |

Los nombres `Ready` e `In Review` equivalen a las columnas `Todo` y `Review` propuestas en el enunciado.

## 3. Organización de las tareas

He creado tarjetas para las actividades de configuración, documentación, arquitectura, backend, frontend, integración, pruebas y despliegue.

En la planificación inicial, el tablero incluye:

- **9 tarjetas en Done**, correspondientes a la preparación del entorno, la prueba inicial de Express y la documentación de la idea y las metodologías ágiles.
- **4 tarjetas en Ready**, para definir la arquitectura, el modelo de datos `Trail`, los endpoints REST y la navegación.
- **17 tarjetas en Backlog**, con las funcionalidades y tareas posteriores de desarrollo, integración y finalización.

Además, he añadido una tarjeta para **configurar y documentar la gestión del proyecto en Trello**, con una checklist que incluye la redacción de este documento y la incorporación del enlace del tablero al README.

Las tarjetas de Ready contienen checklists de subtareas técnicas. Por ejemplo, la página de detalle de un sendero utilizará la URL `/trail/:id` y un hook personalizado `useTrail` para consultar los datos de la API.

## 4. Seguimiento del trabajo

El procedimiento previsto para gestionar las tareas es el siguiente:

1. Seleccionar del **Backlog** las tareas prioritarias y prepararlas en **Ready**.
2. Mover una tarjeta a **In Progress** cuando comience su desarrollo.
3. Marcar las subtareas completadas en su checklist.
4. Pasar la tarjeta a **In Review** para comprobar su funcionamiento, sus tipos y, cuando corresponda, su documentación.
5. Moverla a **Done** únicamente cuando esté terminada y revisada.

Intentaré evitar tener muchas tareas simultáneamente en **In Progress**, para poder finalizar y comprobar cada funcionalidad antes de comenzar otra.

## 5. Planificación y fechas de entrega

La fecha objetivo de finalización del proyecto es el **31 de diciembre de 2026**. He organizado las fechas teniendo en cuenta los días festivos.

| Fecha límite | Tareas previstas |
| --- | --- |
| **18/12/2026** | Definir arquitectura de Sendeiros y modelo de datos `Trail`. |
| **21/12/2026** | Diseñar endpoints REST y configurar navegación con React Router. |
| **23/12/2026** | Implementar CRUD de senderos, validación y errores HTTP; documentar la API. |
| **28/12/2026** | Crear `TrailCard`, catálogo, búsqueda, filtros, `TrailDetail`, `useTrail`, favoritos y formularios. |
| **29/12/2026** | Crear cliente Fetch tipado y gestionar estados de carga y error. |
| **31/12/2026** | Realizar pruebas funcionales y responsive, desplegar, completar documentación, README y retrospectiva. |

Estas fechas son **objetivos de planificación**, no funcionalidades ya implementadas. Aunque las pruebas y la documentación final tienen como fecha límite el 31 de diciembre, procuraré realizarlas progresivamente para reducir el trabajo acumulado al final.

## 6. Herramientas utilizadas

- **Trello:** planificación visual, checklists, prioridades y seguimiento del estado de las tareas.
- **Git y GitHub:** control de versiones y repositorio del código fuente.
- **GitHub Desktop y Visual Studio Code:** gestión del repositorio y desarrollo del proyecto.
- **Markdown en `docs/`:** documentación técnica y seguimiento de las decisiones del proyecto.

## 7. Relación entre Trello y la documentación

Las tarjetas de Trello sirven para controlar qué hay que hacer y en qué estado se encuentra cada tarea. Los documentos de `docs/` explican las decisiones, la implementación y las comprobaciones realizadas.

Por ejemplo, una tarjeta sobre la API puede enlazarse con `docs/api.md`, y una tarjeta sobre navegación con `docs/routing.md`. De esta forma, la planificación y la documentación se complementan sin duplicar todo su contenido.

## 8. Enlace al tablero

El seguimiento de las tareas, checklist y fechas de entrega se realiza en Trello.

https://trello.com/b/FLduS9lG/sendeiros-desarrollo-fullstack


## 9. Conclusión

La organización mediante Kanban me permite dividir Sendeiros en tareas pequeñas, establecer fechas realistas y comprobar el avance del proyecto. El tablero se actualizará conforme se desarrollen las funcionalidades, manteniendo una separación clara entre el trabajo planificado y el trabajo terminado.
