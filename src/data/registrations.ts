// Cuando incorporemos PostgreSQL, trasladaremos los datos y las operaciones al backend.

import type { Registration } from "../types/registration";

export const mockRegistrations: Registration[] = [
  {
    id: 1,
    userId: 2,
    activityId: 1,
    registeredAt: "2026-12-20T10:00:00+01:00",
    status: "confirmed"
  },
  {
    id: 2,
    userId: 3,
    activityId: 1,
    registeredAt: "2026-12-20T11:00:00+01:00",
    status: "confirmed"
  },
  {
    id: 3,
    userId: 2,
    activityId: 3,
    registeredAt: "2026-10-10T12:00:00+02:00",
    status: "confirmed"
  },
  {
    id: 4,
    userId: 3,
    activityId: 3,
    registeredAt: "2026-10-11T12:00:00+02:00",
    status: "confirmed"
  },
  {
    id: 5,
    userId: 2,
    activityId: 4,
    registeredAt: "2026-11-01T10:00:00+01:00",
    status: "confirmed"
  },
  {
    id: 6,
    userId: 4,
    activityId: 2,
    registeredAt: "2026-12-20T12:00:00+01:00",
    status: "confirmed"
  }
];