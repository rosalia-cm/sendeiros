// Representa a una persona registrada en Sendeiros.
// Definido para la futura DB

export type UserRole = "user" | "admin";

export type UserStatus = "active" | "blocked";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

// No incluimos la contraseña. Cuando incorporemos PostgreSQL, 
// el backend tendrá un modelo adicional con la contraseña protegida mediante un hash.