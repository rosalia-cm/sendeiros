import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link } from "react-router";

import FormField from "../components/forms/FormField";
import FormMessage from "../components/forms/FormMessage";

// Tipo de datos del formulario
interface RegisterFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

// Tipo de errores
type RegisterFormErrors = Partial<
    Record<keyof RegisterFormData, string>
>;

export default function Register() {
    // Estado de los campos. formData contiene los valores actuales. setFormData permite actualizarlos. RegisterFormData define sus tipos.
    const [formData, setFormData] = useState<RegisterFormData>({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    // Estado de los errores
    const [errors, setErrors] = useState<RegisterFormErrors>({});

    // Estado del mensaje de confirmación
    const [success, setSuccess] = useState(false);

    // Actualizar los campos cuando el usuario escribe
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        // Ocultar mensajes anteriores al modificar los datos
        setErrors({});
        setSuccess(false);
    }

    // Validar los datos
    function validateForm(): RegisterFormErrors {
        const newErrors: RegisterFormErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "El nombre es obligatorio.";
        }

        if (!formData.email.trim()) {
            newErrors.email = "El correo electrónico es obligatorio.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Introduce un correo electrónico válido.";
        }

        if (formData.password.length < 8) {
            newErrors.password =
                "La contraseña debe tener al menos 8 caracteres.";
        }

        if (formData.confirmPassword !== formData.password) {
            newErrors.confirmPassword =
                "Las contraseñas no coinciden.";
        }

        return newErrors;
    }

    // Gestionar el envío del formulario
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault(); // Evita que el navegador recargue la página al enviar el formulario.

        const validationErrors = validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSuccess(true);
        } else {
            setSuccess(false);
        }
    }

    return (
        <section className="mx-auto max-w-md py-8">
            <div className="rounded-2xl border border-gray-200 bg-surface p-6 sm:p-8">

                {/* Encabezado */}
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-text-primary">
                        Únete a Sendeiros
                    </h1>

                    <p className="mt-3 text-sm text-gray-600">
                        Crea tu cuenta y empieza a descubrir nuevas rutas.
                    </p>
                </div>

                {/* Formulario controlado */}
                <form onSubmit={handleSubmit} noValidate className="space-y-5">

                    <FormField
                        id="name"
                        name="name"
                        label="Nombre completo"
                        type="text"
                        autoComplete="name"
                        placeholder="Tu nombre"
                        value={formData.name}
                        onChange={handleChange}
                        error={errors.name}
                    />

                    <FormField
                        id="email"
                        name="email"
                        label="Correo electrónico"
                        type="email"
                        autoComplete="email"
                        placeholder="nombre@ejemplo.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={errors.email}
                    />

                    <FormField
                        id="password"
                        name="password"
                        label="Contraseña"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Introduce tu contraseña"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <FormField
                        id="confirmPassword"
                        name="confirmPassword"
                        label="Confirmar contraseña"
                        type="password"
                        autoComplete="new-password"
                        placeholder="Repite tu contraseña"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={errors.confirmPassword}
                    />

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                        Validar registro
                    </button>

                    {success && (
                        <FormMessage
                            type="success"
                            message="Los datos son válidos. No se ha creado ninguna cuenta: este formulario es una demostración."
                        />
                    )}

                    <FormMessage
                        type="info"
                        message="El registro real estará disponible en una próxima versión."
                    />

                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    ¿Ya tienes una cuenta?{" "}
                    <Link
                        to="/login"
                        className="font-semibold text-primary hover:underline"
                    >
                        Inicia sesión
                    </Link>
                </p>

            </div>
        </section>
    );
}