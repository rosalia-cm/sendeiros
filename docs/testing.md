# Pruebas y mejoras de Sendeiros

## 1. Objetivo

Este documento recoge las pruebas manuales realizadas durante la primera versión académica de **Sendeiros**, una aplicación para una comunidad de senderismo. Se han comprobado la navegación, las actividades, las inscripciones simuladas, la administración, el perfil y la adaptación a diferentes pantallas. También se registran las incidencias corregidas y las verificaciones técnicas.

## 2. Entorno y alcance

- **Frontend:** React, TypeScript, Vite, Tailwind CSS y React Router.
- **Calendario:** React DayPicker.
- **Backend:** Node.js, Express y API REST de actividades.
- **Entorno de pruebas funcionales:** desarrollo local, con frontend y backend ejecutándose por separado.
- **Herramientas:** navegador y sus herramientas de desarrollo, Oxlint, compilación con TypeScript y Vite.
- **Tipo de pruebas:** manuales, funcionales, responsive y comprobaciones estáticas/de compilación.

Los resultados se basan en las comprobaciones manuales realizadas durante el desarrollo. No se han realizado pruebas automatizadas de integración o de extremo a extremo.

## 3. Pruebas funcionales

Las tablas siguientes forman el catálogo de comprobaciones funcionales. Los resultados descritos proceden de pruebas manuales, no de una suite automatizada reproducible.

### A. Acceso y navegación

| ID | Comprobación | Resultado esperado | Resultado |
|---|---|---|---|
| A-01 | Abrir `/` sin usuario seleccionado | Mostrar la landing pública | Superada |
| A-02 | Acceder a `/feed` sin sesión simulada | Redirigir a la landing | Superada |
| A-03 | Entrar con usuario de demostración | Abrir el feed | Superada |
| A-04 | Pulsar Inicio o el logotipo | Volver al feed | Superada |
| A-05 | Cerrar sesión | Regresar a la landing | Superada |
| A-06 | Acceder a `/admin` como usuario normal | Impedir el acceso a administración | Superada |
| A-07 | Acceder como administrador | Mostrar el panel administrativo | Superada |

### B. Actividades y formularios

| ID | Comprobación | Resultado esperado | Resultado |
|---|---|---|---|
| B-01 | Abrir el feed | Mostrar las actividades obtenidas de la API | Superada |
| B-02 | Abrir el detalle | Mostrar la información de la actividad | Superada |
| B-03 | Crear actividad válida | Guardar mediante POST | Superada |
| B-04 | Editar actividad | Actualizar mediante PATCH | Superada |
| B-05 | Eliminar actividad | Solicitar confirmación y eliminar mediante DELETE | Superada |
| B-06 | Introducir un enlace externo inválido | Impedir el guardado y mostrar error | Superada |
| B-07 | Simular un fallo de consulta | Mostrar error y permitir reintentar | Superada |

### C. Calendario e inscripciones

| ID | Comprobación | Resultado esperado | Resultado |
|---|---|---|---|
| C-01 | Abrir el calendario | Mostrar calendario mensual en español | Superada |
| C-02 | Seleccionar un día | Mostrar sus actividades | Superada |
| C-03 | Inscribirse | Confirmar la inscripción y reducir plazas | Superada |
| C-04 | Cancelar inscripción | Liberar una plaza | Superada |
| C-05 | Intentar inscripción duplicada | No permitir duplicados | Superada |
| C-06 | Intentar inscribirse con usuario bloqueado | Impedir la inscripción | Superada |
| C-07 | Consultar «Mis rutas» | Mostrar las inscripciones del usuario seleccionado | Superada |

### D. Administración

| ID | Comprobación | Resultado esperado | Resultado |
|---|---|---|---|
| D-01 | Abrir panel de administración | Mostrar accesos a las secciones | Superada |
| D-02 | Consultar participantes | Mostrar inscritos y plazas | Superada |
| D-03 | Registrar asistencia | Cambiar estado entre pendiente, asistió y no asistió | Superada |
| D-04 | Bloquear usuario | Actualizar estado a bloqueado | Superada |
| D-05 | Intentar inscripción de usuario bloqueado | Impedir la inscripción | Superada |
| D-06 | Desbloquear usuario | Permitir nuevamente la inscripción | Superada |

### E. Perfil

| ID | Comprobación | Resultado esperado | Resultado |
|---|---|---|---|
| E-01 | Abrir perfil | Mostrar datos del usuario seleccionado | Superada |
| E-02 | Inscribirse en actividad | Actualizar estadísticas de inscripciones | Superada |
| E-03 | Cancelar inscripción | Actualizar contador de cancelaciones | Superada |
| E-04 | Cambiar de usuario | Mostrar datos y estadísticas correspondientes | Superada |

**Nota:** las actividades realizadas y los kilómetros recorridos no se calculan todavía; se han pospuesto hasta incorporar una base de datos y asistencias persistentes.

## 4. Revisión responsive

Se revisaron las páginas principales en la vista adaptable del navegador: landing y acceso, feed, detalle, calendario, «Mis rutas», perfil, panel de administración, gestión de actividades y formularios, participantes y usuarios.

Las anchuras propuestas para la revisión fueron **320, 375, 430, 768 y 1280 px**. Se detectó una incidencia en el calendario a **320 px**.

### Incidencia R-01: calendario cortado a 320 px

