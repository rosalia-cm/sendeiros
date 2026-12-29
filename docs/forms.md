# Formularios e interacción

## 1. Alcance

Los formularios utilizan React controlado, TypeScript y componentes de Tailwind.

- `Register` valida registro demostrativo.
- `LoginPanel` valida acceso demostrativo y permite seleccionar un usuario ficticio.
- `Profile` muestra datos de solo lectura.
- `ActivityForm` crea y edita actividades.

Ninguno de los formularios de autenticación crea credenciales o inicia una sesión real.

## 2. Componentes reutilizables

`FormField` combina etiqueta, input, estilos y errores. Relaciona sus elementos con `id`, `htmlFor`, `aria-invalid` y `aria-describedby`.

`FormMessage` muestra mensajes de éxito, error o información. Los errores usan `role="alert"` y los demás estados `role="status"`.

La relación de estos componentes con el resto del proyecto está en [components.md](./components.md).

## 3. Registro

Campos controlados:

- Nombre obligatorio.
- Correo obligatorio y con formato básico.
- Contraseña de al menos ocho caracteres.
- Confirmación igual a la contraseña.

La validación se realiza al enviar y los errores se muestran junto a los campos. Un envío válido indica que los datos son correctos, no que se haya creado una cuenta.

## 4. Inicio de sesión

`LoginPanel` valida correo y contraseña sin comprobarlos contra el backend. Debajo incorpora un selector de usuarios ficticios:

1. El usuario elige un usuario.
2. `selectUser()` actualiza `DemoUserContext`.
3. React Router navega a `/feed`.

## 5. Perfil

El perfil reutiliza `FormField` con `readOnly`. El botón de guardar permanece deshabilitado. La edición real requerirá autenticación, validación del servidor y persistencia.

## 6. Formulario de actividad

`ActivityForm` reutiliza el mismo componente en creación y edición.

Valida:

- Campos obligatorios.
- Distancia mayor que cero.
- Aforo entero positivo.
- Fecha válida.
- Nombre y URL válidos en enlaces externos.

Antes de guardar convierte la fecha local a ISO. Envía los datos mediante la función `onSubmit` proporcionada por `ActivityFormPage`.

## 7. Accesibilidad

- Etiquetas asociadas a cada campo.
- Errores anunciados mediante roles apropiados.
- `noValidate` permite controlar la presentación desde React.
- Los botones indican el estado de envío.
- Los selectores deben mantener etiquetas visibles.

Las mejoras pendientes y las pruebas están recogidas en [testing.md](./testing.md).
