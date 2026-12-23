// Cuando incorporemos PostgreSQL, trasladaremos los datos y las operaciones al backend.

import type { Attendance } from "../types/attendance";

export const mockAttendances: Attendance[] = [
  {
    id: 1,
    registrationId: 3,
    status: "attended",
    recordedAt: "2026-10-18T18:00:00+02:00"
  },
  {
    id: 2,
    registrationId: 4,
    status: "absent",
    recordedAt: "2026-10-18T18:00:00+02:00"
  },
  {
    id: 3,
    registrationId: 5,
    status: "attended",
    recordedAt: "2026-11-15T18:00:00+01:00"
  }
];