import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";

import { getActivities } from "../api/activities";
import type { Activity } from "../types/activity";

import { es } from "date-fns/locale";

// Convierte una fecha YYYY-MM-DD en una clave comparable.
// También admite fechas ISO con hora.
function dateKey(value: string): string {
    return value.slice(0, 10);
}

// Obtiene la fecha local seleccionada en el calendario.
function selectedDateKey(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const INITIAL_DATE = new Date();

export default function ActivityCalendar() {
    const [activities, setActivities] = useState<Activity[]>([]);
    const [selectedDay, setSelectedDay] = useState<Date | undefined>(INITIAL_DATE);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        let active = true;

        getActivities()
            .then((data) => {
                if (active) {
                    setActivities(data);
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

    // Fechas en las que hay actividades.
    const activityDates = useMemo(() => {
        return new Set(
            activities.map((activity) => dateKey(activity.date))
        );
    }, [activities]);

    // Actividades correspondientes al día seleccionado.
    const selectedActivities = useMemo(() => {
        if (!selectedDay) {
            return [];
        }

        const key = selectedDateKey(selectedDay);

        return activities.filter(
            (activity) => dateKey(activity.date) === key
        );
    }, [activities, selectedDay]);

    return (
        <section className="mx-auto max-w-5xl space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-text-primary">
                    Calendario de actividades
                </h1>

                <p className="mt-2 text-gray-600">
                    Consulta las próximas actividades de Sendeiros.
                </p>
            </header>

            {loading && (
                <p role="status">Cargando actividades...</p>
            )}

            {error && (
                <p
                    role="alert"
                    className="rounded-lg bg-red-50 p-4 text-text-primary"
                >
                    {error}
                </p>
            )}

            {!loading && !error && (
                <div className="grid min-w-0 gap-8 md:grid-cols-2">
                    {/* Calendario */}
                    <div className="min-w-0 rounded-2xl bg-white p-3 shadow-sm sm:p-6">
                        <DayPicker
                            className="mx-auto activity-calendar-picker"
                            mode="single"
                            selected={selectedDay}
                            onSelect={setSelectedDay}
                            locale={es}
                            modifiers={{
                                hasActivity: (date) =>
                                    activityDates.has(selectedDateKey(date)),
                            }}
                            modifiersClassNames={{
                                hasActivity:
                                    "bg-[#A9D8E8] font-bold rounded-full",
                            }}
                        />
                    </div>

                    {/* Actividades del día */}
                    <div className="min-w-0 space-y-4">
                        <h2 className="text-xl font-semibold text-text-primary">
                            Actividades del día
                        </h2>

                        {!selectedDay && (
                            <p className="text-gray-600">
                                Selecciona un día del calendario.
                            </p>
                        )}

                        {selectedDay && selectedActivities.length === 0 && (
                            <p className="rounded-xl bg-white p-5 text-gray-600">
                                No hay actividades programadas para este día.
                            </p>
                        )}

                        {selectedActivities.map((activity) => (
                            <article
                                key={activity.id}
                                className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                            >
                                <h3 className="text-lg font-semibold text-text-primary">
                                    {activity.title}
                                </h3>

                                <p className="mt-2 text-sm text-gray-600">
                                    {activity.location}
                                </p>

                                <p className="mt-1 text-sm text-gray-600">
                                    {activity.distanceKm} km · {activity.difficulty}
                                </p>

                                <Link
                                    to={`/activities/${activity.id}`}
                                    className="mt-4 inline-block rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-[#20658E]"
                                >
                                    Ver actividad
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}