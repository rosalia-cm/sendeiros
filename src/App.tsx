import { BrowserRouter, Navigate, Outlet, Routes, Route } from "react-router";

import Layout from "./components/layout/Layout";
import AuthLayout from "./components/layout/AuthLayout";

import { useDemoUser } from "./hooks/useDemoUser";

import Register from "./pages/Register";
import Profile from "./pages/Profile";
import HomeFeed from "./pages/HomeFeed";
import ActivityDetail from "./pages/ActivityDetail";
import ManageActivities from "./pages/ManageActivities";
import ActivityFormPage from "./pages/ActivityFormPage";
import ActivityCalendar from "./pages/ActivityCalendar";
import MyActivities from "./pages/MyActivities";
import LandingPage from "./pages/LandingPage";
import AdminDashboard from "./pages/AdminDashboard";
import ManageParticipants from "./pages/ManageParticipants";
import ManageUsers from "./pages/ManageUsers";

function PublicLanding() {
  const { user } = useDemoUser();

  return user ? <Navigate to="/feed" replace /> : <LandingPage />;
}

function GuestAuthLayout() {
  const { user } = useDemoUser();

  return user ? <Navigate to="/feed" replace /> : <AuthLayout />;
}

function ProtectedLayout() {
  const { user } = useDemoUser();

  return user ? <Layout /> : <Navigate to="/" replace />;
}

function AdminOnly() {
  const { user } = useDemoUser();

  return user?.role === "admin" ? <Outlet /> : <Navigate to="/feed" replace />;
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
        <Route path="/" element={<PublicLanding />} />
        <Route path="/login" element={<PublicLanding />} />
        <Route element={<GuestAuthLayout />}>
          <Route path="/register" element={<Register />} />
        </Route>

        {/* El contenido de la comunidad solo está disponible con sesión. */}
        <Route element={<ProtectedLayout />}>
          <Route
            path="/feed"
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
            path="/profile"
            element={<Profile />}
          />

          <Route element={<AdminOnly />}>
            <Route
              path="/admin"
              element={<AdminDashboard />}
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

            <Route
              path="/admin/participants"
              element={<ManageParticipants />}
            />

            <Route
              path="/admin/users"
              element={<ManageUsers />}
            />

          </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}