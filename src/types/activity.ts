// Representa una actividad completa.

export type Difficulty = "Fácil" | "Media" | "Alta";

export type TrailType = "lineal" | "circular";

// Permite asociar enlaces a la actividad
export interface ExternalLink {
  label: string;
  url: string;
}

export interface Activity {
  id: number;

  title: string;
  summary: string;
  description: string;

  date: string;
  location: string;
  trailDescription: string;

  distanceKm: number;
  difficulty: Difficulty;
  trailType: TrailType;

  capacity: number;

  imageUrls: string[];
  externalLinks: ExternalLink[];
}

// No guardaremos el número de inscritos como un campo permanente de Activity.
// Cuando incorporemos PostgreSQL, podremos obtenerlo a partir de las inscripciones confirmadas.