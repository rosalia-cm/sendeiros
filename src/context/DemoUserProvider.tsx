import { useState, type ReactNode } from "react";

import type { User } from "../types/user";
import { mockUsers } from "../data/users";
import { DemoUserContext } from "./DemoUserContext";

interface DemoUserProviderProps {
  children: ReactNode;
}

export default function DemoUserProvider({
  children,
}: DemoUserProviderProps) {

  // Guardamos el usuario seleccionado
  const [user, setUser] = useState<User | null>(null);

  // Seleccionar usuario ficticio
  function selectUser(userId: number) {
    const selectedUser = mockUsers.find(
      (user) => user.id === userId
    );

    if (selectedUser) {
      setUser(selectedUser);
    }
  }

  // Cerrar la sesión simulada
  function logout() {
    setUser(null);
  }

  return (
    <DemoUserContext.Provider //permite que todos los componentes descendisntes accedan a:
      value={{
        user, // usuario seleccionado
        selectUser, // función para cambiar de usuario
        logout, // función para cerrar la sesión simulada
      }}
    >
      {children}
    </DemoUserContext.Provider>
  );
}