# Retrospectiva del proyecto Sendeiros

## 1. Introducción

En este proyecto he desarrollado **Sendeiros**, una aplicación web para una comunidad de senderismo en Galicia. El objetivo del ejercicio era integrar un frontend con React, TypeScript y Tailwind CSS con un backend y una API REST, organizar el trabajo y documentar el proceso completo hasta su despliegue.

La idea evolucionó durante el desarrollo. Inicialmente planteé un catálogo de senderos, pero decidí orientarlo hacia una aplicación para una asociación que organiza actividades. Esto permitió dar más sentido al feed de publicaciones, el calendario, las inscripciones, el perfil y la administración. Para mantener el alcance controlado, diferencié las operaciones reales sobre actividades de las funcionalidades simuladas.

## 2. Qué he aprendido

### 2.1. Organización y arquitectura

He trabajado con un único repositorio que contiene dos aplicaciones independientes: el frontend en la raíz y el backend en `server/`. Esta separación me ha ayudado a entender por qué cada parte necesita sus propias dependencias, scripts y configuración.

En React he organizado el código en páginas, componentes reutilizables, tipos, hooks, contextos y funciones de acceso a la API. En Express he aplicado una estructura por capas, separando rutas, controladores, servicios y validación. He comprobado que esta organización facilita localizar responsabilidades y realizar cambios sin modificar toda la aplicación.

También he aprendido a distinguir entre una **actividad organizada** (`Activity`) y las características de su **sendero** (`trailType`, `trailDescription`), reservando el término `Route` para navegación y endpoints HTTP.

### 2.2. React, TypeScript y gestión del estado

He utilizado componentes con propiedades tipadas, formularios controlados, estados de carga y error, hooks de React y Context API. Una parte importante del aprendizaje ha sido decidir **qué estado debe ser local y qué estado necesita compartirse**.

Por ejemplo, `DemoUserProvider` comparte el usuario seleccionado y los bloqueos simulados, mientras que `RegistrationProvider` comparte las inscripciones y el cálculo de plazas disponibles. En cambio, el registro de asistencias quedó como estado local de la gestión de participantes porque decidí posponer su integración con las estadísticas hasta incorporar una base de datos.

El uso de TypeScript me ha ayudado a definir contratos claros para `Activity`, `User`, `Registration` y `Attendance`, y a detectar incompatibilidades antes de ejecutar la aplicación.

### 2.3. Integración entre frontend, API y backend

Uno de los objetivos principales era que React dejara de depender únicamente de datos definidos en el navegador. Para ello implementé un cliente HTTP tipado con Fetch y funciones para consultar, crear, editar y eliminar actividades mediante la API REST de Express.

El flujo que he trabajado es: **interacción del usuario → componente o hook de React → cliente HTTP → endpoint de Express → servicio → respuesta JSON → actualización de la interfaz**.

He comprobado la importancia de gestionar correctamente las respuestas HTTP, los errores, los reintentos y las validaciones tanto en el formulario como en el backend. El CRUD de actividades funciona en local, aunque sus datos todavía se almacenan en memoria.

### 2.4. Navegación y experiencia de usuario

He utilizado React Router para diferenciar la landing pública, el contenido de la comunidad y la administración. Finalmente elegí una navegación similar a la de una red social: sin usuario seleccionado se muestra una presentación con acceso y registro; al entrar en modo demostración se accede al feed.

También he incorporado un calendario mensual con React DayPicker, una página «Mis rutas» y estadísticas de inscripciones dentro del perfil. Esta evolución me ha enseñado que el diseño de la navegación debe responder al uso real de la aplicación y que no siempre conviene mantener la primera propuesta.

## 3. Principales dificultades y soluciones

### 3.1. Despliegue del backend en Vercel

El problema técnico más significativo apareció al desplegar Express. Aunque `npm run build` y `npm run typecheck` funcionaban en local, la compilación en Vercel fallaba con el error `TS2688`, porque TypeScript no encontraba las definiciones de tipos de Node.js.

Comprobé que `@types/node` estaba instalado también en Vercel y que el problema no se resolvía simplemente forzando la instalación de dependencias de desarrollo. Finalmente añadí `"typeRoots": ["./node_modules/@types"]` a `server/tsconfig.json`, lo que permitió resolver la compilación en ese entorno.

Esta incidencia me enseñó a **leer los logs, comprobar hipótesis y no asumir que un error de compilación implica necesariamente una dependencia ausente**.

### 3.2. Comunicación entre frontend y backend

Una vez desplegada la API, tuve que configurar la comunicación entre dos proyectos de Vercel. Utilicé `VITE_API_URL` para indicar al frontend la dirección del backend y `CORS_ORIGIN` para permitir las solicitudes desde el dominio del frontend.

En desarrollo local utilizo el proxy de Vite para enviar las peticiones `/api` a Express. Entender la diferencia entre el proxy local y CORS en producción ha sido uno de los aprendizajes más útiles de la integración.

Verifiqué el endpoint de salud, el listado de actividades y una petición GET desde el navegador con respuesta HTTP `200`.

### 3.3. Validación de formularios

Durante las pruebas detecté que, al introducir un enlace externo inválido, el formulario no guardaba la actividad, pero tampoco explicaba el motivo. Revisé la validación y la presentación de errores para mostrar un mensaje visible al usuario.

