import type { InputHTMLAttributes } from "react";

interface FormFieldProps
  extends InputHTMLAttributes<HTMLInputElement> { //permite utilizar las propiedades habituales de un <input> de HTML y añadimos 2 propiedades propias.
  label: string;
  error?: string;
}

// Se encarga de generar la etiqueta, el input y sus estilos.
// Todos los campos mantienen el mismo diseño.
// Podremos mostrar mensajes de error debajo de cada campo mediante la propiedad error.
export default function FormField({
  label,
  error,
  id,
  className = "",
  ...inputProps //resto de propiedades
}: FormFieldProps) {
  const errorId = id ? `${id}-error` : undefined;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-text-primary"
      >
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`
          w-full rounded-lg border px-4 py-3
          outline-none transition-colors
          focus:ring-2 focus:ring-primary/20
          disabled:cursor-not-allowed disabled:bg-background
          ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-gray-300 focus:border-primary"
          }
          ${className}
        `}
      />

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1 text-sm text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}