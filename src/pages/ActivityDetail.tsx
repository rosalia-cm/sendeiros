import { Link, useParams } from "react-router";

import { useActivity } from "../hooks/useActivity";

export default function ActivityDetail() {
    // Obtener el identificador de la URL
    const { id } = useParams<{ id: string }>();

    // Convertir el identificador a número
    const activityId = id ? Number(id) : undefined;

    // Consultar la actividad mediante nuestro hook
    const { activity, loading, error, retry } =
        useActivity(activityId);

    // Estado de carga
    if (loading) {
        return (
            <section className="mx-auto max-w-3xl py-8">
                <p
                    role="status"
                    className="rounded-xl bg-surface p-6 text-center"
                >
                    Cargando información de la actividad...
                </p>
            </section>
        );
    }

    // Estado de error
    if (error) {
        return (
            <section className="mx-auto max-w-3xl py-8">
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-6 text-center"
                >
                    <p className="text-red-700">{error}</p>

                    <button
                        type="button"
                        onClick={retry}
                        className="mt-4 rounded-lg bg-primary px-4 py-2 font-semibold text-white"
                    >
                        Reintentar
                    </button>

                    <Link
                        to="/"
                        className="mt-4 block text-sm font-medium text-primary hover:underline"
                    >
                        Volver al inicio
                    </Link>
                </div>
            </section>
        );
    }

    if (!activity) {
        return (
            <p className="text-center">
                No se ha encontrado la actividad.
            </p>
        );
    }

    // Formatear fecha y hora
    const formattedDate = new Date(activity.date).toLocaleString(
        "es-ES",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Europe/Madrid",
        }
    );

    const imageUrl = activity.imageUrls[0];

    return (
        <section className="mx-auto max-w-3xl pb-8">

            {/* Volver al feed */}
            <Link
                to="/"
                className="mb-5 inline-block text-sm font-medium text-primary hover:underline"
            >
                ← Volver a las publicaciones
            </Link>

            <article className="overflow-hidden rounded-2xl border border-gray-200 bg-surface">

                {/* Fotografía */}
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={activity.title}
                        className="aspect-video w-full object-cover"
                    />
                ) : (
                    <div className="flex aspect-video items-center justify-center bg-info/30 text-gray-600">
                        Fotografía no disponible
                    </div>
                )}

                <div className="space-y-6 p-5 sm:p-8">

                    {/* Encabezado */}
                    <div>
                        <h1 className="text-2xl font-bold sm:text-3xl">
                            {activity.title}
                        </h1>

                        <p className="mt-3 text-gray-600">
                            {activity.description}
                        </p>
                    </div>

                    {/* Información principal */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Fecha y hora
                            </p>
                            <p className="mt-1 font-semibold">
                                {formattedDate}
                            </p>
                        </div>

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Ubicación
                            </p>
                            <p className="mt-1 font-semibold">
                                {activity.location}
                            </p>
                        </div>

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Distancia
                            </p>
                            <p className="mt-1 font-semibold">
                                {activity.distanceKm} km
                            </p>
                        </div>

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Dificultad
                            </p>
                            <p className="mt-1 font-semibold">
                                {activity.difficulty}
                            </p>
                        </div>

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Tipo de recorrido
                            </p>
                            <p className="mt-1 font-semibold">
                                {activity.trailType === "circular"
                                    ? "Circular"
                                    : "Lineal"}
                            </p>
                        </div>

                        <div className="rounded-xl bg-background p-4">
                            <p className="text-xs text-gray-500">
                                Capacidad máxima
                            </p>
                            <p className="mt-1 font-semibold">
                                {activity.capacity} participantes
                            </p>
                        </div>

                    </div>

                    {/* Descripción del recorrido */}
                    <div>
                        <h2 className="mb-3 text-xl font-semibold">
                            Descripción del recorrido
                        </h2>

                        <p className="leading-relaxed text-gray-700">
                            {activity.trailDescription}
                        </p>
                    </div>

                    {/* Enlaces externos */}
                    {activity.externalLinks.length > 0 && (
                        <div>
                            <h2 className="mb-3 text-xl font-semibold">
                                Información adicional
                            </h2>

                            <div className="flex flex-wrap gap-3">
                                {activity.externalLinks.map((link) => (
                                    <a
                                        key={`${link.label}-${link.url}`}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5"
                                    >
                                        {link.label} ↗
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Inscripción */}
                    <div className="border-t border-gray-200 pt-6">

                        <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed rounded-lg bg-primary px-5 py-3 font-semibold text-white opacity-60 sm:w-auto"
                        >
                            Inscribirse
                        </button>

                        <p className="mt-3 text-xs text-gray-500">
                            La inscripción estará disponible en una próxima fase.
                        </p>

                    </div>

                </div>
            </article>
        </section>
    );
}