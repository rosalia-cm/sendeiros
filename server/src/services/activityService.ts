import { db } from "../config/prismaClient.js";
import type { Models } from "../prisma/contract.d.js";
import type {
    Activity,
    CreateActivityInput,
    Difficulty,
    ExternalLink,
    TrailType,
    UpdateActivityInput,
} from "../types/activity.js";
import { validateCreateActivity } from "../validators/activityValidation.js";

class PersistedActivityDataError extends Error {
    constructor() {
        super("Persisted activity does not match the Activity contract");
        this.name = "PersistedActivityDataError";
    }
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function toDifficulty(value: string): Difficulty {
    if (value === "Fácil" || value === "Media" || value === "Alta") {
        return value;
    }

    throw new PersistedActivityDataError();
}

function toTrailType(value: string): TrailType {
    if (value === "lineal" || value === "circular") {
        return value;
    }

    throw new PersistedActivityDataError();
}

function toExternalLinks(value: unknown): ExternalLink[] {
    if (!Array.isArray(value)) {
        throw new PersistedActivityDataError();
    }

    return value.map((item) => {
        if (!isRecord(item)) {
            throw new PersistedActivityDataError();
        }

        const label = item["label"];
        const url = item["url"];
        const hasUnexpectedFields = Object.keys(item).some(
            (key) => key !== "label" && key !== "url",
        );

        if (
            hasUnexpectedFields ||
            typeof label !== "string" ||
            typeof url !== "string"
        ) {
            throw new PersistedActivityDataError();
        }

        return { label, url };
    });
}

function toActivity(record: Models.public_Activity): Activity {
    const { id, ...persistedData } = record;

    if (validateCreateActivity(persistedData).length > 0) {
        throw new PersistedActivityDataError();
    }

    return {
        id,
        title: persistedData.title,
        summary: persistedData.summary,
        description: persistedData.description,
        date: persistedData.date,
        location: persistedData.location,
        trailDescription: persistedData.trailDescription,
        distanceKm: persistedData.distanceKm,
        difficulty: toDifficulty(persistedData.difficulty),
        trailType: toTrailType(persistedData.trailType),
        capacity: persistedData.capacity,
        imageUrls: [...persistedData.imageUrls],
        externalLinks: toExternalLinks(persistedData.externalLinks),
    };
}

function toJsonExternalLinks(externalLinks: readonly ExternalLink[]) {
    return externalLinks.map(({ label, url }) => ({ label, url }));
}

// Obtener todas las actividades
export async function getAllActivities(): Promise<Activity[]> {
    const records = await db.orm.public.Activity
        .orderBy((activity) => activity.id.asc())
        .all();

    return records.map(toActivity);
}

// Obtener una actividad por su identificador
export async function getActivityById(
    id: number,
): Promise<Activity | undefined> {
    const record = await db.orm.public.Activity.first({ id });

    return record === null ? undefined : toActivity(record);
}

// Crear una actividad
export async function createActivity(
    data: CreateActivityInput,
): Promise<Activity> {
    const record = await db.orm.public.Activity.create({
        ...data,
        externalLinks: toJsonExternalLinks(data.externalLinks),
    });

    return toActivity(record);
}

// Actualizar una actividad
export async function updateActivity(
    id: number,
    data: UpdateActivityInput,
): Promise<Activity | undefined> {
    const { externalLinks, ...otherFields } = data;
    const updateData = externalLinks === undefined
        ? otherFields
        : {
            ...otherFields,
            externalLinks: toJsonExternalLinks(externalLinks),
        };
    const record = await db.orm.public.Activity
        .where({ id })
        .updateFirst(updateData);

    return record === null ? undefined : toActivity(record);
}

// Eliminar una actividad
export async function deleteActivity(id: number): Promise<boolean> {
    const deletedCount = await db.orm.public.Activity
        .where({ id })
        .deleteAndCount();

    return deletedCount > 0;
}
