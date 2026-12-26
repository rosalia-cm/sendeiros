// Estas conversiones solo son válidas si el navegador está en la zona horaria Europe/Madrid

// Convierte una fecha ISO de la API al formato de datetime-local
export function toDateTimeLocal(isoDate: string): string {
    const date = new Date(isoDate);

    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Madrid",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(date);

    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? "";

    return `${get("year")}-${get("month")}-${get("day")}T${get("hour")}:${get("minute")}`;
}

// Convierte datetime-local a ISO 8601
export function toApiDate(localDate: string): string {
    const date = new Date(localDate);

    if (Number.isNaN(date.getTime())) {
        throw new Error("La fecha introducida no es válida.");
    }

    return date.toISOString();
}