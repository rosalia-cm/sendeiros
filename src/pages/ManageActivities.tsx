import { useEffect, useState } from "react";
import { Link } from "react-router";

import { getActivities } from "../api/activities";
import type { Activity } from "../types/activity";
import { deleteActivity } from "../api/activities";

export default function ManageActivities() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [requestKey, setRequestKey] = useState(0);

    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const [deleteSuccess, setDeleteSuccess] = useState<string | null>(null);

    // useEffect recibe dos argumentos: 
    // una función que contiene el efecto () => {...} 
    // y un array de dependencias [requestKey] que indica cuando repetir el efecto (aquí sirve para volver a cargar las actividades al reiniciar)
    useEffect(() => {
        let active = true;

        // useEffect no debe recibir una función async, 
        // porque esta devolvería una promesa y React espera que el efecto devuelva nada o una función de limpieza.
        // Se define loadActivities para esperar la respuesta de getActivities() y actualizar el estado con setActivities(data)
        async function loadActivities() {
            setLoading(true);
            setError(null);

            try {
                const data = await getActivities();

                if (active) {
                    setActivities(data);
                }
            } catch (err) {
                if (active) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "No se han podido cargar las actividades."
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        void loadActivities(); // Inicia la carga.

        // Función de limpieza.
        return () => {
            active = false; // La carga no actualiza el estado si el efecto ya dejó de estar activo.
        };
    }, [requestKey]);

    // Permite repetir la consulta si falla la conexión
    function handleRetry() {
        setRequestKey((previous) => previous + 1);
    }

    // Eliminación de actividad
    const handleDelete = async (id: number, title: string) => {
        const confirmed = window.confirm(
            `¿Estás segura de que quieres eliminar la actividad "${title}"?`
        );

        if (!confirmed) {
            return;
        }

        setDeletingId(id);
        setDeleteError(null);
        setDeleteSuccess(null);

        try {
            await deleteActivity(id);

            setActivities((previous) =>
                previous.filter((activity) => activity.id !== id)
            );

            setDeleteSuccess(
                `La actividad "${title}" se ha eliminado correctamente.`
            );
        } catch {
            setDeleteError(
                "No se ha podido eliminar la actividad. Inténtalo de nuevo."
            );
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <section className="mx-auto max-w-5xl py-4">

            {/* Encabezado */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-text-primary">
                        Gestión de actividades
                    </h1>

                    <p className="mt-2 text-sm text-gray-600">
                        Administra las rutas publicadas por la asociación.
                    </p>
                </div>

                <Link
                    to="/admin/activities/new"
                    className="rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-white hover:bg-primary/90"
                >
                    + Nueva actividad
                </Link>
            </div>

            {/* Cargando */}
            {loading && (
                <p role="status" className="rounded-xl bg-surface p-6 text-center">
                    Cargando actividades...
                </p>
            )}

            {/* Error */}
            {!loading && error && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-6 text-center"
                >
                    <p className="text-red-700">{error}</p>

                    <button
                        type="button"
                        onClick={handleRetry}
                        className="mt-4 rounded-lg bg-primary px-4 py-2 font-semibold text-white"
                    >
                        Reintentar
                    </button>
                </div>
            )}

            {deleteError && (
                <p
                    role="alert"
                    className="mb-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                >
                    {deleteError}
                </p>
            )}

            {deleteSuccess && (
                <p
                    role="status"
                    className="mb-4 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-700"
                >
                    {deleteSuccess}
                </p>
            )}

            {/* Listado */}
            {!loading && !error && (
                <div className="space-y-4">
                    {activities.length === 0 ? (
                        <p className="rounded-xl bg-surface p-6 text-center text-gray-600">
                            Todavía no hay actividades publicadas.
                        </p>
                    ) : (
                        activities.map((activity) => (
                            <article
                                key={activity.id}
                                className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
                            >
                                {/* Información */}
                                <div className="min-w-0">
                                    <h2 className="font-semibold text-text-primary">
                                        {activity.title}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-600">
                                        {new Date(activity.date).toLocaleDateString(
                                            "es-ES",
                                            { timeZone: "Europe/Madrid" }
                                        )}
                                        {" · "}
                                        {activity.location}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {activity.distanceKm} km ·{" "}
                                        {activity.trailType === "circular"
                                            ? "Circular"
                                            : "Lineal"}
                                        {" · "}
                                        Máximo {activity.capacity} participantes
                                    </p>
                                </div>

                                {/* Acciones */}
                                <div className="flex shrink-0 flex-wrap gap-2">
                                    <Link
                                        to={`/activities/${activity.id}`}
                                        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-background"
                                    >
                                        Ver
                                    </Link>

                                    <Link
                                        to={`/admin/activities/${activity.id}/edit`}
                                        className="rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary hover:bg-primary/5"
                                    >
                                        Editar
                                    </Link>

                                    <button
                                        type="button"
                                        onClick={() => handleDelete(activity.id, activity.title)}
                                        disabled={deletingId !== null}
                                        className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50"
                                    >
                                        {deletingId === activity.id ? "Eliminando..." : "Eliminar"}
                                    </button>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            )}
        </section>
    );
}