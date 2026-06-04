import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { LogopedaCard } from "@/components/tribu/LogopedaCard";
import { LOGOPEDAS } from "@/data/logopedas";
import { useFavoritos } from "@/lib/favoritos";

export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [{ title: "Mis favoritos · Tribulogo" }],
  }),
  component: Favoritos,
});

function Favoritos() {
  const { favs } = useFavoritos();
  const items = LOGOPEDAS.filter((l) => favs.includes(l.id));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h1 className="text-3xl font-semibold tracking-tight">Tus logopedas guardados</h1>
        <p className="mt-2 text-muted-foreground">
          Aquí están los profesionales que has marcado como favoritos.
        </p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
            Aún no tienes favoritos.{" "}
            <Link to="/buscar" className="text-primary">
              Explora logopedas →
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((l) => (
              <LogopedaCard key={l.id} l={l} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
