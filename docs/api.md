# API REST de Sendeiros

> **Estado: documentación provisional (tarea F1-02).** Este documento define contratos previstos, no endpoints ya implementados. Se actualizará en F3-07 al desarrollar y probar Express.

## 1. Propósito y alcance

La API REST de Sendeiros permitirá consultar las actividades programadas por una asociación de senderismo y realizar su CRUD desde el panel administrativo de demostración. El frontend React consumirá la API de Express mediante `fetch` y JSON.

**Primera fase:** solo se implementarán las operaciones sobre `Activity` y el endpoint de salud. Las actividades se guardarán en memoria del servidor, sin persistencia garantizada tras reinicios o entre instancias serverless.

**Fuera de esta fase:** autenticación, usuarios reales, inscripciones, asistencias, bloqueos, estadísticas persistentes y subida de fotografías. Las pantallas correspondientes usarán datos ficticios en el frontend. En una segunda fase se incorporará PostgreSQL y autorización real.

## 2. Convenciones

- Prefijo de la API: `/api/v1`.
- Formato de entrada y salida: JSON (`Content-Type: application/json`), excepto respuestas sin cuerpo.
- Recurso `Activity`: salida organizada por la asociación para una fecha concreta.
- `Trail` se utiliza para senderos y recorridos, por ejemplo `TrailType` y `trailType`. `Route` se reserva para navegación y rutas HTTP.
- Las fechas se transmiten como cadenas ISO 8601 con fecha, hora y zona horaria (ejemplo: `2027-01-17T09:00:00+01:00`).
- Los identificadores son números enteros positivos; el backend genera el `id` de las actividades.
- Los ejemplos de datos de este documento son **ficticios**.

## 3. Contratos TypeScript

Se han definido `Activity` en `src/types/activity.ts` y `server/src/types/activity.ts`, manteniendo ambos contratos alineados. Los tipos de entrada y error se definen en el backend.

```typescript
export type Difficulty = "Fácil" | "Media" | "Alta";
export type TrailType = "lineal" | "circular";

export interface ExternalLink {
  label: string;
  url: string;
}

export interface Activity {
  id: number;
  title: string;
  summary: string;
  description: string;
  date: string;
  location: string;
  routeDescription: string;
  distanceKm: number;
  difficulty: Difficulty;
  trailType: TrailType;
  capacity: number;
  imageUrls: string[];
  externalLinks: ExternalLink[];
}

export type CreateActivityInput = Omit<Activity, "id">;
export type UpdateActivityInput = Partial<CreateActivityInput>;
```

- `CreateActivityInput`: todos los campos de la actividad salvo `id`; se utiliza en `POST`.
- `UpdateActivityInput`: campos editables opcionales; se utiliza en `PATCH`. No admite modificar `id`.
- `GET` devuelve `Activity` o `Activity[]` según el endpoint.
- `DELETE` correcto no devuelve cuerpo.

Los tipos TypeScript **no validan automáticamente** el JSON recibido: Express deberá comprobarlo en tiempo de ejecución.

### Contrato de errores

```typescript
export interface ApiErrorDetail {
  field: string;
  message: string;
}

export interface ApiError {
  message: string;
  errors?: ApiErrorDetail[];
}
```

Los errores de validación pueden incluir `errors` con el campo y su mensaje. Los errores de recurso inexistente pueden devolver solo `message`.

## 4. Endpoints previstos

| Método | Endpoint | Operación | Éxito | Errores principales |
| --- | --- | --- | --- | --- |
| `GET` | `/api/v1/health` | Comprobar servidor | `200` | `500` |
| `GET` | `/api/v1/activities` | Obtener actividades | `200` | `500` |
| `GET` | `/api/v1/activities/:id` | Obtener una actividad | `200` | `400`, `404`, `500` |
| `POST` | `/api/v1/activities` | Crear actividad | `201` | `400`, `500` |
| `PATCH` | `/api/v1/activities/:id` | Modificar campos | `200` | `400`, `404`, `500` |
| `DELETE` | `/api/v1/activities/:id` | Eliminar actividad | `204` | `400`, `404`, `500` |

En esta fase no se crean endpoints de `User`, `Registration` ni `Attendance`.

## 5. Ejemplos de peticiones y respuestas

### 5.1. GET `/api/v1/health`

**Respuesta prevista: `200 OK`**

```json
{
  "status": "ok"
}
```

### 5.2. GET `/api/v1/activities`

Devuelve un array de actividades para el feed, calendario y panel administrativo.

**Respuesta prevista: `200 OK`** (ejemplo abreviado con una actividad completa):

```json
[
  {
    "id": 1,
    "title": "Ruta por las Fragas do Eume",
    "summary": "Una jornada de senderismo entre bosques.",
    "description": "Recorrido por diferentes caminos forestales.",
    "date": "2027-01-17T09:00:00+01:00",
    "location": "Pontedeume, A Coruña",
    "routeDescription": "Recorrido circular por caminos forestales.",
    "distanceKm": 12,
    "difficulty": "Media",
    "trailType": "circular",
    "capacity": 20,
    "imageUrls": ["/images/fragas-eume.jpg"],
    "externalLinks": []
  }
]
```

Si no existen actividades, la respuesta será `200 OK` con `[]`.

### 5.3. GET `/api/v1/activities/1`

**Respuesta prevista: `200 OK`**: objeto `Activity` completo, con la misma estructura que un elemento del array anterior.

