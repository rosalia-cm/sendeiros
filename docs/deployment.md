# Despliegue de Sendeiros

## 1. Objetivo

Documentar la publicación de Sendeiros, aplicación fullstack desarrollada con React, TypeScript y Vite en el frontend, y Node.js, Express y TypeScript en el backend. Ambos proyectos están en el mismo repositorio GitHub, pero se despliegan como proyectos independientes en Vercel.

## 2. Repositorio y proyectos

- Repositorio: [rosalia-cm/sendeiros](https://github.com/rosalia-cm/sendeiros), rama `main`.
- Frontend: proyecto Vercel `sendeiros`, [abrir aplicación](https://sendeiros.vercel.app).
- Backend: proyecto Vercel `sendeiros-api`, [consultar API de actividades](https://sendeiros-q8jk.vercel.app/api/v1/activities).

El frontend se publica desde la raíz del repositorio y el backend desde `server/`. Cada uno dispone de su propio `package.json` y archivo de bloqueo de dependencias.

## 3. Configuración del proyecto

### Frontend

- `package.json`: dependencias y scripts de Vite.
- `vite.config.ts`: plugins de React y Tailwind CSS, además del proxy de desarrollo `/api` hacia Express local.
- `src/api/client.ts`: centraliza las solicitudes HTTP y utiliza la URL base de la API.
- `vercel.json`: configuración de reescritura para permitir que las rutas de React Router funcionen al recargar una URL interna.

La compilación de producción se realiza con `npm run build`, que ejecuta TypeScript y Vite y genera `dist/`.

### Backend

- `server/src/app.ts`: configura Express, JSON, CORS, la ruta de salud y las rutas de actividades; exporta `app`.
- `server/src/index.ts`: arranca el servidor local mediante `app.listen()`.
- `server/package.json`: dependencias propias de Express y scripts `dev`, `build`, `start` y `typecheck`.
- `server/tsconfig.json`: compilación TypeScript con módulos `NodeNext`, `rootDir: ./src` y `outDir: ./dist`.

El despliegue utiliza la integración nativa de Express de Vercel con `server` como directorio raíz. El archivo auxiliar `server/api/index.ts` se propuso inicialmente, pero se descartó para evitar mantener otro punto de entrada. La aplicación Express se exporta desde `src/app.ts` sin iniciar `app.listen()` allí.

## 4. Configuración en Vercel

| Ajuste | Frontend | Backend |
|---|---|---|
| Proyecto | `sendeiros` | `sendeiros-api` |
| Repositorio | `rosalia-cm/sendeiros` | El mismo |
| Rama | `main` | `main` |
| Root Directory | Raíz (`./`) | `server` |
| Application Preset | Vite | Express |
| Salida frontend | `dist` | No se configura `dist` como salida estática |
| Variable principal | `VITE_API_URL` | `CORS_ORIGIN` |

Los comandos de instalación y compilación se dejaron en modo automático tras las pruebas de diagnóstico. Vercel instala las dependencias y construye cada proyecto desde su directorio raíz correspondiente.

### Variables de entorno

**Proyecto backend (`sendeiros-api`):**

```env
CORS_ORIGIN=https://sendeiros.vercel.app
```

Esta variable indica a Express qué origen del navegador puede consumir la API mediante CORS. La URL debe coincidir exactamente con el origen real del frontend, sin ruta adicional.

**Proyecto frontend (`sendeiros`):**

```env
VITE_API_URL=https://sendeiros-q8jk.vercel.app/api/v1
```

Esta variable permite que el cliente HTTP de React apunte a la API publicada. Al comenzar por `VITE_`, su valor se incorpora al código del navegador durante la compilación: **no debe contener secretos**.

Después de añadir o cambiar variables de entorno en Vercel, es necesario generar un nuevo despliegue para que se apliquen.

## 5. Desarrollo y comprobación local

Se utilizan dos terminales independientes.

### Backend

Desde `C:\DAW\sendeiros\server`:

```bash
npm install
npm run dev
```

Express escucha por defecto en el puerto 3000. Para comprobar el endpoint de salud se puede abrir `http://localhost:3000/api/v1/health`.

Para validar el backend:

```bash
npm run typecheck
npm run build
```

Para ejecutar el código compilado:

```bash
npm run start
```

### Frontend

Desde `C:\DAW\sendeiros`:

```bash
npm install
npm run dev
```

Vite suele iniciar el frontend en `http://localhost:5173`. En desarrollo, el cliente utiliza la ruta relativa `/api/v1` y el proxy de Vite envía las peticiones al backend local.

Para validar y previsualizar la versión de producción:

```bash
npm run lint
npm run build
npm run preview
```

**Diferencia clave:** en local, el proxy de Vite conecta el navegador con Express; en producción, React llama al dominio público del backend y Express autoriza el origen mediante CORS.

## 6. Incidencia de compilación TypeScript en Vercel

### Error detectado

Durante los primeros despliegues del backend, Vercel ejecutaba `npm run build`, pero fallaba con:

```text
error TS2688: Cannot find type definition file for 'node'.
```

En local, `npm run build` y `npm run typecheck` funcionaban correctamente.

### Diagnóstico

Se comprobó que:

- `@types/node@26.6.12` estaba instalado en local.
- `server/package-lock.json` estaba versionado en Git.
- En Vercel, `npm ci --include=dev` instalaba las dependencias.
- El comando `npm ls @types/node` ejecutado en Vercel mostraba `@types/node@26.6.12`.

Por tanto, no se trataba simplemente de una dependencia ausente.

### Solución aplicada

Se añadió al `server/tsconfig.json`:

```json
"typeRoots": ["./node_modules/@types"]
```

Esto fija explícitamente la ubicación de los tipos del backend. Se mantuvo `@types/node` en `devDependencies`, junto con las herramientas de compilación.

Tras subir los cambios de `server/tsconfig.json`, `server/package.json` y `server/package-lock.json`, el despliegue del backend funcionó. Durante el diagnóstico se probaron comandos de instalación y compilación manuales, pero no fueron la solución definitiva.

## 7. Configuración y comprobación de CORS

Una vez desplegado el backend, se detectó que el navegador necesitaría autorización CORS para realizar peticiones desde el frontend alojado en otro dominio.

Se añadió la configuración CORS a `server/src/app.ts`, antes de registrar las rutas, y se configuró la variable `CORS_ORIGIN` en Vercel.

En local se verificó que la petición previa (*preflight*) respondía con estado **204** y la cabecera `Access-Control-Allow-Origin` correspondiente.

Después se publicaron los cambios del backend y se configuró `VITE_API_URL` en el frontend, seguido de un nuevo despliegue.

CORS regula el acceso desde navegadores, pero **no es un sistema de autenticación ni autorización**.

## 8. Comprobaciones en producción

Se verificaron los siguientes puntos:

1. El endpoint [salud de la API](https://sendeiros-q8jk.vercel.app/api/v1/health) respondió con `{"status":"ok"}`.
2. El endpoint [actividades](https://sendeiros-q8jk.vercel.app/api/v1/activities) devolvió la lista de actividades.
3. En las herramientas de desarrollador del navegador, la solicitud `GET /api/v1/activities` se dirigía a la URL correcta del backend y devolvía **HTTP 200**.

Estas pruebas confirman el despliegue de la API y la comunicación GET entre frontend y backend. No se ha documentado una prueba completa de persistencia de POST, PATCH y DELETE en producción.

## 9. Actualización de despliegues

Ambos proyectos están vinculados al repositorio de GitHub. El flujo habitual es:

```bash
git status
git add .
git commit -m "Descripcion del cambio"
git push origin main
```

Vercel puede iniciar nuevos despliegues al recibir cambios en `main`, según la configuración de cada proyecto. Se revisa el estado de cada despliegue y sus registros para confirmar que termina correctamente.

## 10. Limitaciones de la primera versión

- **Actividades:** Express mantiene los datos en memoria. En el entorno serverless de Vercel, las modificaciones pueden perderse entre ejecuciones o no compartirse entre instancias.
- **Usuarios:** el acceso es de demostración, sin autenticación real del backend.
- **Inscripciones, asistencias y bloqueos:** se simulan en React y no son persistentes.
- **Seguridad:** las restricciones de rutas y roles del frontend no sustituyen la protección de endpoints administrativos.
- **Mejoras futuras:** PostgreSQL, autenticación real y persistencia de inscripciones y asistencias.

## 11. Conclusión

Sendeiros quedó publicado con dos proyectos independientes de Vercel conectados a un mismo repositorio. La integración se resolvió mediante una URL de API configurable en el frontend y CORS en el backend. El principal problema técnico de despliegue fue la resolución de los tipos de Node.js durante la compilación de TypeScript, corregida mediante `typeRoots`.

La comprobación de salud y la petición GET de actividades en producción fueron satisfactorias. La primera versión se considera una demostración académica, no un sistema de gestión persistente ni con seguridad de producción.
