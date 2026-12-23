import { Link, useNavigate } from "react-router";
import Navigation from "./Navigation";

import { useDemoUser } from "../../hooks/useDemoUser";

export default function Header() {

    const { user, logout } = useDemoUser();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/login");
    }

    const initial = user?.name.charAt(0).toUpperCase() ?? "U";

    return (
        <header className="sticky top-0 z-40 border-b border-gray-200 bg-surface">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">

                {/* Logotipo */}
                <Link
                    to="/"
                    translate="no"
                    className="text-2xl font-bold tracking-tight text-text-primary"
                >
                    Sendeiros
                    <span className="text-accent">.</span>
                </Link>

                {/* Navegación de escritorio */}
                <div className="hidden md:block">
                    <Navigation />
                </div>

                {/* Acceso al perfil */}
                <div className="flex items-center gap-4">
                    <Link
                        to="/profile"
                        aria-label="Ir a mi perfil"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-info font-semibold text-text-primary"
                    >
                        {initial}
                    </Link>

                    {user && (
                        <button
                            type="button"
                            onClick={handleLogout}
                            className="text-sm font-medium text-text-primary hover:text-primary"
                        >
                            Salir
                        </button>
                    )}
                </div>

            </div>
        </header>
    );
}