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

  // Usuarios de demostración
  const [users, setUsers] = useState<User[]>(mockUsers);

  // Identificador del usuario seleccionado
  const [selectedUserId, setSelectedUserId] =
    useState<number | null>(null);

  // Usuario activo, obtenido del listado actualizado
  const user = users.find(
    (user) => user.id === selectedUserId
  ) ?? null;

  function selectUser(userId: number) {
    const selectedUser = users.find(
      (user) => user.id === userId
    );

    if (selectedUser) {
      setSelectedUserId(userId);
    }
  }

  function logout() {
    setSelectedUserId(null);
  }

  function blockUser(userId: number) {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? { ...user, status: "blocked" }
          : user
      )
    );
  }

  function unblockUser(userId: number) {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === userId
          ? { ...user, status: "active" }
          : user
      )
    );
  }

  return (
    <DemoUserContext.Provider
      value={{
        user,
        users,
        selectUser,
        logout,
        blockUser,
        unblockUser,
      }}
    >
      {children}
    </DemoUserContext.Provider>
  );
}