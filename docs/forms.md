# Formularios e interacción de Sendeiros

> **Estado:** documentación de la tarea **F2-05**, basada en las pantallas y pruebas comunicadas durante el desarrollo. La autenticación y la edición de perfiles reales no están implementadas.

## 1. Objetivo

Sendeiros utiliza formularios con React, TypeScript y Tailwind CSS. En esta primera versión académica se han preparado las pantallas de **registro**, **inicio de sesión** y **perfil**, con componentes reutilizables. Los formularios de registro e inicio de sesión son **controlados con `useState`**, realizan validaciones locales y muestran mensajes, pero **no crean cuentas ni autentican usuarios**.

Esto permite demostrar el manejo del estado de los inputs, la validación y la comunicación visual de errores sin introducir todavía PostgreSQL ni gestión real de credenciales.

## 2. Archivos y responsabilidades

| Archivo | Responsabilidad | Estado |
| --- | --- | --- |
| `src/pages/Register.tsx` | Registro de demostración con cuatro campos, validación y confirmación local | Implementado y comprobado |
| `src/pages/Login.tsx` | Acceso de demostración con correo y contraseña, validación y confirmación local | Implementado y comprobado |
| `src/pages/Profile.tsx` | Visualización de un perfil ficticio con campos de solo lectura | Maquetado y comprobado |
| `src/components/forms/FormField.tsx` | Campo reutilizable con etiqueta, estilos y error opcional | Reutilizado en las tres páginas |
| `src/components/forms/FormMessage.tsx` | Mensajes de información, error o éxito | Reutilizado en Login y Register |
| `src/components/layout/AuthLayout.tsx` | Diseño compartido de Login y Register, sin navegación principal | Incorporado |

Las páginas `/login` y `/register` utilizan `AuthLayout`; `/profile` utiliza el layout principal. El registro y el acceso no muestran la navegación de usuarios registrados.

## 3. Componentes reutilizables

### 3.1. `FormField`

Acepta las propiedades habituales de un input HTML, además de:

- `label: string`: texto de la etiqueta.
- `error?: string`: mensaje de error opcional.

El componente relaciona la etiqueta y el campo mediante `htmlFor` e `id`, muestra el error debajo del input y utiliza `aria-invalid` y `aria-describedby` para mejorar la accesibilidad. Cada uso debe proporcionar un `id` único.

**Ejemplo:**

```tsx
<FormField
  id="email"
  name="email"
  label="Correo electrónico"
  type="email"
  autoComplete="email"
  value={formData.email}
  onChange={handleChange}
  error={errors.email}
/>
```

### 3.2. `FormMessage`

Recibe:

- `message: string`: contenido del mensaje.
- `type?: "success" | "error" | "info"`: variante visual, con `info` como valor por defecto.

Se utiliza para indicar si los datos han superado la validación o recordar que la funcionalidad real no está disponible.

```tsx
<FormMessage
  type="success"
  message="Los datos tienen un formato válido. No se ha iniciado ninguna sesión."
/>
```

**Importante:** una confirmación de validación **no equivale** a una cuenta creada o una sesión iniciada.

## 4. Formulario de registro (`Register.tsx`)

### 4.1. Campos

| Campo | Nombre en el estado | Validación local |
| --- | --- | --- |
| Nombre completo | `name` | Obligatorio, no puede contener solo espacios |
| Correo electrónico | `email` | Obligatorio y formato básico de correo válido |
| Contraseña | `password` | Mínimo 8 caracteres |
| Confirmar contraseña | `confirmPassword` | Debe coincidir con `password` |

### 4.2. Estado controlado

```tsx
interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

type RegisterFormErrors = Partial<Record<keyof RegisterFormData, string>>;

const [formData, setFormData] = useState<RegisterFormData>({
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
});
const [errors, setErrors] = useState<RegisterFormErrors>({});
const [success, setSuccess] = useState(false);
```

Cada `FormField` recibe `value` y `onChange`. Cuando el usuario escribe, `handleChange` actualiza la propiedad correspondiente de `formData` y limpia los mensajes anteriores. El botón **«Validar registro»** ejecuta la validación al enviar el formulario.

### 4.3. Envío y resultado

- `handleSubmit` llama a `preventDefault()` para evitar la recarga.
- `validateForm()` devuelve un objeto con los errores detectados.
- Si existen errores, `FormField` los muestra junto a los campos.
- Si no existen errores, `FormMessage` indica que los datos son válidos y que **no se ha creado ninguna cuenta**.
- No se envían contraseñas al backend ni se almacenan credenciales.

