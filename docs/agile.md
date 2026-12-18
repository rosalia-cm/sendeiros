# Metodologías de desarrollo: Agile, Scrum y Kanban

## 1. ¿Qué es Agile?

Agile es una forma de abordar el desarrollo de software basada en la entrega progresiva de valor, la colaboración y la adaptación a los cambios. En lugar de intentar definir todos los detalles del producto desde el principio, se trabaja en pequeñas partes que se pueden revisar y mejorar.

Su objetivo es conseguir que el producto responda a las necesidades reales de los usuarios, detectar problemas pronto y evitar dedicar demasiado tiempo a funcionalidades que quizá no sean necesarias.

En **Sendeiros**, por ejemplo, podemos empezar con un catálogo de senderos y añadir después los filtros, los favoritos y los formularios de gestión. Cada funcionalidad se comprueba antes de avanzar.

## 2. ¿Qué es Scrum?

Scrum es un marco de trabajo ágil que organiza el desarrollo en periodos cortos llamados **sprints**. Durante cada sprint, el equipo se centra en un objetivo y al terminar revisa lo conseguido para decidir cómo mejorar.

### Conceptos principales

- **Product Owner:** se ocupa de maximizar el valor del producto y ordenar las prioridades del trabajo.
- **Scrum Master:** ayuda a que el equipo comprenda y aplique Scrum y a eliminar obstáculos para el trabajo.
- **Developers (equipo de desarrollo):** crean el incremento del producto durante el sprint.
- **Product Backlog:** lista ordenada de lo que podría necesitar el producto.
- **Sprint Backlog:** objetivo del sprint y trabajo seleccionado para alcanzarlo.
- **Sprint:** periodo de trabajo de duración fija, de un mes o menos.
- **Daily Scrum:** reunión diaria de 15 minutos para ajustar el plan para la consecución del objetivo del sprint.
- **Sprint Review:** revisión del resultado con las personas interesadas para adaptar las siguientes prioridades.
- **Sprint Retrospective:** reflexión del equipo sobre cómo mejorar su forma de trabajar.


### Ejemplo aplicado a Sendeiros

En un primer sprint se podría preparar el catálogo y la consulta de senderos desde la API. En otro, incorporar los favoritos y los filtros. Al final de cada sprint se revisaría si lo desarrollado funciona y qué conviene hacer a continuación.

## 3. ¿Qué es Kanban?

Kanban es un método de gestión visual del trabajo. Las tareas se representan mediante tarjetas que avanzan por columnas según su estado. Permite conocer qué está pendiente, qué se está haciendo y qué se ha terminado.

Un tablero sencillo puede incluir:

- **Backlog:** tareas identificadas, todavía sin priorizar para su ejecución inmediata.
- **Ready:** tareas preparadas para comenzar.
- **In Progress:** tareas en desarrollo.
- **In Review:** tareas pendientes de comprobación.
- **Done:** tareas terminadas y revisadas.

Una práctica importante es **limitar el trabajo en curso** para evitar empezar muchas tareas a la vez sin finalizar ninguna. Kanban favorece un flujo continuo, sin necesidad de organizar el trabajo en sprints obligatorios.

### Ejemplo aplicado a Sendeiros

Podemos crear una tarjeta «Implementar el listado de senderos» y dividirla en subtareas: definir el tipo `Trail`, crear el endpoint GET, preparar el cliente Fetch y mostrar las tarjetas en React. La tarjeta avanzará por el tablero a medida que se complete y compruebe el trabajo.

## 4. Diferencias entre Scrum y Kanban

| Aspecto | Scrum | Kanban |
| --- | --- | --- |
| Organización | Trabajo en sprints | Flujo continuo de tareas |
| Planificación | Se selecciona trabajo para cada sprint | Se prioriza y se incorpora trabajo según la capacidad disponible |
| Roles | Define responsabilidades específicas dentro del Scrum Team | No exige roles propios |
| Seguimiento | Objetivo del sprint y revisión del incremento | Visualización del flujo y del trabajo en curso |
| Cambios | Se negocian sin poner en riesgo el objetivo del sprint | Pueden incorporarse según las políticas y capacidad del tablero |
| Uso habitual | Equipos que pueden trabajar con objetivos por iteración | Equipos o personas que necesitan visualizar y gestionar tareas continuas |

Ambos enfoques pueden combinarse con prácticas ágiles y buscan mejorar la entrega de valor. No son métodos incompatibles.

## 5. ¿Cuándo utilizar cada uno?

**Scrum** puede resultar adecuado cuando un equipo desarrolla un producto de forma colaborativa, puede fijar objetivos para periodos cortos y necesita revisar regularmente el resultado con otras personas.

**Kanban** puede ser más práctico cuando las tareas tienen tamaños diferentes, las prioridades pueden cambiar o se trabaja individualmente y se necesita una visión clara del progreso sin establecer sprints.

La elección depende del tipo de proyecto, del equipo y de cómo se organiza el trabajo, no de que una metodología sea siempre mejor que otra.

## 6. Metodología elegida para Sendeiros

Para este ejercicio se propone utilizar **Kanban mediante Trello**, porque Sendeiros es un proyecto individual y de alcance reducido. Permitirá organizar las tareas de configuración, frontend, backend, pruebas, documentación y despliegue, sin añadir ceremonias innecesarias.

Se utilizarán las columnas **Backlog, Ready, In Progress, In Review y Done**. Cada funcionalidad se dividirá en subtareas técnicas. Se intentará mantener pocas tareas simultáneamente en **In Progress** y pasar cada tarjeta a **Done** solo después de comprobar el resultado.

Por ejemplo, una tarea como «Crear página de detalle» incluirá la navegación a `/trail/:id`, la consulta de datos mediante un hook y la comprobación de los estados de carga y error.

Esta elección es una **decisión de planificación**. La creación y el seguimiento del tablero se documentarán por separado en `docs/projectmanagement.md`.

## 7. Fuentes de consulta

- [Manifiesto por el Desarrollo Ágil de Software](https://agilemanifesto.org/iso/es/manifesto.html).
- [Scrum Guide, edición de 2020](https://scrumguides.org/scrum-guide.html).
- [Kanban Guide](https://kanbanguides.org/).

Las explicaciones y los ejemplos están redactados para el contexto académico de Sendeiros.
