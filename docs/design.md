# Diseño y arquitectura de Sendeiros

## 1. Objetivo y alcance

**Sendeiros** es una aplicación fullstack para consultar y organizar un catálogo de senderos de Galicia. Esta primera versión académica permite visualizar fichas de senderos, buscar y filtrar, guardar favoritos y realizar operaciones CRUD sobre el catálogo.

El diseño prioriza una arquitectura sencilla y comprensible, con separación entre frontend y backend, comunicación HTTP y datos tipados. **No se implementarán autenticación, roles, inscripciones, comentarios, pagos ni base de datos** en esta versión.

Este documento describe la **arquitectura prevista**. No implica que todos los componentes o endpoints estén ya implementados.

## 2. Arquitectura general

Se utiliza un único repositorio con dos proyectos:

- **Frontend:** React, TypeScript, Vite, Tailwind CSS y React Router. Se encarga de presentar los senderos, gestionar la interacción y consumir la API.
- **Backend:** Node.js, Express y TypeScript. Expone una API REST, valida las peticiones y administra los datos del catálogo en memoria.
- **Comunicación:** Fetch realiza peticiones HTTP; Express devuelve respuestas JSON con códigos de estado adecuados.

### Flujo de datos

```text
Usuario
   |
   v
React (páginas y componentes)
   |
   v
Hooks / cliente Fetch tipado
   |
   | Petición HTTP /api/v1/trails...
   v
Express: routes -> controllers -> services -> data (memoria)
   |
   | Respuesta HTTP con JSON
   v
Cliente Fetch -> estado React -> interfaz actualizada
```

Ejemplo: al abrir el catálogo, React solicitará `GET /api/v1/trails`; Express consultará los datos en memoria y devolverá un array JSON que React mostrará mediante tarjetas reutilizables.

## 3. Organización del frontend

La estructura prevista es:

```text
src/
├── api/             # Cliente Fetch y funciones de acceso a la API
├── components/      # Componentes reutilizables
├── context/         # Contexto y Provider de favoritos
├── hooks/           # Hooks personalizados
├── pages/           # Páginas de React Router
├── types/           # Tipos e interfaces TypeScript
├── utils/           # Funciones auxiliares
├── App.tsx          # Configuración general de la aplicación
├── main.tsx         # Punto de entrada
└── index.css        # Tailwind CSS
```

### Páginas y navegación previstas

| URL | Página | Responsabilidad |
| --- | --- | --- |
| `/` | `Trails` | Catálogo principal, búsqueda y filtros. |
| `/trail/:id` | `TrailDetail` | Detalle de un sendero obtenido por identificador. |
| `/favorites` | `Favorites` | Senderos marcados como favoritos. |
| `/manage` | `ManageTrails` | Formularios para crear, editar y eliminar senderos. |
| `*` | `NotFound` | Página 404 para rutas no reconocidas. |

No se creará una página `Home` independiente: la URL `/` mostrará directamente el catálogo.

### Componentes reutilizables

| Componente | Responsabilidad |
| --- | --- |
| `Layout` | Estructura común de las páginas. |
| `Header` | Identidad de Sendeiros y navegación principal. |
| `TrailCard` | Tarjeta con imagen, nombre, distancia, dificultad y acceso al detalle o favoritos. |
| `TrailList` | Presentación de un conjunto de tarjetas. |
| `TrailFilters` | Buscador y filtro por dificultad. |
| `TrailForm` | Formulario reutilizable para crear y editar senderos. |

Los componentes recibirán datos mediante **props tipadas**. Las páginas coordinarán las peticiones y la interacción; los componentes de presentación evitarán duplicar lógica.

## 4. Gestión del estado

Se distinguirán tres clases de estado:

| Estado | Mecanismo | Uso |
| --- | --- | --- |
| Local | `useState` | Campos de formularios, búsqueda, filtros y mensajes. |
| Derivado | `useMemo` | Calcular el listado filtrado a partir de senderos y criterios. |
| Compartido | Context API + Provider | Lista de identificadores favoritos y acciones para modificarlos. |

Además:

- `useEffect` se utilizará para consultar datos de la API y sincronizar los favoritos con LocalStorage.
- `useCallback` podrá estabilizar funciones compartidas entre componentes cuando aporte utilidad.
- El hook personalizado **`useTrail(id)`**, utilizado en `TrailDetail`, encapsulará la petición de un sendero y los estados de carga, datos y error.
- `useParams` de React Router obtendrá el identificador de la URL `/trail/:id`.
- El catálogo podrá utilizar otro hook de consulta si resulta conveniente, sin que sea obligatorio para el MVP.

## 5. Organización del backend

La estructura prevista del backend es:

```text
server/
├── src/
│   ├── routes/        # Endpoints y métodos HTTP
│   ├── controllers/   # Entrada de peticiones y construcción de respuestas
│   ├── services/      # Lógica de negocio y operaciones CRUD
│   ├── config/        # Configuración del servidor
│   ├── data/          # Senderos de ejemplo en memoria
│   ├── app.ts         # Configuración de Express
│   └── index.ts       # Arranque del servidor
├── package.json
└── tsconfig.json
```

### Responsabilidades de las capas

1. **Routes:** asocian cada URL y verbo HTTP con el controlador correspondiente.
2. **Controllers:** reciben parámetros y cuerpos de petición, coordinan la validación y transforman resultados o errores en respuestas HTTP.
3. **Services:** aplican las reglas de negocio, buscan senderos y ejecutan operaciones CRUD sobre los datos.
4. **Data:** mantiene los senderos de ejemplo en un array en memoria.

