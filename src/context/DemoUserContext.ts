import { createContext } from "react";
import type { User } from "../types/user";

export interface DemoUserContextType {
  user: User | null;
  selectUser: (userId: number) => void;
  logout: () => void;
}

export const DemoUserContext =
  createContext<DemoUserContextType | null>(null);
