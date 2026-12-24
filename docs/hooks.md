# Hooks de React en Sendeiros

> **Estado:** documentación de F3-08. El hook `useActivity` se ha creado y su compilación se ha comprobado. Su funcionamiento visual en `ActivityDetail` se verificará en F3-09.

## 1. Objetivo

Sendeiros utiliza hooks de React para gestionar estado, efectos secundarios y funciones reutilizables. En esta fase se ha creado `useActivity`, un hook personalizado que encapsula la consulta de una actividad a la API REST de Express.

## 2. Hooks utilizados y previstos

| Hook | Uso en Sendeiros | Estado |
| --- | --- | --- |
| `useState` | Campos de Login y Register, mensajes, usuario de demostración y estado de las consultas | Utilizado |
| `useEffect` | Consultar una actividad al montar el componente o cambiar su identificador | Incorporado en `useActivity` |
| `useCallback` | Mantener estable la referencia de `retry` entre renderizados | Incorporado en `useActivity` |
| `useContext` | Acceder al usuario compartido mediante `useDemoUser` | Utilizado |
| `useMemo` | Filtrar las actividades del calendario y calcular estadísticas derivadas | Pendiente |
| `useParams` | Obtener el `id` de `/activities/:id` | Pendiente de la página de detalle |

## 3. Hook personalizado `useActivity`

**Archivo:** `src/hooks/useActivity.ts`.

Recibe un identificador numérico opcional y devuelve:

| Propiedad | Tipo esperado | Función |
| --- | --- | --- |
| `activity` | `Activity \| null` | Actividad obtenida de la API |
| `loading` | `boolean` | Indica si hay una consulta en curso |
| `error` | `string \| null` | Mensaje de error, si existe |
| `retry` | `() => void` | Permite repetir la consulta |

### Flujo de funcionamiento

1. El hook recibe `id`.
2. `useEffect` ejecuta la consulta `getActivityById(id, signal)`.
3. Antes de consultar, se activan `loading` y se limpian datos y errores anteriores.
4. Si la respuesta es correcta, se guarda el objeto `Activity`.
5. Si la petición falla, se almacena un mensaje de error.
6. Al finalizar, se desactiva `loading`.
7. Al desmontar el componente o cambiar la dependencia, se cancela la petición anterior mediante `AbortController`.

Si el identificador no es un entero positivo, el hook muestra un error sin realizar la consulta.

### Ejemplo de uso previsto

```tsx
const { activity, loading, error, retry } = useActivity(id);

if (loading) return <p>Cargando actividad...</p>;

if (error) {
  return (
    <div>
      <p role="alert">{error}</p>
      <button type="button" onClick={retry}>Reintentar</button>
    </div>
  );
}

if (!activity) return <p>No se ha encontrado la actividad.</p>;

return <h1>{activity.title}</h1>;
```

Este fragmento es ilustrativo: la página definitiva `ActivityDetail` todavía está pendiente. El valor `id` se obtendrá de React Router y se convertirá a número antes de pasarlo al hook.

## 4. `useEffect` y cancelación de peticiones

La consulta depende de `[id, requestKey]`:

```typescript
useEffect(() => {
  const controller = new AbortController();
  // Consulta asíncrona con controller.signal
  return () => controller.abort();
}, [id, requestKey]);
```

- Cuando cambia `id`, se consulta la nueva actividad.
- Cuando cambia `requestKey`, se reintenta la misma consulta.
- `AbortController` evita que una petición anterior actualice el estado después de ser cancelada.

En desarrollo, React `StrictMode` puede ejecutar efectos adicionales para detectar problemas. La limpieza mediante `abort()` ayuda a gestionar ese comportamiento.

## 5. `useCallback` y reintento

```typescript
const retry = useCallback(() => {
  setRequestKey((previous) => previous + 1);
}, []);
```

`useCallback` conserva la referencia de la función `retry` mientras sus dependencias no cambien. No impide por sí solo que el componente se renderice: su utilidad es mantener estable una función que puede compartirse con componentes hijos o utilizarse como dependencia.

El incremento de `requestKey` hace que `useEffect` vuelva a ejecutar la consulta.

## 6. `useState` y estados de red

El hook mantiene tres estados independientes:

```typescript
const [activity, setActivity] = useState<Activity | null>(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);
```

La interfaz debe distinguir:

- **Carga:** indicador mientras se espera a Express.
- **Éxito:** datos de la actividad recibida.
- **Error:** mensaje y botón de reintento.

La implementación de esos mensajes en pantalla se realizará en F3-09.

## 7. Relación con otros hooks

`useDemoUser` ya permite consultar el usuario ficticio mediante Context API. No realiza peticiones a la API y no sustituye a `useActivity`.

`useMemo` se utilizará cuando se implemente el filtrado de actividades por fecha y las estadísticas personales. No se considera implementado todavía.

## 8. Comprobaciones y pendientes

- [x] Creado `src/hooks/useActivity.ts`.
- [x] Incorporados `useState`, `useEffect`, `useCallback` y `AbortController`.
- [x] Compilación de TypeScript y Vite correcta, según la comprobación comunicada.
- [ ] Utilizar el hook en la página `ActivityDetail`.
- [ ] Probar una actividad existente y una inexistente.
- [ ] Probar error de conexión y botón «Reintentar».
- [ ] Comprobar cambios rápidos de identificador y cancelación.
- [ ] Documentar resultados en `docs/testing.md`.

## 9. Evolución futura

Cuando se incorpore PostgreSQL, el hook podrá seguir consumiendo el mismo contrato HTTP si se mantiene la API. La persistencia cambiará en el backend, no en el componente React.
