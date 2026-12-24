import { useEffect, useState } from "react";

import { getActivities } from "../api/activities";
import ActivityFeed from "../components/activities/ActivityFeed";
import type { Activity } from "../types/activity";

export default function HomeFeed() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [requestKey, setRequestKey] = useState(0);

    useEffect(() => {
        let active = true;

        async function loadActivities() {
            try {
                const data = await getActivities(); //solicita las actividades a Express

                if (active) {
                    setActivities(data);
                    setError(null);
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

        void loadActivities();

        return () => {
            active = false;
        };
    }, [requestKey]);

    // Si falla la conexión permite volver a consultar la API
    function handleRetry() {
        setLoading(true);
        setError(null);
        setRequestKey((previous) => previous + 1);
    }

    return (
        <section className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-2xl font-bold text-text-primary">
                Descubre las próximas rutas
            </h1>

            {loading && (
                <p className="rounded-xl bg-surface p-6 text-center">
                    Cargando publicaciones...
                </p>
            )}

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

            {!loading && !error && (
                <ActivityFeed activities={activities} />  // cuando llegan los datos, los enviamos al componente
            )}
        </section>
    );
}