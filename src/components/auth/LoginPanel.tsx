import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link } from "react-router";

import FormField from "../forms/FormField";
import FormMessage from "../forms/FormMessage";

import { useNavigate } from "react-router";
import { mockUsers } from "../../data/users";
import { useDemoUser } from "../../hooks/useDemoUser";

interface LoginFormData {
    email: string;
    password: string;
}

type LoginFormErrors = Partial<
    Record<keyof LoginFormData, string>
>;

export default function LoginPanel() {
    // Estado de los campos
    const [formData, setFormData] = useState<LoginFormData>({
        email: "",
        password: "",
    });

    // Estado de los errores
    const [errors, setErrors] = useState<LoginFormErrors>({});

    // Indica si los datos han superado la validación
    const [success, setSuccess] = useState(false);

    // Actualizar los valores al escribir
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors({});
        setSuccess(false);
    }

    // Validar el formulario
    function validateForm(): LoginFormErrors {
        const newErrors: LoginFormErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "El correo electrónico es obligatorio.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Introduce un correo electrónico válido.";
        }

        if (!formData.password.trim()) {
            newErrors.password = "La contraseña es obligatoria.";
        }

        return newErrors;
    }

    // Gestionar el envío. Evita la recarga de la página y ejecuta las validaciones.
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);
        setSuccess(Object.keys(validationErrors).length === 0);
    }

    // Sección de demostración
    const navigate = useNavigate();

    const { selectUser } = useDemoUser();

    const [selectedUserId, setSelectedUserId] = useState<number>(
        mockUsers[0].id
    );

    function handleDemoAccess() {
        selectUser(selectedUserId);
        navigate("/feed");
    }

    return (
        <section className="mx-auto max-w-md py-8">
            <div className="rounded-2xl border border-gray-200 bg-surface p-6 sm:p-8">

                {/* Encabezado */}
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-text-primary">
                        Inicia sesión
                    </h1>

                    <p className="mt-3 text-sm text-gray-600">
                        Accede a tu cuenta para descubrir las próximas rutas.
                    </p>
                </div>

                {/* Formulario controlado */}
                <form onSubmit={handleSubmit} noValidate className="space-y-5">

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
                        autoComplete="current-password"
                        placeholder="Introduce tu contraseña"
                        value={formData.password}
                        onChange={handleChange}
                        error={errors.password}
                    />

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                        Validar acceso
                    </button>

                    {success && (
                        <FormMessage
                            type="success"
                            message="Los datos tienen un formato válido. No se ha iniciado ninguna sesión."
                        />
                    )}

                    <FormMessage
                        type="info"
                        message="El inicio de sesión real estará disponible en una próxima versión."
                    />

                </form>

                {/* Enlace a registro */}
                <p className="mt-6 text-center text-sm text-gray-600">
                    ¿Todavía no tienes cuenta?{" "}
                    <Link
                        to="/register"
                        className="inline-block rounded-lg bg-primary px-5 py-3 font-semibold text-white hover:opacity-90"
                    >
                        Crear una cuenta
                    </Link>
                </p>
                
                {/* Acceso de demostración */}
                <div className="mt-8 border-t border-gray-200 pt-6">

                    <h2 className="text-center text-lg font-semibold text-text-primary">
                        Acceso de demostración
                    </h2>

                    <p className="mt-2 text-center text-sm text-gray-600">
                        Selecciona un usuario ficticio para explorar Sendeiros.
                    </p>

                    <div className="mt-5">
                        <label
                            htmlFor="demoUser"
                            className="mb-2 block text-sm font-medium"
                        >
                            Usuario de demostración
                        </label>

                        <select
                            id="demoUser"
                            value={selectedUserId}
                            onChange={(event) =>
                                setSelectedUserId(Number(event.target.value))
                            }
                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                        >
                            {mockUsers.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name} · {user.role === "admin" ? "Administrador" : "Usuario"}
                                    {user.status === "blocked" ? " (Bloqueado)" : ""}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="button"
                        onClick={handleDemoAccess}
                        className="mt-5 w-full rounded-lg bg-primary px-4 py-3 font-semibold text-white transition-colors hover:bg-primary/90"
                    >
                        Entrar en modo demostración
                    </button>

                    <p className="mt-3 text-center text-xs text-gray-500">
                        Acceso ficticio. No se comprueban contraseñas ni se crea una sesión real.
                    </p>

                </div>
            </div>
        </section>
    );
}