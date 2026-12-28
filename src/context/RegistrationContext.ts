import { createContext } from "react";
import type { Registration } from "../types/registration";

export interface RegistrationContextType {
    registrations: Registration[];

    register: (
        userId: number,
        activityId: number,
        capacity: number
    ) => void;

    cancelRegistration: (
        userId: number,
        activityId: number
    ) => void;

    isRegistered: (
        userId: number,
        activityId: number
    ) => boolean;

    getAvailablePlaces: (
        activityId: number,
        capacity: number
    ) => number;
}

export const RegistrationContext =
    createContext<RegistrationContextType | null>(null);