Esta corrección me recordó que **impedir una operación incorrecta no es suficiente: la interfaz debe comunicar qué sucede y cómo corregirlo**.

### 3.4. Adaptación responsive del calendario

En la revisión a 320 px observé que el calendario y el bloque de actividades del día quedaban cortados. Ajusté los contenedores de `ActivityCalendar.tsx` y los estilos de React DayPicker en `index.css`, reduciendo el espacio interior y el tamaño de las celdas en móvil.

Después comprobé que la cuadrícula ocupaba 224 px dentro de una tarjeta de 288 px y que las actividades se mostraban completas. Esta prueba puso de manifiesto la importancia de comprobar las pantallas pequeñas y no limitarse a la vista de escritorio.

### 3.5. Advertencias de lint y pureza de React

Oxlint detectó código JSX inaccesible en el formulario y advertencias por utilizar `new Date()` durante el renderizado. Una primera corrección mediante `useEffect` introdujo nuevas advertencias y errores relacionados con las reglas de hooks. Revisé el enfoque y opté por una solución más sencilla para esta versión demostrativa.

El resultado final fue **0 errores y 0 advertencias** en Oxlint, además de una compilación correcta del frontend. Aprendí que una solución que elimina una advertencia puede introducir otros problemas y que es necesario volver a comprobar el código después de cada cambio.

## 4. Cómo he utilizado la inteligencia artificial

He utilizado asistentes de IA, tanto en el entorno de desarrollo como durante la planificación y revisión del proyecto, como **herramientas de apoyo** para:

- Descomponer funcionalidades en tareas y proponer una secuencia de implementación.
- Comprender archivos de configuración, tipos, hooks, contextos y componentes.
- Plantear ejemplos de código para el CRUD, el calendario, las inscripciones y la administración.
- Analizar mensajes de error de npm, TypeScript, Oxlint y Vercel.
- Comparar alternativas de arquitectura y despliegue.
- Revisar la documentación y mantenerla alineada con la evolución del proyecto.

No he considerado las respuestas de IA como definitivas. He contrastado las propuestas con la estructura real de Sendeiros, las he adaptado y he comprobado su funcionamiento mediante pruebas, compilación y revisión de errores. Un ejemplo fue el despliegue del backend: algunas soluciones iniciales no resolvieron el problema y fue necesario continuar investigando hasta encontrar una configuración que funcionara.

El uso de IA me ha resultado especialmente útil para **entender el motivo de los cambios**, no solo para obtener fragmentos de código. También he tomado decisiones propias sobre el alcance, como simplificar la landing, integrar las estadísticas en el perfil y posponer funciones que dependían de una base de datos.

## 5. Pruebas y resultados

Realicé pruebas manuales de acceso y navegación, actividades y formularios, calendario e inscripciones, administración y perfil. Los bloques funcionales revisados se completaron satisfactoriamente.

También revisé la adaptación responsive y corregí la incidencia del calendario a 320 px. En la comprobación final, Oxlint terminó sin errores ni advertencias, la compilación de producción con TypeScript y Vite fue correcta y no observé errores en la consola del navegador durante la navegación revisada.

Los casos de prueba y sus resultados están recogidos en `docs/testing.md`; el proceso de publicación y las incidencias de Vercel, en `docs/deployment.md`.

## 6. Limitaciones y mejoras futuras

La versión actual es una **demostración académica**, no una aplicación lista para gestionar una asociación real:

- Las actividades se guardan en memoria en Express, por lo que no tienen persistencia garantizada.
- El acceso mediante usuarios de demostración no constituye autenticación real.
- Las inscripciones, los bloqueos y las asistencias son simulados.
- Las restricciones de navegación del frontend no protegen los endpoints administrativos del backend.
- Las estadísticas de actividades realizadas y kilómetros recorridos quedan pendientes hasta disponer de asistencias persistentes.

Como siguiente evolución, me planteo incorporar **PostgreSQL**, posiblemente alojado en Neon, y utilizar **Prisma** para gestionar los datos desde Express. También podría estudiar Vercel Blob para almacenar fotografías subidas desde la administración. Estas herramientas se han valorado, pero **no forman parte de la implementación entregada**.

La incorporación de persistencia debería ir acompañada de autenticación y autorización reales, especialmente antes de permitir modificaciones administrativas sobre datos de usuarios.

## 7. Valoración final

El proyecto me ha permitido conectar conocimientos que antes trabajaba por separado: componentes y estado en React, tipos en TypeScript, peticiones HTTP, API REST en Express, configuración de entornos, GitHub y despliegue en Vercel.

El resultado principal no es solo una interfaz funcional, sino una estructura fullstack en la que el frontend consulta y modifica actividades a través de una API. Al mismo tiempo, he aprendido a reconocer los límites de una simulación y a documentarlos con claridad.

La evolución desde un catálogo inicial hacia una comunidad de senderismo también me ha ayudado a practicar la toma de decisiones: priorizar funcionalidades, reutilizar código, revisar el diseño según las necesidades y aplazar mejoras que aumentarían demasiado el alcance. Considero que la primera versión de Sendeiros constituye una base útil para continuar desarrollando el proyecto en una fase posterior con datos persistentes y seguridad real.
