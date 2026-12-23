import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";

function Home() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">
        Descubre las próximas rutas
      </h1>

      <div className="rounded-xl border border-gray-200 bg-surface p-6">
        <p>Aquí aparecerá el feed de publicaciones de Sendeiros.</p>
      </div>
    </section>
  );
}

function Placeholder({ title }: { title: string }) {
  return (
    <section>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-4">
        Esta página se desarrollará en las siguientes tareas.
      </p>
    </section>
  );
}

function NotFound() {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold">Página no encontrada</h1>
      <p className="mt-4">
        La página que buscas no existe.
      </p>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />

          <Route
            path="/my-activities"
            element={<Placeholder title="Mis rutas" />}
          />

          <Route
            path="/statistics"
            element={<Placeholder title="Mis estadísticas" />}
          />

          <Route
            path="/profile"
            element={<Placeholder title="Mi perfil" />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}