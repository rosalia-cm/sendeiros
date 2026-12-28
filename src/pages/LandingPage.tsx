import LoginPanel from "../components/auth/LoginPanel";

export default function LandingPage() {
    return (
        <div
            className="min-h-screen bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage:
                    "linear-gradient(90deg, rgba(8, 29, 45, 0.78), rgba(8, 29, 45, 0.4)), url('/images/hero.jpg')",
            }}
        >
            <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-2 md:px-8">
                <section className="space-y-6 text-white">
                    <span className="inline-block rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-text-primary">
                        Senderismo en Galicia
                    </span>

                    <div>
                        <h1 className="text-4xl font-bold drop-shadow sm:text-5xl">
                            Descubre Galicia paso a paso
                        </h1>

                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                            Sendeiros es una comunidad para compartir rutas,
                            descubrir nuevos paisajes y disfrutar del senderismo
                            en compañía.
                        </p>
                    </div>
                </section>

                <LoginPanel />
            </div>
        </div>
    );
}