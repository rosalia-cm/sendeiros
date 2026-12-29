import FormField from "../components/forms/FormField";

import { useDemoUser } from "../hooks/useDemoUser";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import { RegistrationContext } from "../context/RegistrationContext";
import { getActivities } from "../api/activities";
import type { Activity } from "../types/activity";

const TODAY = new Date();

export default function Profile() {

    const { user } = useDemoUser();

    const registrationContext = useContext(RegistrationContext);

    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let active = true;

        getActivities()
            .then((data) => {
                if (active) {
                    setActivities(data);
                    setError(null);
                }
            })
            .catch(() => {
                if (active) {
                    setError("No se pudieron cargar las estadísticas.");
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    if (!registrationContext) {
        throw new Error("RegistrationContext no está disponible.");
    }

    const { registrations } = registrationContext;

    if (!user) {
        return (
            <section className="mx-auto max-w-2xl py-8 text-center">
                <h1 className="text-2xl font-bold">Mi perfil</h1>

                <p className="mt-4 text-gray-600">
                    Selecciona un usuario de demostración para consultar su perfil.
                </p>
            </section>
        );
    }

    const userRegistrations = registrations.filter(
        (registration) => registration.userId === user.id
    );



    const upcomingCount = userRegistrations.filter((registration) => {
        if (registration.status !== "confirmed") {
            return false;
        }

        const activity = activities.find(
            (activity) => activity.id === registration.activityId
        );

        const today = TODAY;

        return activity && new Date(activity.date) >= today;
    }).length;

    const pastCount = userRegistrations.filter((registration) => {
        if (registration.status !== "confirmed") {
            return false;
        }

        const activity = activities.find(
            (activity) => activity.id === registration.activityId
        );

        const today = TODAY;
        
        return activity  && new Date(activity.date) < today;
    }).length;

    const cancelledCount = userRegistrations.filter(
        (registration) => registration.status === "cancelled"
    ).length;

    const initial = user.name.charAt(0).toUpperCase();

    return (
        <section className="mx-auto max-w-2xl py-4">

            {/* Título */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text-primary">
                    Mi perfil
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Consulta y gestiona tu información personal.
                </p>
            </div>

            {/* Tarjeta de perfil */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-surface">

                {/* Información del usuario */}
                <div className="flex flex-col items-center gap-4 border-b border-gray-200 p-6 sm:flex-row">

                    {/* Avatar */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-info text-3xl font-bold text-text-primary">
                        {initial}
                    </div>

                    <div className="text-center sm:text-left">
                        <h2 className="text-xl font-semibold">
                            {user.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-600">
                            {user.email}
                        </p>

                        {/* Rol y estado */}
                        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

                            <span className="rounded-full bg-trail-tag px-3 py-1 text-xs font-medium">
                                {user.role === "admin" ? "Administrador" : "Usuario"}
                            </span>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${user.status === "active"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                    }`}
                            >
                                {user.status === "active" ? "Activo" : "Bloqueado"}
                            </span>

                        </div>
                    </div>
                </div>

                {/* Formulario (de momento readOnly) */}
                <div className="p-6">
                    <h3 className="mb-5 text-lg font-semibold">
                        Información personal
                    </h3>

                    <form className="space-y-5">

                        <FormField
                            id="profileName"
                            name="name"
                            label="Nombre completo"
                            type="text"
                            value={user.name}
                            readOnly
                            className="bg-background text-gray-700"
                        />

                        <FormField
                            id="profileEmail"
                            name="email"
                            label="Correo electrónico"
                            type="email"
                            value={user.email}
                            readOnly
                            className="bg-background text-gray-700"
                        />

                        <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed rounded-lg bg-primary px-4 py-3 font-semibold text-white opacity-60 sm:w-auto"
                        >
                            Guardar cambios
                        </button>

                        <p className="text-xs text-gray-500">
                            La edición del perfil estará disponible en una próxima versión.
                        </p>

                    </form>
                </div>
            </div>
            {/* Estadísticas del usuario */}
            <div className="mt-8 space-y-5">

                <div>
                    <h2 className="text-xl font-bold text-text-primary">
                        Mis estadísticas
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        Resumen de tus actividades en Sendeiros.
                    </p>
                </div>

                {loading && (
                    <p role="status" className="text-gray-600">
                        Cargando estadísticas...
                    </p>
                )}

                {error && (
                    <p role="alert" className="text-red-700">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <div className="grid gap-4 sm:grid-cols-3">

                        <div className="rounded-xl border border-gray-200 bg-surface p-5">
                            <p className="text-sm text-gray-600">
                                Próximas actividades
                            </p>
                            <p className="mt-2 text-3xl font-bold text-primary">
                                {upcomingCount}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-surface p-5">
                            <p className="text-sm text-gray-600">
                                Actividades anteriores
                            </p>
                            <p className="mt-2 text-3xl font-bold text-primary">
                                {pastCount}
                            </p>
                        </div>

                        <div className="rounded-xl border border-gray-200 bg-surface p-5">
                            <p className="text-sm text-gray-600">
                                Inscripciones canceladas
                            </p>
                            <p className="mt-2 text-3xl font-bold text-primary">
                                {cancelledCount}
                            </p>
                        </div>

                    </div>
                )}

                <div className="rounded-xl bg-info/20 p-5">
                    <h3 className="font-semibold">
                        Actividades realizadas y kilómetros recorridos
                    </h3>

                    <p className="mt-2 text-sm text-gray-600">
                        Estas estadísticas estarán disponibles cuando
                        incorporemos el registro de asistencias.
                    </p>
                </div>

                <Link
                    to="/my-activities"
                    className="inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90"
                >
                    Ver mis rutas
                </Link>

            </div>
        </section>
    );
}