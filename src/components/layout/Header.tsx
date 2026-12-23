import { Link } from "react-router";
import Navigation from "./Navigation";

export default function Header() {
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
        <Link
          to="/profile"
          aria-label="Ir a mi perfil"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-info font-semibold text-text-primary"
        >
          U
        </Link>

      </div>
    </header>
  );
}