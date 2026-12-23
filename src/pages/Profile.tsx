import FormField from "../components/forms/FormField";

import { useDemoUser } from "../hooks/useDemoUser";

export default function Profile() {

    const { user } = useDemoUser();
    if (!user) {
        return (
            <section className="mx-auto max-w-2xl py-8 text-center">
                <h1 className="text-2xl font-bold">Mi perfil</h1>

                <p className="mt-4 text-gray-600">
                    Selecciona un usuario de demostración para consultar su perfil.
                </p>
            </section>
        );
    }

    const initial = user.name.charAt(0).toUpperCase();

    return (
        <section className="mx-auto max-w-2xl py-4">

            {/* Título */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-text-primary">
                    Mi perfil
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Consulta y gestiona tu información personal.
                </p>
            </div>

            {/* Tarjeta de perfil */}
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-surface">

                {/* Información del usuario */}
                <div className="flex flex-col items-center gap-4 border-b border-gray-200 p-6 sm:flex-row">

                    {/* Avatar */}
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-info text-3xl font-bold text-text-primary">
                        {initial}
                    </div>

                    <div className="text-center sm:text-left">
                        <h2 className="text-xl font-semibold">
                            {user.name}
                        </h2>

                        <p className="mt-1 text-sm text-gray-600">
                            {user.email}
                        </p>

                        {/* Rol y estado */}
                        <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">

                            <span className="rounded-full bg-trail-tag px-3 py-1 text-xs font-medium">
                                {user.role === "admin" ? "Administrador" : "Usuario"}
                            </span>

                            <span
                                className={`rounded-full px-3 py-1 text-xs font-medium ${user.status === "active"
                                        ? "bg-green-100 text-green-800"
                                        : "bg-red-100 text-red-800"
                                    }`}
                            >
                                {user.status === "active" ? "Activo" : "Bloqueado"}
                            </span>

                        </div>
                    </div>
                </div>

                {/* Formulario (de momento readOnly) */}
                <div className="p-6">
                    <h3 className="mb-5 text-lg font-semibold">
                        Información personal
                    </h3>

                    <form className="space-y-5">

                        <FormField
                            id="profileName"
                            name="name"
                            label="Nombre completo"
                            type="text"
                            value={user.name}
                            readOnly
                            className="bg-background text-gray-700"
                        />

                        <FormField
                            id="profileEmail"
                            name="email"
                            label="Correo electrónico"
                            type="email"
                            value={user.email}
                            readOnly
                            className="bg-background text-gray-700"
                        />

                        <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed rounded-lg bg-primary px-4 py-3 font-semibold text-white opacity-60 sm:w-auto"
                        >
                            Guardar cambios
                        </button>

                        <p className="text-xs text-gray-500">
                            La edición del perfil estará disponible en una próxima versión.
                        </p>

                    </form>
                </div>
            </div>
        </section>
    );
}