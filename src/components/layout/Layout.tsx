import { Outlet } from "react-router";
import Header from "./Header";
import Navigation from "./Navigation";

export default function Layout() {
  return (
    <div className="min-h-screen bg-background text-text-primary">

      {/* Cabecera */}
      <Header />

      {/* Contenido de la página */}
      <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 md:pb-6">
        <Outlet />
      </main>

      {/* Navegación inferior para móvil */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-surface px-2 py-3 md:hidden">
        <Navigation mobile />
      </div>

    </div>
  );
}