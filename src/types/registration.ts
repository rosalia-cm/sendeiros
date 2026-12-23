// Representa la inscripción de un usario en una actividad
// Definido para la futura DB

export type RegistrationStatus =
  | "confirmed"
  | "cancelled";

export interface Registration {
  id: number;
  userId: number;
  activityId: number;
  registeredAt: string;
  status: RegistrationStatus;
}

// El backend comprobará que un usuario no pueda tener dos inscripciones activas en la misma actividad.
