import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import ActivityForm from "../components/activities/ActivityForm";

import {
    createActivity,
    updateActivity,
    type CreateActivityInput,
} from "../api/activities";

import { useActivity } from "../hooks/useActivity";

export default function ActivityFormPage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const isEditing = id !== undefined;
    const activityId = id ? Number(id) : undefined;

    const { activity, loading, error, retry } =
        useActivity(isEditing ? activityId : undefined);

    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    async function handleSave(data: CreateActivityInput) {
        setSubmitting(true);
        setSubmitError(null);

        try {
            if (isEditing && activityId !== undefined) {
                await updateActivity(activityId, data);
            } else {
                await createActivity(data);
            }

            navigate("/admin/activities");
        } catch (err) {
            setSubmitError(
                err instanceof Error
                    ? err.message
                    : "No se ha podido guardar la actividad."
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (isEditing && loading) {
        return <p>Cargando actividad...</p>;
    }

    if (isEditing && error) {
        return (
            <div role="alert" className="rounded-xl bg-red-50 p-6">
                <p>{error}</p>
                <button type="button" onClick={retry}>
                    Reintentar
                </button>
            </div>
        );
    }

    return (
        <section className="mx-auto max-w-3xl py-4">
            <Link
                to="/admin/activities"
                className="text-sm font-medium text-primary hover:underline"
            >
                ← Volver a gestión
            </Link>

            <div className="mt-6 rounded-2xl border border-gray-200 bg-surface p-6 sm:p-8">
                <h1 className="mb-6 text-2xl font-bold">
                    {isEditing ? "Editar actividad" : "Nueva actividad"}
                </h1>

                {submitError && (
                    <p
                        role="alert"
                        className="mb-5 rounded-lg bg-red-50 p-4 text-sm text-red-700"
                    >
                        {submitError}
                    </p>
                )}

                <ActivityForm
                    initialData={activity ?? undefined}
                    onSubmit={handleSave}
                    submitting={submitting}
                />
            </div>
        </section>
    );
}