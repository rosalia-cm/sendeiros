import { Link } from "react-router";

const adminSections = [
    {
        title: "Gestión de actividades",
        description:
            "Publica, modifica y elimina las actividades organizadas por la asociación.",
        path: "/admin/activities",
    },
    {
        title: "Gestión de participantes",
        description:
            "Consulta las inscripciones, las plazas disponibles y el registro de asistencia.",
        path: "/admin/participants",
    },
    {
        title: "Gestión de usuarios",
        description:
            "Consulta los usuarios y gestiona sus bloqueos de forma simulada.",
        path: "/admin/users",
    },
];

export default function AdminDashboard() {
    return (
        <section className="mx-auto max-w-5xl space-y-8 py-4">
            <header>
                <h1 className="text-3xl font-bold text-text-primary">
                    Panel de administración
                </h1>

                <p className="mt-2 text-gray-600">
                    Gestiona las actividades y los participantes de Sendeiros.
                </p>
            </header>

            <div className="grid gap-5 md:grid-cols-3">
                {adminSections.map((section) => (
                    <article
                        key={section.path}
                        className="flex flex-col rounded-2xl border border-gray-200 bg-surface p-6"
                    >
                        <h2 className="text-xl font-semibold text-text-primary">
                            {section.title}
                        </h2>

                        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                            {section.description}
                        </p>

                        <Link
                            to={section.path}
                            className="mt-6 rounded-lg bg-primary px-4 py-3 text-center text-sm font-semibold text-white hover:opacity-90"
                        >
                            Acceder
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    );
}
