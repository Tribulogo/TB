import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, HeartHandshake, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { SearchBar } from "@/components/tribu/SearchBar";
import { LogopedaCard } from "@/components/tribu/LogopedaCard";
import { LOGOPEDAS } from "@/data/logopedas";
import { useEspecialidades } from "@/lib/especialidades";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tribulogo · Encuentra tu logopeda en España" },
      {
        name: "description",
        content:
          "Plataforma para conectar pacientes y familias con logopedas verificados en España. Busca por especialidad, ciudad y modalidad.",
      },
      { property: "og:title", content: "Tribulogo · Encuentra tu logopeda en España" },
      {
        property: "og:description",
        content: "Logopedas verificados en toda España. Presencial u online.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const destacados = LOGOPEDAS.slice(0, 4);
  const ESPECIALIDADES = useEspecialidades();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <img
            src={heroImg}
            alt=""
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Logopedas verificados en España
            </span>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
              Tu logopeda, <span className="text-primary">más cerca</span> de lo que crees.
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Busca por especialidad, ciudad y modalidad. Conecta con profesionales colegiados y
              reserva con confianza.
            </p>
          </div>
          <div className="mt-10">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-xl font-semibold">Explora por especialidad</h2>
          <Link to="/buscar" className="text-sm text-muted-foreground hover:text-foreground">
            Ver todo →
          </Link>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {ESPECIALIDADES.map((e) => (
            <Link
              key={e}
              to="/buscar"
              search={{ especialidad: e }}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
            >
              {e}
            </Link>
          ))}
        </div>
      </section>

      {/* Destacados */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <h2 className="text-xl font-semibold">Logopedas destacados</h2>
        <div className="mt-6 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((l) => (
            <LogopedaCard key={l.id} l={l} />
          ))}
        </div>
      </section>

      {/* Valores */}
      <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-3xl border border-border bg-card p-8 sm:p-12 md:grid-cols-3">
          <Valor icon={<ShieldCheck className="h-5 w-5" />} title="Verificación rigurosa">
            Validamos colegiación y formación de cada profesional antes de publicar su perfil.
          </Valor>
          <Valor icon={<HeartHandshake className="h-5 w-5" />} title="Acompañamiento real">
            Familias y pacientes con apoyo durante todo el proceso terapéutico.
          </Valor>
          <Valor icon={<Sparkles className="h-5 w-5" />} title="Presencial u online">
            Encuentra terapia en tu ciudad o desde casa, con la misma calidad.
          </Valor>
        </div>
      </section>

      {/* CTA logopedas */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-3xl bg-foreground px-8 py-12 text-background sm:px-12">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
            <div>
              <h3 className="text-2xl font-semibold sm:text-3xl">¿Eres logopeda?</h3>
              <p className="mt-2 max-w-xl text-background/70">
                Crea tu perfil verificado, comparte tu CV y empieza a recibir pacientes en tu ciudad
                o en línea.
              </p>
            </div>
            <Link
              to="/profesionales"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:opacity-95"
            >
              Únete a Tribulogo
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Valor({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-foreground">
        {icon}
      </div>
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