## 5. Formulario de inicio de sesión (`Login.tsx`)

### 5.1. Campos y validaciones

| Campo | Nombre en el estado | Validación local |
| --- | --- | --- |
| Correo electrónico | `email` | Obligatorio y formato básico válido |
| Contraseña | `password` | Obligatoria, no vacía |

El estado sigue el mismo patrón que el registro:

```tsx
interface LoginFormData {
  email: string;
  password: string;
}

type LoginFormErrors = Partial<Record<keyof LoginFormData, string>>;

const [formData, setFormData] = useState<LoginFormData>({
  email: "",
  password: "",
});
const [errors, setErrors] = useState<LoginFormErrors>({});
const [success, setSuccess] = useState(false);
```

El botón **«Validar acceso»** comprueba únicamente la presencia y el formato de los datos. Una validación correcta muestra un mensaje informando de que **no se ha iniciado sesión**. La selección de usuarios ficticios mediante Context API corresponde a la tarea **F2-06**.

## 6. Página de perfil (`Profile.tsx`)

La pantalla muestra datos ficticios de un usuario, con avatar, nombre, correo, rol y estado activo/bloqueado. Los campos de nombre y correo reutilizan `FormField` con las propiedades `value` y `readOnly`.

```tsx
<FormField
  id="profileName"
  name="name"
  label="Nombre completo"
  type="text"
  value={user.name}
  readOnly
  className="bg-background text-gray-700"
/>
```

El botón **«Guardar cambios»** permanece deshabilitado. La edición real del perfil se implementará en una fase posterior, con autenticación, validación en el servidor y persistencia.

## 7. Manejo de eventos y accesibilidad

- `ChangeEvent<HTMLInputElement>` tipa los eventos de cambio de los inputs.
- `SubmitEvent<HTMLFormElement>` tipa el evento de envío utilizado en este proyecto.
- Los formularios utilizan `onSubmit` y `preventDefault()`.
- Se emplea `noValidate` para gestionar los mensajes de validación desde React.
- Las etiquetas se asocian a los inputs mediante `id` y `htmlFor`.
- Los errores de campo se comunican mediante `role="alert"`; los mensajes generales utilizan `FormMessage`.

**Nota:** las comprobaciones de correo y longitud de contraseña son básicas y académicas. En una aplicación real, el backend deberá validar todos los datos y gestionar las credenciales de forma segura.

## 8. Comprobaciones realizadas

- Registro maquetado y navegación a `/register` comprobada.
- Login maquetado y navegación a `/login` comprobada.
- Perfil maquetado y navegación a `/profile` comprobada.
- `FormField` reutilizado en las tres pantallas.
- `FormMessage` integrado en Login y Register.
- Registro controlado y validado localmente.
- Login controlado y validado localmente.
- Compilaciones de Vite y TypeScript correctas tras los cambios comunicados.
- Introducir correo con formato incorrecto.
- Introducir contraseña de menos de ocho caracteres.
- Introducir contraseñas diferentes.
- Comprobar mensaje de éxito con datos válidos, sin crear cuenta.
- Comprobar mensaje de validación de login sin iniciar sesión.
- Verificar que los campos de Profile siguen siendo de solo lectura.

### Casos recomendados para la revisión final

- Enviar registro vacío y comprobar los errores.
- Enviar login vacío y comprobar errores.
- Revisar navegación con teclado, mensajes accesibles y diseño móvil.

Estos casos se registrarán con resultados y evidencias en `docs/testing.md` cuando se realice la revisión de pruebas.

## 9. Limitaciones y siguientes fases

**Primera fase:** las pantallas son una demostración. No hay creación de usuarios, verificación de contraseñas, sesiones reales ni edición persistente de perfiles.

**F2-06:** Context API permitirá seleccionar usuarios ficticios con roles `user` y `admin`, para probar la navegación y los estados visuales de la aplicación.

**Segunda fase con PostgreSQL:** se incorporarán registro e inicio de sesión reales, almacenamiento seguro de credenciales en el backend, autorización y actualización persistente del perfil. Los formularios del frontend podrán conservar su estructura reutilizable y conectar sus envíos a una API validada.

## 10. Relación con el ejercicio

Esta implementación cubre el apartado de **formularios e interacción** del Ejercicio 5: formularios controlados con React, gestión del estado de los inputs, validación básica, mensajes de error o confirmación y documentación de ejemplos en `docs/forms.md`.

El documento se actualizará si cambian los formularios o sus reglas durante el desarrollo.
