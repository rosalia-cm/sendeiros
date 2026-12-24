# Evidencias de pruebas de la API

## Ejecución local

- **Fecha:** 2026-12-24
- **Base URL:** `http://localhost:3000/api/v1`
- **Método de envío:** solicitudes HTTP con PowerShell `Invoke-WebRequest`.
- **Nota:** estas evidencias no se ejecutaron desde Thunder Client.

| Método | URL | Cuerpo enviado | Código observado | Resultado |
| --- | --- | --- | --- | --- |
| `GET` | `/health` | Ninguno | `200` | Correcto; servidor disponible. |
| `GET` | `/activities` | Ninguno | `200` | Correcto; devuelve la lista de actividades. |
| `GET` | `/activities/1` | Ninguno | `200` | Correcto; devuelve la actividad existente. |
| `GET` | `/activities/nope` | Ninguno | `400` | Correcto; rechaza un identificador inválido. |
| `GET` | `/activities/99999` | Ninguno | `404` | Correcto; indica que la actividad no existe. |
| `POST` | `/activities` | JSON válido A | `201` | Correcto; crea la actividad y devuelve `trailDescription`. |
| `POST` | `/activities` | `{}` | `400` | Correcto; rechaza los campos obligatorios ausentes. |
| `PATCH` | `/activities/:id` | JSON válido B | `200` | Correcto; actualiza el resumen de la actividad creada. |
| `PATCH` | `/activities/:id` | `{}` | `400` | Correcto; rechaza un cuerpo vacío. |
| `DELETE` | `/activities/:id` | Ninguno | `204` | Correcto; elimina la actividad creada, sin cuerpo de respuesta. |
| `GET` | `/activities/:id` | Ninguno | `404` | Correcto; confirma que la actividad eliminada ya no existe. |

En las solicitudes posteriores al `POST`, `:id` corresponde al identificador asignado por la API a la actividad de prueba. El registro temporal se eliminó durante la prueba.

### Cuerpo A — creación válida

```json
{
  "title": "API test",
  "summary": "Summary",
  "description": "Description",
  "date": "2027-03-10T09:00:00Z",
  "location": "A Coruna",
  "trailDescription": "Circular route",
  "distanceKm": 8,
  "difficulty": "Media",
  "trailType": "circular",
  "capacity": 10,
  "imageUrls": [],
  "externalLinks": []
}
```

### Cuerpo B — actualización válida

```json
{
  "summary": "Updated summary"
}
```
