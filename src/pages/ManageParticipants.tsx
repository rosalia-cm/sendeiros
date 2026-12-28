import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";

import { getActivities } from "../api/activities";
import { RegistrationContext } from "../context/RegistrationContext";
import { mockUsers } from "../data/users";

import type { Activity } from "../types/activity";

import type {
    Attendance,
    AttendanceStatus,
} from "../types/attendance";

export default function ManageParticipants() {
    const registrationContext = useContext(RegistrationContext);

    const [activities, setActivities] = useState<Activity[]>([]);
    const [selectedActivityId, setSelectedActivityId] =
        useState<number | null>(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [attendances, setAttendances] = useState<Attendance[]>([]);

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

    if (!registrationContext) {
        throw new Error("RegistrationContext no está disponible.");
    }

    const { registrations, getAvailablePlaces } = registrationContext;

    const selectedActivity = activities.find(
        (activity) => activity.id === selectedActivityId
    );

    const participants = registrations
        .filter(
            (registration) =>
                registration.activityId === selectedActivityId &&
                registration.status === "confirmed"
        )
        .map((registration) => ({
            registration,
            user: mockUsers.find(
                (user) => user.id === registration.userId
            ),
        }));

    const availablePlaces = selectedActivity
        ? getAvailablePlaces(
            selectedActivity.id,
            selectedActivity.capacity
        )
        : 0;


    function updateAttendance(
        registrationId: number,
        status: AttendanceStatus
    ) {
        setAttendances((previous) => {
            const existing = previous.find(
                (attendance) =>
                    attendance.registrationId === registrationId
            );

            const recordedAt =
                status === "pending"
                    ? null
                    : new Date().toISOString();

            if (existing) {
                return previous.map((attendance) =>
                    attendance.registrationId === registrationId
                        ? {
                            ...attendance,
                            status,
                            recordedAt,
                        }
                        : attendance
                );
            }

            return [
                ...previous,
                {
                    id: registrationId,
                    registrationId,
                    status,
                    recordedAt,
                },
            ];
        });
    }

    return (
        <section className="mx-auto max-w-5xl space-y-6 py-4">

            <Link
                to="/admin"
                className="text-sm font-medium text-primary hover:underline"
            >
                ← Volver al panel
            </Link>

            <header>
                <h1 className="text-2xl font-bold text-text-primary">
                    Gestión de participantes
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Consulta los participantes inscritos en las
                    actividades de Sendeiros.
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
                    {/* Selección de actividad */}
                    <div className="rounded-xl bg-surface p-5">
                        <label
                            htmlFor="activity"
                            className="mb-2 block font-semibold"
                        >
                            Seleccionar actividad
                        </label>

                        <select
                            id="activity"
                            value={selectedActivityId ?? ""}
                            onChange={(event) =>
                                setSelectedActivityId(
                                    event.target.value
                                        ? Number(event.target.value)
                                        : null
                                )
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white p-3"
                        >
                            <option value="">
                                Selecciona una actividad
                            </option>

                            {activities.map((activity) => (
                                <option
                                    key={activity.id}
                                    value={activity.id}
                                >
                                    {activity.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedActivity && (
                        <>
                            {/* Resumen de plazas */}
                            <div className="grid gap-4 sm:grid-cols-3">

                                <div className="rounded-xl bg-surface p-5">
                                    <p className="text-sm text-gray-600">
                                        Aforo máximo
                                    </p>
                                    <p className="mt-2 text-2xl font-bold">
                                        {selectedActivity.capacity}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-surface p-5">
                                    <p className="text-sm text-gray-600">
                                        Inscritos
                                    </p>
                                    <p className="mt-2 text-2xl font-bold">
                                        {participants.length}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-surface p-5">
                                    <p className="text-sm text-gray-600">
                                        Plazas disponibles
                                    </p>
                                    <p className="mt-2 text-2xl font-bold text-primary">
                                        {availablePlaces}
                                    </p>
                                </div>

                            </div>

                            {/* Listado de participantes */}
                            <div className="rounded-xl border border-gray-200 bg-surface p-5">

                                <h2 className="mb-4 text-xl font-semibold">
                                    Participantes inscritos
                                </h2>

                                {participants.length === 0 ? (
                                    <p className="text-gray-600">
                                        Todavía no hay participantes inscritos.
                                    </p>
                                ) : (
                                    <div className="space-y-3">
                                        {participants.map(
                                            ({ registration, user }) => (
                                                <div
                                                    key={registration.id}
                                                    className="flex flex-col gap-3 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                                                >
                                                    <div>
                                                        <p className="font-semibold">
                                                            {user?.name ?? "Usuario desconocido"}
                                                        </p>

                                                        <p className="text-sm text-gray-600">
                                                            {user?.email ?? "Sin correo disponible"}
                                                        </p>
                                                    </div>

                                                    <span className="w-fit rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
                                                        Inscripción confirmada
                                                    </span>

                                                    <div className="flex flex-col gap-2">
                                                        <label
                                                            htmlFor={`attendance-${registration.id}`}
                                                            className="text-sm font-medium"
                                                        >
                                                            Asistencia
                                                        </label>

                                                        <select
                                                            id={`attendance-${registration.id}`}
                                                            value={
                                                                attendances.find(
                                                                    (attendance) =>
                                                                        attendance.registrationId === registration.id
                                                                )?.status ?? "pending"
                                                            }
                                                            onChange={(event) =>
                                                                updateAttendance(
                                                                    registration.id,
                                                                    event.target.value as AttendanceStatus
                                                                )
                                                            }
                                                            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
                                                        >
                                                            <option value="pending">Pendiente</option>
                                                            <option value="attended">Asistió</option>
                                                            <option value="absent">No asistió</option>
                                                        </select>
                                                    </div>

                                                </div>
                                            )
                                        )}
                                    </div>
                                )}

                            </div>
                        </>
                    )}
                </>
            )}
        </section>
    );
}