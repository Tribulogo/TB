import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { SearchBar } from "@/components/tribu/SearchBar";
import { LogopedaCard } from "@/components/tribu/LogopedaCard";
import { LOGOPEDAS, type Modalidad } from "@/data/logopedas";

type Search = {
  especialidad?: string;
  ciudad?: string;
  modalidad?: Modalidad;
};

export const Route = createFileRoute("/buscar")({
  head: () => ({
    meta: [
      { title: "Buscar logopeda · Tribulogo" },
      {
        name: "description",
        content: "Busca logopedas verificados por especialidad, ciudad y modalidad en España.",
      },
    ],
  }),
  validateSearch: (s: Record<string, unknown>): Search => ({
    especialidad: typeof s.especialidad === "string" ? s.especialidad : undefined,
    ciudad: typeof s.ciudad === "string" ? s.ciudad : undefined,
    modalidad: typeof s.modalidad === "string" ? (s.modalidad as Modalidad) : undefined,
  }),
  component: BuscarPage,
});

function BuscarPage() {
  const { especialidad, ciudad, modalidad } = Route.useSearch();

  const results = LOGOPEDAS.filter((l) => {
    if (especialidad && !l.especialidades.includes(especialidad as never)) return false;
    if (ciudad && l.ciudad !== ciudad) return false;
    if (modalidad && l.modalidad !== modalidad && l.modalidad !== "Ambas") return false;
    return true;
  });

  const activeChips = [especialidad, ciudad, modalidad].filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <SearchBar />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold">
              {results.length} logopeda{results.length === 1 ? "" : "s"} encontrados
            </h1>
            {activeChips.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {activeChips.map((c) => (
                  <span key={c} className="rounded-full bg-muted px-3 py-1 text-xs">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
          <Link
            to="/buscar"
            search={{}}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Limpiar filtros
          </Link>
        </div>

        {results.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-border p-12 text-center text-muted-foreground">
            No hay logopedas que coincidan con tu búsqueda. Prueba a quitar algún filtro.
          </div>
        ) : (
          <div className="mt-8 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((l) => (
              <LogopedaCard key={l.id} l={l} />
            ))}
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
}
