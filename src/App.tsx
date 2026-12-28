import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/layout/Layout";
import AuthLayout from "./components/layout/AuthLayout";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import HomeFeed from "./pages/HomeFeed";
import ActivityDetail from "./pages/ActivityDetail";
import ManageActivities from "./pages/ManageActivities";
import ActivityFormPage from "./pages/ActivityFormPage";
import ActivityCalendar from "./pages/ActivityCalendar";
import MyActivities from "./pages/MyActivities";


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
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* Páginas principales */}
        <Route element={<Layout />}>   {/* Todas las rutas que están dentro comparten Header, Navigation y contenido principal. */}

          <Route
            path="/"
            element={<HomeFeed />}
          />

          <Route
            path="/activities/:id"
            element={<ActivityDetail />}
          />

          <Route
            path="/calendar"
            element={<ActivityCalendar />}
          />

          <Route
            path="/my-activities"
            element={<MyActivities />}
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

          <Route
            path="/admin/activities"
            element={<ManageActivities />}
          />
          
          <Route
            path="/admin/activities/new"
            element={<ActivityFormPage />}
          />

          <Route
            path="/admin/activities/:id/edit"
            element={<ActivityFormPage />}
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}