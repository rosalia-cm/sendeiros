# Sendeiros: catálogo interactivo de rutas de senderismo

## 1. Descripción del proyecto

**Sendeiros** es una aplicación web para descubrir y organizar rutas de senderismo de Galicia. Presenta un catálogo visual de senderos con fotografías e información práctica y permite guardar favoritos y gestionar las fichas de las rutas.

Se desarrolla como proyecto académico del **Ejercicio 5: Integración y despliegue de tu propia idea con React**. Su alcance es deliberadamente reducido para centrarse en la integración de frontend, API REST y backend.

## 2. Problema que intenta resolver

La información sobre rutas de senderismo puede estar dispersa y resultar poco cómoda de consultar. Sendeiros pretende reunir en una interfaz sencilla una selección de senderos y facilitar su búsqueda por nombre y dificultad, así como la consulta de sus características principales.

## 3. Usuarios objetivo

- **Personas aficionadas al senderismo**, especialmente quienes buscan rutas en Galicia y desean consultar información básica antes de elegir una.
- **Usuarios que quieran organizar sus rutas favoritas** desde el navegador.
- **Usuario de demostración que gestiona el catálogo**, creando, editando o eliminando fichas. Esta zona no tendrá autenticación ni permisos reales en la primera versión.

## 4. Funcionalidades principales (MVP)

1. **Catálogo de senderos:** mostrar tarjetas con fotografía, nombre, descripción breve, distancia y dificultad.
2. **Detalle del sendero:** consultar información ampliada de cada ruta.
3. **Búsqueda y filtros:** buscar por nombre y filtrar por dificultad.
4. **Favoritos:** marcar y desmarcar senderos favoritos y consultarlos en una página propia.
5. **Gestión del catálogo (CRUD):** crear, consultar, editar y eliminar senderos mediante formularios conectados a la API REST.
6. **Navegación:** acceder al catálogo directamente desde `/`, al detalle de un sendero, a favoritos y a la zona de gestión; incluir una página 404.
7. **Estados y validaciones:** mostrar carga, errores y confirmaciones, y validar los datos básicos de los formularios.

## 5. Funcionalidades opcionales

Estas mejoras solo se incorporarán si queda tiempo después de completar los requisitos obligatorios:

- Ordenar senderos por distancia o nombre.
- Añadir filtros adicionales, por ejemplo por longitud.
- Incorporar pequeñas animaciones o transiciones en las tarjetas.
- Mejorar la presentación de las fichas con información complementaria.

## 6. Alcance técnico y almacenamiento

- **Frontend:** React, TypeScript, Tailwind CSS, Vite y React Router.
- **Comunicación:** cliente HTTP tipado con Fetch.
- **Backend:** Node.js y Express con API REST y separación en rutas HTTP, controladores y servicios.
- **Datos del catálogo:** ejemplos iniciales almacenados en memoria en el backend. Las operaciones CRUD modificarán esos datos durante la ejecución, pero los cambios se perderán al reiniciar el servidor.
- **Favoritos:** identificadores almacenados en LocalStorage del navegador. Los datos completos de los senderos se obtendrán de la API.
- **Fotografías:** imágenes estáticas incluidas en `public/images/`; el catálogo guardará la ruta de cada imagen. No se implementará subida de archivos.
- **Base de datos:** no se utilizará en esta primera versión.

La aplicación utilizará datos ficticios o de demostración. La zona de gestión no será adecuada para administrar contenido real sin autenticación y persistencia duradera. El comportamiento del almacenamiento en memoria durante el despliegue se revisará y documentará, ya que no garantiza conservación de cambios entre ejecuciones.

## 7. Páginas previstas

| URL | Página | Finalidad |
| --- | --- | --- |
| `/` | `Trails` | Catálogo, búsqueda y filtros |
| `/trails/:id` | `TrailDetail` | Detalle de un sendero |
| `/favorites` | `Favorites` | Senderos marcados como favoritos |
| `/manage` | `ManageTrails` | Formularios y acciones CRUD |
| `*` | `NotFound` | Página de error 404 |

En el código, **Trail** identificará un sendero; **Route** se reservará para rutas de navegación o endpoints HTTP.

## 8. Posibles mejoras futuras

Si el proyecto evoluciona hacia una aplicación para una asociación de senderismo, podrían incorporarse:

- Base de datos PostgreSQL para conservar rutas, socios e inscripciones.
- Autenticación y perfiles de visitante, socio y administrador.
- Publicación de rutas con varias fotografías y comentarios asociados.
- Inscripciones de socios en actividades programadas.
- Gestión de cuotas y registro manual de pagos de transporte o comida, sin pasarela de pagos.
- Carga de imágenes desde la zona de administración.

Estas funcionalidades **quedan fuera del ejercicio actual** para mantener un MVP sencillo y realizable.

## 9. Objetivo del entregable

Publicar en GitHub un proyecto claro y documentado que demuestre el uso de componentes reutilizables, hooks y Context API de React, navegación, formularios, TypeScript, peticiones HTTP, una API REST por capas, pruebas manuales y despliegue.
