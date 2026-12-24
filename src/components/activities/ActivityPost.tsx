import { Link } from "react-router";
import type { Activity } from "../../types/activity";

interface ActivityPostProps {
    activity: Activity;
}

export default function ActivityPost({
    activity,
}: ActivityPostProps) {
    const formattedDate = new Date(activity.date).toLocaleDateString(
        "es-ES",
        {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "Europe/Madrid",
        }
    );

    const imageUrl = activity.imageUrls[0];

    return (
        <article className="overflow-hidden rounded-xl border border-gray-200 bg-surface">

            {/* Cabecera de la publicación */}
            <div className="flex items-center gap-3 p-4">

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-info font-bold">
                    S
                </div>

                <div>
                    <p className="text-sm font-semibold">
                        Asociación Sendeiros
                    </p>

                    <p className="text-xs text-gray-500">
                        {formattedDate}
                    </p>
                </div>

            </div>

            {/* Fotografía */}
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={activity.title}
                    className="aspect-video w-full object-cover"
                />
            ) : (
                <div className="flex aspect-video items-center justify-center bg-info/30 text-sm text-gray-600">
                    Fotografía no disponible
                </div>
            )}

            {/* Información */}
            <div className="space-y-4 p-4">

                <div>
                    <h2 className="text-lg font-bold">
                        {activity.title}
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        {activity.location}
                    </p>
                </div>

                <p className="text-sm leading-relaxed">
                    {activity.summary}
                </p>

                {/* Etiquetas */}
                <div className="flex flex-wrap gap-2">

                    <span className="rounded-full bg-trail-tag px-3 py-1 text-xs font-medium">
                        {activity.distanceKm} km
                    </span>

                    <span className="rounded-full bg-trail-tag px-3 py-1 text-xs font-medium">
                        {activity.trailType === "circular"
                            ? "Circular"
                            : "Lineal"}
                    </span>

                    <span className="rounded-full bg-trail-tag px-3 py-1 text-xs font-medium">
                        {activity.difficulty}
                    </span>

                </div>

                {/* Acciones */}
                <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4">

                    <Link
                        to={`/activities/${activity.id}`}
                        className="rounded-lg border border-primary px-4 py-2 text-center text-sm font-semibold text-primary hover:bg-primary/5"
                    >
                        Ver detalles
                    </Link>

                    <button
                        type="button"
                        disabled
                        className="cursor-not-allowed rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white opacity-60"
                    >
                        Inscribirse
                    </button>

                </div>

            </div>

        </article>
    );
}