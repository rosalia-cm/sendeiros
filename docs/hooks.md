# Hooks de React

## 1. Hooks propios

### `useActivity`

`src/hooks/useActivity.ts` consulta una actividad mediante `getActivityById`.

Devuelve:

- `activity`: actividad recibida o `null`.
- `loading`: consulta en curso.
- `error`: mensaje de error.
- `retry`: nueva consulta.

Utiliza `useEffect`, `useCallback`, `AbortController` y `requestKey` para limpiar respuestas obsoletas y permitir reintentos.

Si el identificador no es válido, muestra un error sin consultar la API.

### `useDemoUser`

`src/hooks/useDemoUser.ts` consume `DemoUserContext` y verifica que se utilice dentro de su Provider.

## 2. Hooks utilizados

| Hook | Uso principal |
| --- | --- |
| `useState` | Formularios, carga, errores, listados y selección |
| `useEffect` | Consultas y limpieza de solicitudes |
| `useCallback` | Estabilidad de `retry` |
| `useContext` | Usuario e inscripciones compartidos |
| `useMemo` | Fechas y actividades del calendario |
| `useRef` | Identificador siguiente de inscripción |
| `useParams` | Identificadores dinámicos de rutas |

## 3. Estados de red

Las consultas distinguen carga, éxito y error:

- Carga: indicador o texto accesible.
- Éxito: datos mostrados en la interfaz.
- Error: mensaje y opción de reintento cuando corresponde.

El cliente HTTP se describe en [api-client.md](./api-client.md).
