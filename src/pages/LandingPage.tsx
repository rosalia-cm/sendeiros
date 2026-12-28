import LoginPanel from "../components/auth/LoginPanel";

export default function LandingPage() {
    return (
        <div className="mx-auto grid max-w-6xl items-center gap-8 py-8 md:grid-cols-2">
            <section className="space-y-8">
                <div>
                    <span className="rounded-full bg-trail-tag px-4 py-2 text-sm font-medium">
                        Senderismo en Galicia
                    </span>

                    <h1 className="mt-6 text-4xl font-bold text-text-primary sm:text-5xl">
                        Descubre Galicia paso a paso
                    </h1>

                    <p className="mt-5 text-lg leading-relaxed text-gray-600">
                        Sendeiros es una comunidad para compartir rutas,
                        descubrir nuevos paisajes y disfrutar del senderismo
                        en compañía.
                    </p>
                </div>

                <div className="overflow-hidden rounded-2xl">
                    <img
                        src="/images/hero.jpg"
                        alt="Paisaje natural de Galicia"
                        fetchPriority="high"
                        className="aspect-video w-full object-cover"
                    />
                </div>
            </section>

            <LoginPanel />
        </div>
    );
}