import { NavLink } from "react-router"; // NavLink permite identificar automáticamente qué página está activa.

import { useDemoUser } from "../../hooks/useDemoUser";
interface NavigationProps {
    mobile?: boolean;
}

// Arrays con todas las opciones del menú
const commonLinks = [
    { to: "/", label: "Inicio", icon: "⌂" },
    { to: "/my-activities", label: "Mis rutas", icon: "▤" },
    { to: "/statistics", label: "Estadísticas", icon: "◫" },
    { to: "/profile", label: "Perfil", icon: "◯" },
];

const adminLink = {
    to: "/admin",
    label: "Administración",
    icon: "⚙",
};

export default function Navigation({
    mobile = false,
}: NavigationProps) {

    const { user } = useDemoUser();

    const links =
        user?.role === "admin"
            ? [...commonLinks, adminLink]
            : commonLinks;
            
    return (
        <nav
            aria-label={mobile ? "Navegación móvil" : "Navegación principal"}
            className={
                mobile
                    ? "flex items-center justify-around"
                    : "flex items-center gap-6"
            }
        >
            {/* Recorre el array links y crea un NavLink por cada elemento */}
            {links.map((link) => (
                <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === "/"} // Evita que / se considere activo para cualquier ruta
                    className={({ isActive }) =>
                        `flex flex-col items-center gap-1 text-xs transition-colors
             md:flex-row md:text-sm
             ${isActive // Color según la página activa
                            ? "font-semibold text-primary"
                            : "text-text-primary hover:text-primary"
                        }`
                    }
                >
                    <span aria-hidden="true" className="text-xl">
                        {link.icon}
                    </span>

                    <span>{link.label}</span>
                </NavLink>
            ))}
        </nav>
    );
}