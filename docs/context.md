# Context API y estado compartido

## 1. Alcance

Sendeiros utiliza Context API para compartir dos estados de demostración:

- Usuario seleccionado, roles y bloqueos.
- Inscripciones y plazas disponibles.

Los datos existen solo en memoria y se pierden al recargar.

## 2. Usuario

`DemoUserContext` expone:

```tsx
interface DemoUserContextType {
  user: User | null;
  users: User[];
  selectUser: (userId: number) => void;
  logout: () => void;
  blockUser: (userId: number) => void;
  unblockUser: (userId: number) => void;
}
```

`DemoUserProvider` obtiene el usuario activo a partir del identificador seleccionado y actualiza el listado al bloquear o desbloquear.

`useDemoUser` consume el contexto y comprueba que exista un Provider.

## 3. Inscripciones

`RegistrationProvider` mantiene un array de inscripciones y expone:

- `register`
- `cancelRegistration`
- `isRegistered`
- `getAvailablePlaces`
- `registrations`

La inscripción comprueba usuario existente, estado activo, duplicado y aforo. La cancelación cambia la inscripción a `cancelled`; una inscripción cancelada puede reactivarse.

## 4. Uso en la interfaz

- `LoginPanel` selecciona el usuario.
- `Header` muestra inicial y permite salir.
- `Navigation` añade Administración para los administradores.
- `ActivityDetail` controla inscripción y cancelación.
- `MyActivities` y `Profile` consultan las inscripciones.
- `ManageUsers` bloquea o desbloquea usuarios.
- `ManageParticipants` relaciona inscripciones con asistencias locales.

## 5. Límites

Esta implementación no crea una sesión ni autentica credenciales. Las rutas protegidas y el rol visible no ofrecen seguridad real.

Las inscripciones deben pasar a una base de datos y las comprobaciones de aforo, duplicados y permisos deben realizarse en el servidor en una versión persistente.
