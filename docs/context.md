# Context API y estado compartido en Sendeiros

> **Estado:** implementación de demostración comprobada en la tarea **F2-06**. No se ha implementado `ProtectedRoute`, por decisión de alcance. No existe autenticación ni autorización real.

## 1. Objetivo

Sendeiros utiliza **Context API de React** para compartir el usuario de demostración entre distintas pantallas sin pasar sus datos por múltiples niveles de propiedades (`props`). Se simulan dos roles, `user` y `admin`, y dos estados, `active` y `blocked`.

El contexto permite que el acceso de demostración, el perfil, la cabecera y la navegación respondan al mismo usuario seleccionado. **No guarda las actividades del feed**, que se consultarán mediante la API REST de Express.

## 2. Archivos implicados

| Archivo | Responsabilidad |
| --- | --- |
| `src/types/user.ts` | Define `User`, `UserRole` y `UserStatus` |
| `src/data/users.ts` | Contiene los usuarios ficticios `mockUsers` |
| `src/context/DemoUserContext.ts` | Define el contrato del contexto y lo crea con `createContext` |
| `src/context/DemoUserProvider.tsx` | Mantiene el usuario seleccionado y proporciona las acciones |
| `src/hooks/useDemoUser.ts` | Hook personalizado para consumir el contexto |
| `src/main.tsx` | Envuelve `App` con `DemoUserProvider` |
| `src/pages/Login.tsx` | Selecciona un usuario de demostración |
| `src/pages/Profile.tsx` | Muestra los datos del usuario seleccionado |
| `src/components/layout/Header.tsx` | Muestra su inicial y permite salir del modo demostración |
| `src/components/layout/Navigation.tsx` | Añade el enlace de Administración para el rol `admin` |

## 3. Modelo de usuario

El modelo utilizado en el frontend es:

```typescript
export type UserRole = "user" | "admin";
export type UserStatus = "active" | "blocked";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}
```

Los ejemplos de `mockUsers` permiten probar un administrador activo, usuarios normales activos y una usuaria bloqueada. No contienen contraseñas reales ni hashes.

## 4. Creación del contexto

**Archivo:** `src/context/DemoUserContext.ts`

```typescript
import { createContext } from "react";
import type { User } from "../types/user";

export interface DemoUserContextType {
  user: User | null;
  selectUser: (userId: number) => void;
  logout: () => void;
}

export const DemoUserContext =
  createContext<DemoUserContextType | null>(null);
```

- `user` contiene el usuario seleccionado o `null` cuando no hay ninguno.
- `selectUser` permite escoger un usuario ficticio por identificador.
- `logout` elimina la selección actual.

`createContext` define el punto de acceso al estado compartido, pero el estado se mantiene en el Provider.

## 5. Provider y gestión del estado

**Archivo:** `src/context/DemoUserProvider.tsx`

El Provider utiliza `useState<User | null>(null)` para guardar la selección. La función `selectUser` busca el identificador en `mockUsers` y, si existe, actualiza el estado. `logout` lo devuelve a `null`.

Fragmento representativo:

```tsx
const [user, setUser] = useState<User | null>(null);

function selectUser(userId: number) {
  const selectedUser = mockUsers.find((item) => item.id === userId);
  if (selectedUser) setUser(selectedUser);
}

function logout() {
  setUser(null);
}

return (
  <DemoUserContext.Provider value={{ user, selectUser, logout }}>
    {children}
  </DemoUserContext.Provider>
);
```

En `src/main.tsx`, `DemoUserProvider` envuelve a `App` para que todas las páginas y componentes descendientes puedan consultar el mismo estado:

```tsx
<StrictMode>
  <DemoUserProvider>
    <App />
  </DemoUserProvider>
</StrictMode>
```

## 6. Hook personalizado `useDemoUser`

**Archivo:** `src/hooks/useDemoUser.ts`

```typescript
import { useContext } from "react";
import { DemoUserContext } from "../context/DemoUserContext";

export function useDemoUser() {
  const context = useContext(DemoUserContext);

  if (!context) {
    throw new Error(
      "useDemoUser debe utilizarse dentro de DemoUserProvider"
    );
  }

  return context;
}
```

