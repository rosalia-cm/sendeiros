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

// Datos necesarios para crear una actividad.
// El identificador lo genera el backend.
export type CreateActivityInput = Omit<Activity, "id">;

// Datos que se pueden modificar de una actividad.
// Todos los campos son opcionales, excepto el id,
// que no se puede modificar.
export type UpdateActivityInput = Partial<CreateActivityInput>;