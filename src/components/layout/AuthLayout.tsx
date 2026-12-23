import { Link, Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-background text-text-primary">
      <header className="py-8 text-center">
        <Link
          to="/login"
          translate="no"
          className="text-3xl font-bold tracking-tight"
        >
          Sendeiros<span className="text-accent">.</span>
        </Link>
      </header>

      <main className="mx-auto w-full max-w-lg px-4 pb-12">
        <Outlet />
      </main>
    </div>
  );
}