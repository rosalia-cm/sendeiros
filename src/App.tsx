import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import AuthLayout from "./components/layout/AuthLayout";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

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
        {/* Páginas de acceso*/}
        <Route element={<AuthLayout/>}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
        
        {/* Páginas principales */}
        <Route element={<Layout />}>   {/* Todas las rutas que están dentro comparten Header, Navigation y contenido principal. */}
          
          <Route 
            path="/" 
            element={<Home />} 
          />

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
            element={<Profile />} 
          />

          <Route
            path="/admin"
            element={<Placeholder title="Panel de administración" />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}