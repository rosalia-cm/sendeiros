import { useCallback, useEffect, useState } from "react";

import { getActivityById } from "../api/activities";
import type { Activity } from "../types/activity";

export function useActivity(id: number | undefined) {
  // Actividad recibida desde la API
  const [activity, setActivity] = useState<Activity | null>(null);

  // Estado de carga
  const [loading, setLoading] = useState(true);

  // Mensaje de error
  const [error, setError] = useState<string | null>(null);

  // Permite solicitar nuevamente la actividad
  const [requestKey, setRequestKey] = useState(0);

  // Volver a solicitar la actividad si se produce un error.
  const retry = useCallback(() => {
    setRequestKey((previous) => previous + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadActivity() {
      // Si no recib un identificador no consulta la API y no muestra error. Para usar el mismo hook tanto en la creación como edición de actividades.
      if (id === undefined) { 
        setActivity(null);
        setError(null);
        setLoading(false);
        return;
      }

      if (!Number.isInteger(id) || id <= 0) {
        setActivity(null);
        setError("El identificador de la actividad no es válido.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      setActivity(null);

      try {
        const data = await getActivityById(
          id,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setActivity(data);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error
              ? err.message
              : "No se ha podido cargar la actividad."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadActivity();

    return () => {
      controller.abort();
    };
  }, [id, requestKey]);

  return {
    activity,
    loading,
    error,
    retry,
  };
}