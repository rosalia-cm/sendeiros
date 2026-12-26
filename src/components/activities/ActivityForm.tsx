import { useState, type ChangeEvent, type SubmitEvent } from "react";

import FormField from "../forms/FormField";

import type { Activity } from "../../types/activity";
import type { CreateActivityInput } from "../../api/activities";

import { toDateTimeLocal, toApiDate } from "../../utils/activityDate";

import { activityImages } from "../../data/activityImages";



interface ActivityFormProps {
    initialData?: Activity;
    onSubmit: (data: CreateActivityInput) => Promise<void>;
    submitting?: boolean;
}

type FormErrors = Partial<
    Record<keyof CreateActivityInput, string>
>;

const emptyActivity: CreateActivityInput = {
    title: "",
    summary: "",
    description: "",
    date: "",
    location: "",
    trailDescription: "",
    distanceKm: 0,
    difficulty: "Fácil",
    trailType: "circular",
    capacity: 1,
    imageUrls: [],
    externalLinks: [],
};

export default function ActivityForm({
    initialData,
    onSubmit,
    submitting = false,
}: ActivityFormProps) {
    const [formData, setFormData] = useState<CreateActivityInput>(
        initialData
            ? {
                title: initialData.title,
                summary: initialData.summary,
                description: initialData.description,
                date: toDateTimeLocal(initialData.date),
                location: initialData.location,
                trailDescription: initialData.trailDescription,
                distanceKm: initialData.distanceKm,
                difficulty: initialData.difficulty,
                trailType: initialData.trailType,
                capacity: initialData.capacity,
                imageUrls: initialData.imageUrls,
                externalLinks: initialData.externalLinks,
            }
            : emptyActivity
    );

    const [errors, setErrors] = useState<FormErrors>({});

    function handleChange(
        event: ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]:
                name === "distanceKm" || name === "capacity"
                    ? Number(value)
                    : value,
        }));

        setErrors({});
    }

    function validateForm(): FormErrors {
        const newErrors: FormErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = "El título es obligatorio.";
        }

        if (!formData.summary.trim()) {
            newErrors.summary = "El resumen es obligatorio.";
        }

        if (!formData.description.trim()) {
            newErrors.description = "La descripción es obligatoria.";
        }

        if (!formData.date) {
            newErrors.date = "La fecha es obligatoria.";
        }

        if (!formData.location.trim()) {
            newErrors.location = "La ubicación es obligatoria.";
        }

        if (!formData.trailDescription.trim()) {
            newErrors.trailDescription =
                "La descripción del recorrido es obligatoria.";
        }

        if (formData.distanceKm <= 0) {
            newErrors.distanceKm =
                "La distancia debe ser mayor que 0.";
        }

        if (!Number.isInteger(formData.capacity) || formData.capacity <= 0) {
            newErrors.capacity =
                "La capacidad debe ser un entero mayor que 0.";
        }

        const invalidLink = formData.externalLinks.some((link) => {
            if (!link.label.trim()) {
                return true;
            }

            try {
                const url = new URL(link.url);

                return !["http:", "https:"].includes(url.protocol);
            } catch {
                return true;
            }
        });

        if (invalidLink) {
            newErrors.externalLinks =
                "Comprueba que todos los enlaces tengan un nombre y una URL válida.";
        }
        return newErrors;

        // Para mostrar el error debajo de los enlaces
        {
            errors.externalLinks && (
                <p role="alert" className="text-sm text-red-600">
                    {errors.externalLinks}
                </p>
            )
        }
    }

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationErrors = validateForm();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        let apiDate: string;

        // Convertir la fecha antes de enviar
        try {
            apiDate = toApiDate(formData.date);
        } catch { // solo errores de conversión
            setErrors((previous) => ({
                ...previous,
                date: "La fecha introducida no es válida.",
            }));
            return;
        }

        await onSubmit({
            ...formData,
            date: apiDate,
        });
    }


    // Función para añadir enlaces
    function addExternalLink() {
        if (formData.externalLinks.length >= 3) {
            return;
        }

        setFormData((previous) => ({
            ...previous,
            externalLinks: [
                ...previous.externalLinks,
                { label: "", url: "" },
            ],
        }));

        setErrors((previous) => ({
            ...previous,
            externalLinks: undefined,
        }));
    }

    // Función para modificar enlaces
    function updateExternalLink(
        index: number,
        field: "label" | "url",
        value: string
    ) {
        setFormData((previous) => ({
            ...previous,
            externalLinks: previous.externalLinks.map((link, i) =>
                i === index
                    ? { ...link, [field]: value }
                    : link
            ),
        }));
        setErrors((previous) => ({
            ...previous,
            externalLinks: undefined,
        }));
    }

    // Función para eliminar enlaces
    function removeExternalLink(index: number) {
        setFormData((previous) => ({
            ...previous,
            externalLinks: previous.externalLinks.filter(
                (_, i) => i !== index
            ),
        }));
        setErrors((previous) => ({
            ...previous,
            externalLinks: undefined,
        }));
    }


    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">

            <FormField
                id="title"
                name="title"
                label="Nombre de la actividad"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
            />

            <FormField
                id="summary"
                name="summary"
                label="Resumen"
                value={formData.summary}
                onChange={handleChange}
                error={errors.summary}
            />

            <div>
                <label htmlFor="description" className="mb-2 block text-sm font-medium">
                    Descripción completa
                </label>

                <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
                />

                {errors.description && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.description}
                    </p>
                )}
            </div>

            <FormField
                id="date"
                name="date"
                label="Fecha y hora"
                type="datetime-local" // antes de conectar con Expres hay que convertir en ambos sentidos, la API estera zona horaria
                value={formData.date}
                onChange={handleChange}
                error={errors.date}
            />

            <FormField
                id="location"
                name="location"
                label="Ubicación"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
            />

            <div>
                <label
                    htmlFor="trailDescription"
                    className="mb-2 block text-sm font-medium"
                >
                    Descripción del recorrido
                </label>

                <textarea
                    id="trailDescription"
                    name="trailDescription"
                    value={formData.trailDescription}
                    onChange={handleChange}
                    rows={3}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-primary focus:outline-none"
                />

                {errors.trailDescription && (
                    <p className="mt-1 text-sm text-red-600">
                        {errors.trailDescription}
                    </p>
                )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <FormField
                    id="distanceKm"
                    name="distanceKm"
                    label="Distancia (km)"
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={formData.distanceKm}
                    onChange={handleChange}
                    error={errors.distanceKm}
                />

                <FormField
                    id="capacity"
                    name="capacity"
                    label="Plazas máximas"
                    type="number"
                    min="1"
                    step="1"
                    value={formData.capacity}
                    onChange={handleChange}
                    error={errors.capacity}
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="difficulty" className="mb-2 block text-sm font-medium">
                        Dificultad
                    </label>

                    <select
                        id="difficulty"
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
                    >
                        <option value="Fácil">Fácil</option>
                        <option value="Media">Media</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="trailType" className="mb-2 block text-sm font-medium">
                        Tipo de recorrido
                    </label>

                    <select
                        id="trailType"
                        name="trailType"
                        value={formData.trailType}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
                    >
                        <option value="circular">Circular</option>
                        <option value="lineal">Lineal</option>
                    </select>
                </div>
            </div>

            <div>
                <label
                    htmlFor="imageUrl"
                    className="mb-2 block text-sm font-medium"
                >
                    Fotografía de la actividad
                </label>

                <select
                    id="imageUrl"
                    value={formData.imageUrls[0] ?? ""}
                    onChange={(event) => {
                        const url = event.target.value;

                        setFormData((previous) => ({
                            ...previous,
                            imageUrls: url ? [url] : [],
                        }));
                    }}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
                >
                    <option value="">Sin fotografía</option>

                    {activityImages.map((image) => (
                        <option key={image.url} value={image.url}>
                            {image.label}
                        </option>
                    ))}
                </select>

                {formData.imageUrls[0] && (
                    <img
                        src={formData.imageUrls[0]}
                        alt="Vista previa de la fotografía seleccionada"
                        className="mt-4 aspect-video w-full max-w-sm rounded-xl object-cover"
                    />
                )}
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold">
                        Enlaces externos
                    </h2>

                    <button
                        type="button"
                        onClick={addExternalLink}
                        disabled={formData.externalLinks.length >= 3}
                        className="rounded-lg border border-primary px-3 py-2 text-sm font-semibold text-primary disabled:opacity-50"
                    >
                        + Añadir enlace
                    </button>
                </div>

                {formData.externalLinks.map((link, index) => (
                    <div
                        key={index}
                        className="space-y-3 rounded-xl border border-gray-200 p-4"
                    >
                        <FormField
                            id={`link-label-${index}`}
                            label="Nombre del enlace"
                            value={link.label}
                            onChange={(event) =>
                                updateExternalLink(index, "label", event.target.value)
                            }
                            placeholder="Ej. Ver en Wikiloc"
                        />

                        <FormField
                            id={`link-url-${index}`}
                            label="Dirección URL"
                            type="url"
                            value={link.url}
                            onChange={(event) =>
                                updateExternalLink(index, "url", event.target.value)
                            }
                            placeholder="https://..."
                        />

                        <button
                            type="button"
                            onClick={() => removeExternalLink(index)}
                            className="text-sm font-medium text-red-700 hover:underline"
                        >
                            Eliminar enlace
                        </button>
                    </div>
                ))}

                {/* Mensaje de validación*/}
                {errors.externalLinks && (
                    <p
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                    >
                        {errors.externalLinks}
                    </p>
                )}

            </div>

            <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
                {submitting ? "Guardando..." : initialData ? "Guardar cambios" : "Crear actividad"}
            </button>

        </form>
    );
}