**Si no existe: `404 Not Found`**

```json
{
  "message": "Actividad no encontrada"
}
```

Un identificador inválido, como `abc` o `0`, devolverá `400 Bad Request`.

### 5.4. POST `/api/v1/activities`

**Petición:** JSON de tipo `CreateActivityInput` (sin `id`).

```json
{
  "title": "Ruta por las Fragas do Eume",
  "summary": "Una jornada de senderismo entre bosques.",
  "description": "Recorrido por diferentes caminos forestales.",
  "date": "2027-01-17T09:00:00+01:00",
  "location": "Pontedeume, A Coruña",
  "routeDescription": "Recorrido circular por caminos forestales.",
  "distanceKm": 12,
  "difficulty": "Media",
  "trailType": "circular",
  "capacity": 20,
  "imageUrls": ["/images/fragas-eume.jpg"],
  "externalLinks": []
}
```

**Respuesta prevista: `201 Created`**: objeto `Activity` completo, con un `id` asignado por Express (por ejemplo, `5`).

**Error de validación: `400 Bad Request`**

```json
{
  "message": "Datos de actividad no válidos",
  "errors": [
    {
      "field": "title",
      "message": "El título es obligatorio"
    }
  ]
}
```

### 5.5. PATCH `/api/v1/activities/1`

**Petición:** objeto `UpdateActivityInput` con los campos que se quieren modificar.

```json
{
  "capacity": 25
}
```

**Respuesta prevista: `200 OK`**: objeto `Activity` completo con `capacity: 25` y el resto de campos conservados.

Se devolverá `400` si un campo es inválido, si se intenta modificar `id` o si no se envía ningún campo editable. Se devolverá `404` si la actividad no existe.

### 5.6. DELETE `/api/v1/activities/1`

**Respuesta prevista: `204 No Content`**, sin JSON ni cuerpo.

Si el identificador no existe, se devolverá `404` con el mensaje «Actividad no encontrada».

## 6. Reglas de validación previstas

| Campo | Regla |
| --- | --- |
| `id` (URL) | Entero positivo; no editable en el cuerpo |
| `title` | Cadena obligatoria, no vacía tras quitar espacios |
| `summary` | Cadena obligatoria, no vacía |
| `description` | Cadena obligatoria, no vacía |
| `date` | Fecha y hora ISO 8601 válida con zona horaria explícita |
| `location` | Cadena obligatoria, no vacía |
| `routeDescription` | Cadena obligatoria, no vacía |
| `distanceKm` | Número finito mayor que 0 |
| `difficulty` | Uno de `Fácil`, `Media`, `Alta` |
| `trailType` | `lineal` o `circular` |
| `capacity` | Entero positivo |
| `imageUrls` | Array de cadenas no vacías; referencias a imágenes estáticas |
| `externalLinks` | Array de objetos con `label` no vacío y `url` HTTP(S) válida |

**POST:** se exige la presencia y validez de todos los campos de `CreateActivityInput`, aunque los arrays puedan estar vacíos.

**PATCH:** solo se validan los campos presentes; no se admiten campos desconocidos ni `id`. No se admite un cuerpo vacío. Los campos suministrados deben cumplir las mismas reglas que en POST.

Estas reglas se implementarán como validación en tiempo de ejecución en la frontera HTTP del backend, reutilizable desde los controladores. La validación del frontend servirá para mejorar la experiencia, pero no sustituirá la del servidor.

## 7. Arquitectura de implementación prevista

```text
server/src/
├── routes/          # Métodos y URLs
├── controllers/     # Validación y respuestas HTTP
├── services/        # Operaciones CRUD
├── data/            # Actividades en memoria
├── types/           # Activity y contratos de error
├── app.ts
└── index.ts
```

- `routes` asociará endpoints con controladores.
- `controllers` comprobará parámetros y cuerpos y elegirá los códigos HTTP.
- `services` buscará, creará, actualizará y eliminará actividades.
- `data` contendrá las actividades de ejemplo mientras no exista PostgreSQL.

El cliente de React utilizará `fetch` y tipos compatibles con el backend. Mostrará estados de **carga, éxito y error**.

## 8. Limitaciones y evolución

- **Sin autenticación real:** las operaciones de administración solo son una demostración con datos ficticios; no deben exponerse como sistema productivo para datos reales.
- **Sin persistencia duradera:** las modificaciones del CRUD se pierden al reiniciar el proceso y pueden no compartirse entre instancias en Vercel.
- **Sin subida de imágenes:** se seleccionan fotografías estáticas; la subida y el almacenamiento de imágenes se prevén para una fase posterior.
- **Segunda fase:** PostgreSQL almacenará actividades, usuarios, inscripciones y asistencias. Las comprobaciones de aforo, bloqueo y duplicados deberán hacerse en el servidor con operaciones seguras frente a concurrencia.

## 9. Pendiente de comprobar en F3-07

- Implementar y probar todos los endpoints previstos.
- Confirmar el formato exacto de errores y la validación en Express.
- Comprobar los códigos HTTP y ejemplos con peticiones reales.
- Verificar que frontend y backend comparten contratos compatibles.
- Documentar las diferencias entre lo previsto y lo implementado.
- Revisar el comportamiento del CRUD tras el despliegue.

**Este documento es provisional hasta completar la implementación y las pruebas.**
