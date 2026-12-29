import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import { DemoUserContext } from "../context/DemoUserContext";
import { RegistrationContext } from "../context/RegistrationContext";
import { getActivities } from "../api/activities";

import type { Activity } from "../types/activity";
import type { Registration } from "../types/registration";


const TODAY = new Date();

export default function MyActivities() {
    const demoUserContext = useContext(DemoUserContext);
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
                    setError("No se pudieron cargar las actividades.");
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

    if (!demoUserContext || !registrationContext) {
        throw new Error("No se han encontrado los contextos necesarios.");
    }

    const { user } = demoUserContext;
    const { registrations } = registrationContext;

    if (!user) {
        return (
            <section className="mx-auto max-w-4xl">
                <h1 className="text-2xl font-bold">Mis rutas</h1>

                <p className="mt-4 text-gray-600">
                    Debes iniciar sesión para consultar tus rutas.
                </p>

                <Link
                    to="/login"
                    className="mt-4 inline-block font-semibold text-primary"
                >
                    Iniciar sesión
                </Link>
            </section>
        );
    }

    // Inscripciones del usuario seleccionado
    const userRegistrations = registrations.filter(
        (registration) => registration.userId === user.id
    );

    const today = TODAY;


    // Relacionar cada inscripción con su actividad
    const registeredActivities = userRegistrations
        .map((registration) => ({
            registration,
            activity: activities.find(
                (activity) => activity.id === registration.activityId
            ),
        }))
        .filter(
            (
                item
            ): item is {
                registration: Registration;
                activity: Activity;
            } => item.activity !== undefined
        );

    const upcoming = registeredActivities.filter(
        ({ registration, activity }) =>
            registration.status === "confirmed" &&
                       new Date(activity.date) >= today
    );

    const past = registeredActivities.filter(
        ({ registration, activity }) =>
            registration.status === "confirmed" &&
            new Date(activity.date) < today
    );

    const cancelled = registeredActivities.filter(
        ({ registration }) =>
            registration.status === "cancelled"
    );

    function renderActivities(
        items: typeof registeredActivities,
        emptyMessage: string
    ) {
        if (items.length === 0) {
            return (
                <p className="rounded-xl bg-surface p-5 text-gray-600">
                    {emptyMessage}
                </p>
            );
        }

        return (
            <div className="space-y-4">
                {items.map(({ activity, registration }) => (
                    <article
                        key={registration.id}
                        className="rounded-xl border border-gray-200 bg-surface p-5"
                    >
                        <h3 className="text-lg font-semibold">
                            {activity.title}
                        </h3>

                        <p className="mt-2 text-sm text-gray-600">
                            {new Date(activity.date).toLocaleString("es-ES", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                                timeZone: "Europe/Madrid",
                            })}
                        </p>

                        <p className="mt-1 text-sm text-gray-600">
                            {activity.location}
                        </p>

                        <Link
                            to={`/activities/${activity.id}`}
                            className="mt-4 inline-block font-semibold text-primary hover:underline"
                        >
                            Ver detalles
                        </Link>
                    </article>
                ))}
            </div>
        );
    }

    return (
        <section className="mx-auto max-w-4xl space-y-8">
            <header>
                <h1 className="text-3xl font-bold">
                    Mis rutas
                </h1>

                <p className="mt-2 text-gray-600">
                    Consulta las actividades en las que te has inscrito.
                </p>
            </header>

            {loading && (
                <p role="status">Cargando actividades...</p>
            )}

            {error && (
                <p role="alert" className="text-red-700">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <>
                    <section>
                        <h2 className="mb-4 text-xl font-semibold">
                            Próximas rutas
                        </h2>

                        {renderActivities(
                            upcoming,
                            "No tienes próximas rutas programadas."
                        )}
                    </section>

                    <section>
                        <h2 className="mb-4 text-xl font-semibold">
                            Rutas anteriores
                        </h2>

                        {renderActivities(
                            past,
                            "Todavía no tienes rutas anteriores."
                        )}
                    </section>

                    <section>
                        <h2 className="mb-4 text-xl font-semibold">
                            Inscripciones canceladas
                        </h2>

                        {renderActivities(
                            cancelled,
                            "No tienes inscripciones canceladas."
                        )}
                    </section>
                </>
            )}
        </section>
    );
}