// Cuando incorporemos PostgreSQL, trasladaremos los datos y las operaciones al backend.

import type { User } from "../types/user";

export const mockUsers: User[] = [
  {
    id: 1,
    name: "Ana García",
    email: "ana@example.com",
    role: "admin",
    status: "active"
  },
  {
    id: 2,
    name: "Carlos López",
    email: "carlos@example.com",
    role: "user",
    status: "active"
  },
  {
    id: 3,
    name: "Laura Fernández",
    email: "laura@example.com",
    role: "user",
    status: "blocked"
  },
  {
    id: 4,
    name: "Pedro Martínez",
    email: "pedro@example.com",
    role: "user",
    status: "active"
  }
];