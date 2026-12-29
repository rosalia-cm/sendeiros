# Cliente HTTP y comunicación con la API de Sendeiros

> **Estado:** cliente HTTP y funciones CRUD implementados y utilizados por el feed, el detalle y la administración. La API se ejecuta localmente mediante Express y también está desplegada en Vercel.

## 1. Objetivo

El frontend de Sendeiros utiliza `fetch` para comunicarse con la API REST de Express. Las peticiones se centralizan en un cliente HTTP tipado, evitando repetir URL, cabeceras y tratamiento de errores en cada componente.

La API es la fuente de verdad de las actividades. No se mantiene una copia independiente del catálogo en LocalStorage.

## 2. Archivos implicados

| Archivo | Responsabilidad |
| --- | --- |
| `src/api/client.ts` | Función genérica `apiRequest<T>` y clase `ApiError` |
| `src/api/activities.ts` | Funciones de consulta y CRUD de actividades |
| `src/types/activity.ts` | Contrato TypeScript `Activity` |
| `src/hooks/useActivity.ts` | Consulta una actividad y gestiona carga, datos y error |
| `vite.config.ts` | Proxy local de `/api` hacia Express |
| `server/src/types/activity.ts` | Contrato correspondiente en el backend |

## 3. Cliente genérico `apiRequest<T>`

**Archivo:** `src/api/client.ts`.

La función recibe:

- `endpoint: string`: recurso relativo a la URL base.
- `options: RequestInit`: opciones de `fetch`, como método, cabeceras, cuerpo y `signal`.
- Tipo genérico `<T>`: forma esperada de la respuesta.

Devuelve `Promise<T>` y realiza las siguientes operaciones:

1. Construye la URL a partir de `VITE_API_URL` o `/api/v1`.
2. Envía la petición con `fetch`.
3. Añade `Content-Type: application/json` cuando se envía un cuerpo JSON.
4. Comprueba `response.ok`.
5. Si hay un error HTTP, intenta leer el mensaje JSON y lanza `ApiError` con el código de estado.
6. Si recibe `204 No Content`, no intenta interpretar un cuerpo JSON.
7. En las demás respuestas correctas, interpreta el JSON y lo devuelve tipado.

### Error personalizado

Debido a la configuración `erasableSyntaxOnly` del frontend, la clase declara `status` por separado y lo asigna en el constructor:

```typescript
export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}
```

**Importante:** el genérico `<T>` ayuda al tipado durante el desarrollo, pero no valida en tiempo de ejecución que el JSON recibido tenga esa estructura. Las entradas de la API se validan en Express.

## 4. Operaciones de actividades

**Archivo:** `src/api/activities.ts`.

| Función | Método | Endpoint completo | Tipo de respuesta |
| --- | --- | --- | --- |
| `getActivities()` | GET | `/api/v1/activities` | `Promise<Activity[]>` |
| `getActivityById(id, signal?)` | GET | `/api/v1/activities/:id` | `Promise<Activity>` |
| `createActivity(data)` | POST | `/api/v1/activities` | `Promise<Activity>` |
| `updateActivity(id, data)` | PATCH | `/api/v1/activities/:id` | `Promise<Activity>` |
| `deleteActivity(id)` | DELETE | `/api/v1/activities/:id` | `Promise<void>` |

Tipos de entrada:

```typescript
export type CreateActivityInput = Omit<Activity, "id">;
export type UpdateActivityInput = Partial<CreateActivityInput>;
```

`CreateActivityInput` representa una actividad sin identificador, porque Express lo genera. `UpdateActivityInput` permite modificar únicamente los campos enviados.

### Ejemplo de consulta

```typescript
import { getActivities } from "../api/activities";

const activities = await getActivities();
```

### Ejemplo de actualización

```typescript
import { updateActivity } from "../api/activities";

await updateActivity(1, { capacity: 25 });
```

Las funciones están integradas en `HomeFeed`, `ActivityDetail`, `ActivityCalendar`, `MyActivities`, `Profile` y las páginas administrativas de actividades.

## 5. Contrato de datos

El frontend y el backend deben mantener la misma estructura `Activity`.

Entre sus propiedades se encuentran `id`, `title`, `summary`, `description`, `date`, `location`, `trailDescription`, `distanceKm`, `difficulty`, `trailType`, `capacity`, `imageUrls` y `externalLinks`.

**Convención:** `Trail` se refiere al sendero o recorrido. Por ello se utilizan `trailDescription` y `trailType`, no `routeDescription` ni `routeType`. `Route` se reserva para navegación y rutas HTTP.

Las fechas se intercambian como cadenas ISO 8601. La subida de fotografías y la persistencia en PostgreSQL quedan para una segunda fase.

## 6. Configuración local: proxy de Vite

El frontend y Express se ejecutan en procesos distintos. Para que React pueda solicitar `/api/v1/activities` desde el servidor de Vite, se ha configurado un proxy en `vite.config.ts`:

```typescript
server: {
  proxy: {
    "/api": {
      target: "http://localhost:3000",
      changeOrigin: true,
    },
  },
},
```

El puerto `3000` es el utilizado en el ejemplo de configuración; debe coincidir con el puerto real de Express.

Se ha comprobado que, con ambos servidores arrancados, las peticiones a `/api/v1/health` y `/api/v1/activities` a través de Vite devuelven las respuestas esperadas.

**El proxy de Vite solo se aplica en desarrollo.** En producción, los proyectos Vercel separados requieren configurar la URL de la API y permitir el origen del frontend mediante CORS.

### Producción: proyectos Vercel separados

- En el proyecto del backend, se define `CORS_ORIGIN` con el origen exacto del frontend, por ejemplo `https://sendeiros.vercel.app`.
- En el proyecto del frontend, se define `VITE_API_URL` con la URL base de la API, por ejemplo `https://sendeiros-q8jk.vercel.app/api/v1`.
- Vite incorpora `VITE_API_URL` durante la compilación.
- `server/src/app.ts` permite el origen configurado y `http://localhost:5173`; el middleware CORS también responde a las solicitudes `OPTIONS` previas al CRUD.

## 7. Estados de carga, éxito y error

El cliente HTTP lanza errores ante respuestas HTTP incorrectas. El hook `useActivity` los transforma en estados de interfaz:

- `loading`: petición en curso.
- `activity`: actividad recibida correctamente.
- `error`: mensaje de error.
- `retry()`: nueva petición.

`ActivityDetail`, `HomeFeed`, `MyActivities`, `Profile` y varias pantallas administrativas muestran estados de carga o error. Las consultas individuales también permiten reintentar mediante el hook `useActivity`.

## 8. Limitaciones actuales

- El backend conserva las actividades en memoria; los cambios pueden perderse al reiniciar y no se garantiza persistencia en un entorno serverless.
- El acceso administrativo es una simulación visual: la API todavía no tiene autenticación ni autorización real.
- Los tipos TypeScript no sustituyen las validaciones de Express.
- No existe autenticación ni autorización real en los endpoints CRUD.
- Las actividades y las modificaciones no tienen persistencia duradera.
- El genérico de `apiRequest<T>` no valida automáticamente la forma de las respuestas.

## 9. Estado actual y evolución

El cliente y las operaciones CRUD están implementados y utilizados por el feed, el detalle y la administración. Faltan pruebas automatizadas del cliente y persistencia durable.

Cuando se incorpore PostgreSQL, el cliente podrá conservar sus endpoints si el backend mantiene los contratos. Las inscripciones, asistencias y bloqueos requerirán nuevas operaciones y autorización real comprobada en el servidor.