**Problema detectado:** a 320 px, la cuadrícula de React DayPicker y el bloque «Actividades del día» sobresalían del ancho disponible.

**Archivos modificados:**
- `src/pages/ActivityCalendar.tsx`
- `src/index.css`

**Correcciones aplicadas:**
- Distribución en una columna en móvil y dos columnas solo en pantallas grandes.
- `min-w-0` en contenedores para permitir su contracción.
- Menor separación y padding en pantallas pequeñas.
- Clase específica `activity-calendar-picker` y variables CSS de React DayPicker para compactar las celdas y botones en móvil.

**Verificación posterior:** a 320 px, la cuadrícula midió **224 px** dentro de una tarjeta de **288 px**; el listado de actividades apareció debajo y una actividad seleccionada se mostró completa.

**Estado:** resuelta. La compilación posterior fue correcta.

## 5. Calidad del código y compilación

### 5.1. Oxlint

Se ejecutó desde la raíz del frontend:

```bash
npm run lint
```

Durante la revisión se detectaron advertencias por JSX inaccesible en `ActivityForm.tsx` y por el uso de `new Date()` durante el renderizado. Un intento intermedio de corrección mediante `useEffect` produjo advertencias de `set-state-in-effect` y errores de orden de hooks. Se revisó esa solución y se corrigieron los problemas.

**Resultado final comunicado:**

```text
Found 0 warnings and 0 errors.
Finished in 14ms on 51 files with 116 rules using 16 threads.
```

### 5.2. Compilación del frontend

Se ejecutó:

```bash
npm run build
```

El comando ejecutó `tsc -b && vite build` y finalizó correctamente con **Vite 8.4.3**:

```text
826 modules transformed.
dist/index.html                   0.48 kB | gzip:   0.31 kB
dist/assets/index-B2VRpMlk.css   29.57 kB | gzip:   6.33 kB
dist/assets/index-CBc4EdVS.js   387.56 kB | gzip: 116.78 kB
built in 189ms
```

Estos tamaños corresponden a esa compilación concreta y pueden cambiar en futuras versiones.

### 5.3. Consola del navegador

Tras navegar por la aplicación con las herramientas de desarrollo abiertas, se confirmó que **no aparecieron mensajes en la consola**. No se observaron errores de JavaScript en esa revisión manual.

## 6. Comprobación de despliegue

Frontend y backend están desplegados como proyectos independientes en Vercel. Se verificó previamente que la API respondía en `/api/v1/health` y `/api/v1/activities`, y que el navegador realizaba la petición a actividades a la URL correcta con respuesta HTTP **200**.

Estas comprobaciones acreditan la conexión GET entre frontend y API en producción; **no equivalen a una verificación de persistencia del CRUD en Vercel**.

## 7. Limitaciones conocidas

- El acceso mediante usuarios de demostración no es autenticación real. Las restricciones de rutas y roles del frontend no sustituyen la autorización del servidor.
- Las actividades del backend se almacenan en memoria. En Vercel no se garantiza que las modificaciones sobrevivan entre ejecuciones o instancias.
- Inscripciones, bloqueos y asistencias son simulados; sus cambios no son persistentes.
- Las asistencias se registran en estado local de la página de administración y no alimentan todavía las estadísticas del perfil.
- Las estadísticas de actividades realizadas y kilómetros recorridos se han pospuesto a una fase con base de datos.
- No se implementará una segunda confirmación modal de inscripción en esta versión.

## 8. Conclusión

Las pruebas manuales funcionales de los bloques A a E se completaron satisfactoriamente. La incidencia responsive del calendario a 320 px se corrigió y se verificó de nuevo. La revisión final de Oxlint terminó sin advertencias ni errores, la compilación de producción del frontend fue correcta y no se observaron mensajes en la consola durante la navegación revisada.

La primera versión cumple los flujos demostrativos previstos, con las limitaciones de seguridad y persistencia indicadas. Quedan como mejoras futuras la base de datos, la autenticación real y las estadísticas basadas en asistencias persistentes.

---

## Pruebas de Sendeiros V2: persistencia de actividades

### Entorno de pruebas

- Frontend: React y Vite en local.
- Backend: Express y TypeScript en local.
- Base de datos: PostgreSQL en Neon, rama `development`.
- ORM: Prisma 8.0.1.
- Tipo de pruebas: manuales y funcionales.

### Pruebas realizadas

| Prueba | Resultado |
|--------|-----------|
| Consultar actividades con la tabla vacía | Superada |
| Crear una actividad desde administración | Superada |
| Visualizar la actividad en el feed | Superada |
| Editar una actividad existente | Superada |
| Reiniciar Express y comprobar la persistencia | Superada |
| Eliminar una actividad | Superada |
| Comprobar que desaparece del listado | Superada |

### Incidencias y observaciones

- Las descripciones no conservan visualmente los saltos de línea. Se pospone su corrección.
- No se probaron fotografías ni enlaces externos.
- Las pruebas se realizaron exclusivamente en desarrollo local, sin desplegar la V2 en Vercel.

### Conclusión

Las pruebas manuales del CRUD fueron satisfactorias.
Se confirmó que las actividades se almacenan en PostgreSQL
y permanecen disponibles después de reiniciar Express.

La persistencia de actividades de Sendeiros V2 funciona
correctamente en el entorno de desarrollo.