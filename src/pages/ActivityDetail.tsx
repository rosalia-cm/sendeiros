import { Link, useParams } from "react-router";

import { useActivity } from "../hooks/useActivity";

import { useContext, useState } from "react";

import { DemoUserContext } from "../context/DemoUserContext";
import { RegistrationContext } from "../context/RegistrationContext";

export default function ActivityDetail() {
    // Obtener el identificador de la URL
    const { id } = useParams<{ id: string }>();

    // Convertir el identificador a número
    const activityId = id ? Number(id) : undefined;

    // Consultar la actividad mediante nuestro hook
    const { activity, loading, error, retry } =
        useActivity(activityId);
    const demoUserContext = useContext(DemoUserContext);
    const registrationContext = useContext(RegistrationContext);

    if (!demoUserContext || !registrationContext) {
        throw new Error("No se han encontrado los contextos necesarios.");
    }

    const { user } = demoUserContext;

    const {
        register,
        cancelRegistration,
        isRegistered,
        getAvailablePlaces,
    } = registrationContext;

    const [registrationMessage, setRegistrationMessage] =
        useState<string | null>(null);

    const [registrationError, setRegistrationError] =
        useState<string | null>(null);

    function handleRegister() {
        if (!user || !activity) {
            return;
        }

        setRegistrationMessage(null);
        setRegistrationError(null);

        try {
            register(user.id, activity.id, activity.capacity);

            setRegistrationMessage(
                "Te has inscrito correctamente en la actividad."
            );
        } catch (error) {
            setRegistrationError(
                error instanceof Error
                    ? error.message
                    : "No se ha podido realizar la inscripción."
            );
        }
    }

    function handleCancelRegistration() {
        if (!user || !activity) {
            return;
        }

        setRegistrationMessage(null);
        setRegistrationError(null);

        cancelRegistration(user.id, activity.id);

        setRegistrationMessage(
            "Has cancelado correctamente tu inscripción."
        );
    }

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
    const registered = user
        ? isRegistered(user.id, activity.id)
        : false;

    const availablePlaces = getAvailablePlaces(
        activity.id,
        activity.capacity
    );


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
                    <div className="space-y-4 border-t border-gray-200 pt-6">

                        <h2 className="text-xl font-semibold">
                            Inscripción en la actividad
                        </h2>

                        {/* Plazas disponibles */}
                        <p className="text-sm text-gray-600">
                            Plazas disponibles:
                            <span className="ml-2 font-semibold text-primary">
                                {availablePlaces} de {activity.capacity}
                            </span>
                        </p>

                        {/* Sin usuario seleccionado */}
                        {!user && (
                            <div className="rounded-lg bg-info/30 p-4">
                                <p className="text-sm">
                                    Debes iniciar sesión para inscribirte.
                                </p>

                                <Link
                                    to="/login"
                                    className="mt-2 inline-block font-semibold text-primary hover:underline"
                                >
                                    Iniciar sesión
                                </Link>
                            </div>
                        )}

                        {/* Usuario bloqueado */}
                        {user?.status === "blocked" && (
                            <p
                                role="alert"
                                className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
                            >
                                Tu usuario está bloqueado y no puede realizar inscripciones.
                            </p>
                        )}

                        {/* Usuario activo */}
                        {user && user.status === "active" && (
                            <>
                                {registered ? (
                                    <button
                                        type="button"
                                        onClick={handleCancelRegistration}
                                        className="rounded-lg border border-red-600 px-5 py-3 font-semibold text-red-700 hover:bg-red-50"
                                    >
                                        Cancelar inscripción
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleRegister}
                                        disabled={availablePlaces <= 0}
                                        className="rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {availablePlaces > 0
                                            ? "Inscribirme"
                                            : "Aforo completo"}
                                    </button>
                                )}
                            </>
                        )}

                        {/* Mensajes */}
                        {registrationMessage && (
                            <p
                                role="status"
                                className="rounded-lg bg-green-50 p-4 text-sm text-green-700"
                            >
                                {registrationMessage}
                            </p>
                        )}

                        {registrationError && (
                            <p
                                role="alert"
                                className="rounded-lg bg-red-50 p-4 text-sm text-red-700"
                            >
                                {registrationError}
                            </p>
                        )}

                    </div>

                </div>
            </article>
        </section>
    );
}