La validación de los datos recibidos se realizará en la frontera de entrada de la API. No se confiará en el tipado TypeScript como sustituto de la validación en tiempo de ejecución.

## 6. Modelo de datos previsto

El recurso principal se llamará **`Trail`** para evitar confundir los senderos con las rutas de navegación (`Route`) y las rutas HTTP de Express.

Propuesta inicial de propiedades:

| Campo | Tipo | Finalidad |
| --- | --- | --- |
| `id` | `number` | Identificador único generado por el backend. |
| `name` | `string` | Nombre del sendero. |
| `description` | `string` | Descripción de la ruta. |
| `distanceKm` | `number` | Distancia en kilómetros. |
| `difficulty` | `'Fácil' \| 'Media' \| 'Alta'` | Nivel de dificultad. |
| `imageUrl` | `string` | Ruta a una fotografía estática. |

El contrato definitivo y las reglas de validación se concretarán en la tarea independiente **«Definir modelo de datos Trail»**. El cliente y el backend utilizarán tipos compatibles para representar el mismo recurso.

## 7. Diseño inicial de la API REST

Se propone el prefijo `/api/v1` y los siguientes endpoints:

| Método | Endpoint | Operación | Respuesta esperada |
| --- | --- | --- | --- |
| `GET` | `/api/v1/trails` | Listar senderos | `200`, array de `Trail`. |
| `GET` | `/api/v1/trails/:id` | Consultar uno | `200`, objeto `Trail`; `404` si no existe. |
| `POST` | `/api/v1/trails` | Crear sendero | `201`, sendero creado; `400` si los datos no son válidos. |
| `PATCH` | `/api/v1/trails/:id` | Editar sendero | `200`, sendero actualizado; `400` o `404` según el error. |
| `DELETE` | `/api/v1/trails/:id` | Eliminar sendero | `204` sin cuerpo; `404` si no existe. |

Los errores inesperados se devolverán como `500` con un mensaje genérico, sin exponer información interna del servidor. Los contratos detallados de petición y respuesta se definirán en la tarea **«Diseñar endpoints de la API REST»** y se documentarán posteriormente en `docs/api.md`.

El endpoint de comprobación `GET /api/v1/health` ya se ha probado durante la configuración inicial de Express.

## 8. Almacenamiento y persistencia

| Información | Ubicación | Persistencia |
| --- | --- | --- |
| Senderos del catálogo | Backend Express, array en memoria | Temporal; se reinicia con el proceso. |
| Favoritos (identificadores) | LocalStorage del navegador | Se conservan en ese navegador hasta borrarlos. |
| Búsqueda, filtros y formularios | Estado de React | Temporal durante el uso. |
| Fotografías | `public/images/` del frontend | Archivos estáticos incluidos en el proyecto. |

**La API será la única fuente de verdad para los datos del catálogo.** LocalStorage no almacenará copias de los senderos, sino únicamente sus identificadores favoritos.

Al crear o modificar una ficha, se seleccionará una imagen ya incluida en el proyecto. No se implementará subida de archivos.

Sin base de datos, los cambios CRUD no serán duraderos. En un despliegue serverless como el previsto en Vercel, la memoria puede reiniciarse o no compartirse entre instancias, por lo que la gestión del catálogo se presentará únicamente como una demostración académica con datos ficticios.

## 9. Comunicación y tratamiento de errores

El frontend centralizará las llamadas HTTP en `src/api/client.ts`, con funciones tipadas que utilicen Fetch. Las páginas y hooks consumirán esas funciones en lugar de repetir las peticiones.

Cada consulta deberá contemplar:

- **Loading:** mostrar que la petición está en curso.
- **Success:** mostrar los datos obtenidos o la confirmación de una operación.
- **Error:** mostrar un mensaje comprensible y, cuando proceda, permitir reintentar.

La URL base de la API se configurará mediante una variable de entorno para diferenciar el entorno local del despliegue. La comunicación local entre Vite y Express requerirá configurar adecuadamente el acceso entre ambos servidores, por ejemplo mediante un proxy de desarrollo o CORS.

## 10. Decisiones y límites del MVP

- Mantener **frontend y backend en un único repositorio**, con dependencias separadas.
- No implementar base de datos ni autenticación.
- No crear página Home: el catálogo es la página principal.
- Utilizar el término `Trail` para los senderos y `Route` para navegación o endpoints.
- Utilizar Context API para favoritos, no para duplicar el catálogo completo.
- Utilizar Fetch y tipos TypeScript para la comunicación con Express.
- Mantener el CRUD como demostración sin seguridad administrativa ni persistencia real.
- Documentar la navegación, componentes, hooks, formularios, API, pruebas y despliegue en sus respectivos archivos de `docs/`.

## 11. Estado del trabajo y siguientes tareas

**Ya preparado y comprobado:** proyecto React con Vite y TypeScript, Tailwind, instalación de React Router, estructura inicial de carpetas, Express con TypeScript y endpoint `/api/v1/health` operativo.

**Pendiente de implementación:** componentes, páginas, navegación funcional, modelo `Trail`, endpoints CRUD, cliente Fetch, favoritos, formularios, pruebas y despliegue.

Este diseño se revisará si alguna decisión técnica cambia durante el desarrollo, manteniendo la documentación coherente con el código implementado.
