import { useContext } from "react";
import { Link } from "react-router";

import { DemoUserContext } from "../context/DemoUserContext";

export default function ManageUsers() {
    const demoUserContext = useContext(DemoUserContext);

    if (!demoUserContext) {
        throw new Error("DemoUserContext no está disponible.");
    }

    const {
        user: currentUser,
        users,
        blockUser,
        unblockUser,
    } = demoUserContext;

    return (
        <section className="mx-auto max-w-5xl space-y-6 py-4">

            <Link
                to="/admin"
                className="text-sm font-medium text-primary hover:underline"
            >
                ← Volver al panel
            </Link>

            <header>
                <h1 className="text-2xl font-bold text-text-primary">
                    Gestión de usuarios
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Consulta los usuarios y gestiona sus bloqueos.
                </p>
            </header>

            <div className="space-y-4">
                {users.map((user) => (
                    <article
                        key={user.id}
                        className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                        <div>
                            <h2 className="font-semibold">
                                {user.name}
                            </h2>

                            <p className="mt-1 text-sm text-gray-600">
                                {user.email}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-2">
                                <span className="rounded-full bg-trail-tag px-3 py-1 text-xs">
                                    {user.role === "admin"
                                        ? "Administrador"
                                        : "Usuario"}
                                </span>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs ${user.status === "active"
                                            ? "bg-green-100 text-green-800"
                                            : "bg-red-100 text-red-800"
                                        }`}
                                >
                                    {user.status === "active"
                                        ? "Activo"
                                        : "Bloqueado"}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            disabled={user.id === currentUser?.id} // Evita que el admin se bloquee a sí mismo.
                            onClick={() =>
                                user.status === "active"
                                    ? blockUser(user.id)
                                    : unblockUser(user.id)
                            }
                            className="rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/5 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            {user.status === "active"
                                ? "Bloquear"
                                : "Desbloquear"}
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}
