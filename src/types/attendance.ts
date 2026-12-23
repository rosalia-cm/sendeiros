// Sirve para registrar si un usuario ha asistido a una actividad.
// Definido para la futura DB.

export type AttendanceStatus =
  | "pending"
  | "attended"
  | "absent";

export interface Attendance {
  id: number;
  registrationId: number;
  status: AttendanceStatus;
  recordedAt: string | null; // Fecha en la que se registró la asistencia, null mientras no se registra.
}