import { createContext } from "react";
import type { User } from "../types/user";

export interface DemoUserContextType {
  user: User | null;
  users: User[]; // Listado compartido de usuarios

  selectUser: (userId: number) => void;
  logout: () => void;

  blockUser: (userId: number) => void; // Cambia el estado a blocked
  unblockUser: (userId: number) => void; // Cambia el estado a active
}

export const DemoUserContext =
  createContext<DemoUserContextType | null>(null);