Este hook encapsula `useContext` y la comprobación de que existe un Provider. Evita repetir esa lógica en cada componente consumidor.

## 7. Uso del contexto en la interfaz

### 7.1. Login

La página conserva el formulario de correo y contraseña con validaciones locales. Debajo hay una **sección independiente de acceso de demostración** con un selector de usuarios ficticios.

Al pulsar «Entrar en modo demostración», se llama a `selectUser(selectedUserId)` y se navega a `/` mediante `useNavigate`. No se comprueban contraseñas ni se inicia una sesión real.

### 7.2. Profile

`Profile.tsx` utiliza `const { user } = useDemoUser()` para mostrar el nombre, correo, rol y estado del usuario seleccionado. Si `user` es `null`, muestra un mensaje para seleccionar un usuario. La etiqueta de estado distingue **Activo** de **Bloqueado**. Los campos de perfil siguen siendo de solo lectura.

### 7.3. Header

`Header.tsx` consulta el usuario y muestra la primera letra de su nombre como avatar. Si no hay usuario, utiliza la inicial provisional `U`. El botón **Salir** llama a `logout()` y navega a `/login`.

### 7.4. Navigation

`Navigation.tsx` muestra los enlaces comunes Inicio, Mis rutas, Estadísticas y Perfil. Si `user?.role === "admin"`, añade **Administración**. El mismo componente se utiliza en la navegación superior de escritorio y la inferior de móvil.

**Esta condición solo modifica la interfaz.** No impide que alguien introduzca manualmente una URL administrativa.

## 8. Por qué es útil Context API aquí

Sin Context API, habría que pasar el usuario desde un componente superior a otros componentes intermedios mediante `props`, aunque esos componentes no necesitaran utilizarlo. Con un Provider, Login, Profile, Header y Navigation pueden consultar la misma selección directamente.

El contexto es adecuado para este **estado pequeño y compartido**. No se utilizará para duplicar el conjunto de actividades de Express. Las publicaciones se obtendrán de la API, que será su fuente de verdad durante la demostración.

## 9. Límites de la primera fase

- La selección se guarda solo en memoria de React y **se pierde al recargar la página**.
- No se almacena una sesión ni se verifica la identidad de nadie.
- Los roles y estados son ficticios; no otorgan permisos reales.
- El usuario bloqueado puede consultar páginas; el bloqueo de nuevas inscripciones se simulará en una tarea posterior.
- **No se crea `ProtectedRoute` en F2-06.** Se pospone porque el ejercicio no exige rutas protegidas y el alcance actual prioriza el CRUD y la API.
- Ocultar el enlace de Administración no protege las operaciones del backend. El CRUD académico solo debe utilizar datos ficticios.

## 10. Evolución prevista con PostgreSQL

En la segunda fase se mantendrá la idea de un estado de usuario compartido, pero se sustituirá la selección ficticia por información obtenida de una **sesión autenticada**. Se añadirá un estado de carga mientras se comprueba la sesión y se podrán incorporar rutas protegidas para mejorar la experiencia de navegación.

La seguridad no dependerá de React: **Express deberá autenticar y autorizar cada operación protegida**. PostgreSQL permitirá persistir usuarios, inscripciones, asistencias y bloqueos. Los datos sensibles no se enviarán al frontend.

## 11. Comprobaciones y estado de la tarea F2-06

Según las comprobaciones comunicadas durante el desarrollo:

- Contexto creado con `createContext`.
- Provider implementado e incorporado en `main.tsx`.
- Hook `useDemoUser` creado.
- Selector de usuarios ficticios en Login comprobado.
- Profile conectado al contexto y estados comprobados.
- Header conectado al contexto; avatar y salida comprobados.
- Navigation adaptado a los roles y comprobado en móvil.
- Decidido posponer `ProtectedRoute`.
- Documentación de Context API preparada.

**Conclusión:** la tarea F2-06 demuestra creación de contexto, Provider y consumo del estado global desde varios componentes, conforme al apartado de Context API del Ejercicio 5. La autenticación y autorización reales quedan expresamente fuera de esta primera entrega.
