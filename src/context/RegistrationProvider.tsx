import { useRef, useState, type ReactNode } from "react";

import type { Registration } from "../types/registration";

import { RegistrationContext } from "./RegistrationContext";
import { useContext } from "react";
import { DemoUserContext } from "./DemoUserContext";

interface RegistrationProviderProps {
    children: ReactNode;
}

export default function RegistrationProvider({
    children,
}: RegistrationProviderProps) {
    const demoUserContext = useContext(DemoUserContext);

    if (!demoUserContext) {
        throw new Error("DemoUserContext no está disponible.");
    }

    const { users } = demoUserContext;

    const [registrations, setRegistrations] =
        useState<Registration[]>([]);
    const nextRegistrationId = useRef(1);

    // Comprobar si un usuario está inscrito
    function isRegistered(userId: number, activityId: number) {
        return registrations.some(
            (registration) =>
                registration.userId === userId &&
                registration.activityId === activityId &&
                registration.status === "confirmed"
        );
    }

    // Calcular plazas disponibles
    function getAvailablePlaces(
        activityId: number,
        capacity: number
    ) {
        const occupied = registrations.filter(
            (registration) =>
                registration.activityId === activityId &&
                registration.status === "confirmed"
        ).length;

        return Math.max(0, capacity - occupied);
    }

    // Inscribir usuario
    function register(
        userId: number,
        activityId: number,
        capacity: number
    ) {

        const user = users.find(
            (user) => user.id === userId
        );
        if (!user) {
            throw new Error("El usuario no existe.");
        }

        if (user.status === "blocked") {
            throw new Error(
                "No puedes inscribirte porque tu usuario está bloqueado."
            );
        }

        if (isRegistered(userId, activityId)) {
            throw new Error(
                "Ya estás inscrito en esta actividad."
            );
        }

        if (getAvailablePlaces(activityId, capacity) <= 0) {
            throw new Error(
                "No quedan plazas disponibles."
            );
        }

        const previousRegistration = registrations.find(
            (registration) =>
                registration.userId === userId &&
                registration.activityId === activityId &&
                registration.status === "cancelled"
        );

        // Si ya estuvo inscrito, reactivamos su inscripción
        if (previousRegistration) {
            setRegistrations((previous) =>
                previous.map((registration) =>
                    registration.id === previousRegistration.id
                        ? {
                            ...registration,
                            status: "confirmed",
                            registeredAt: new Date().toISOString(),
                        }
                        : registration
                )
            );

            return;
        }

        const newRegistration: Registration = {
            id: nextRegistrationId.current++,
            userId,
            activityId,
            registeredAt: new Date().toISOString(),
            status: "confirmed",
        };

        setRegistrations((previous) => [
            ...previous,
            newRegistration,
        ]);
    }

    // Cancelar inscripción
    function cancelRegistration(
        userId: number,
        activityId: number
    ) {
        setRegistrations((previous) =>
            previous.map((registration) =>
                registration.userId === userId &&
                    registration.activityId === activityId &&
                    registration.status === "confirmed"
                    ? { ...registration, status: "cancelled" }
                    : registration
            )
        );
    }

    return (
        <RegistrationContext.Provider
            value={{
                registrations,
                register,
                cancelRegistration,
                isRegistered,
                getAvailablePlaces,
            }}
        >
            {children}
        </RegistrationContext.Provider>
    );
}