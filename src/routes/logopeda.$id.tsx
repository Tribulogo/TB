import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Download, Heart, MapPin, MessageCircle, ShieldCheck, Star } from "lucide-react";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { LOGOPEDAS, promedio, type Especialidad, type Resena } from "@/data/logopedas";
import { useFavoritos } from "@/lib/favoritos";

export const Route = createFileRoute("/logopeda/$id")({
  loader: ({ params }) => {
    const l = LOGOPEDAS.find((x) => x.id === params.id);
    if (!l) throw notFound();
    return l;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.nombre} · Logopeda en ${loaderData.ciudad} · Tribulogo` },
          { name: "description", content: loaderData.bio },
          { property: "og:title", content: `${loaderData.nombre} · Tribulogo` },
          { property: "og:description", content: loaderData.bio },
          { property: "og:image", content: loaderData.foto },
        ]
      : [],
  }),
  component: PerfilLogopeda,
  notFoundComponent: () => (
    <div className="min-h-screen">
      <Header />
      <div className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h1 className="text-2xl font-semibold">Profesional no encontrado</h1>
        <Link to="/buscar" className="mt-4 inline-block text-primary">
          Volver a buscar
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ error }: { error: Error }) => (
    <div className="p-12 text-center text-muted-foreground">{error.message}</div>
  ),
});

function PerfilLogopeda() {
  const l = Route.useLoaderData();
  const { isFav, toggle } = useFavoritos();
  const [localResenas, setLocalResenas] = useState<Resena[]>(l.resenas);
  const [contacto, setContacto] = useState(false);

  useEffect(() => setLocalResenas(l.resenas), [l]);

  const rating = promedio(localResenas);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <article className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Link to="/buscar" className="text-sm text-muted-foreground hover:text-foreground">
          ← Volver a resultados
        </Link>

        <header className="mt-6 grid gap-8 md:grid-cols-[260px_1fr]">
          <img
            src={l.foto}
            alt={l.nombre}
            className="aspect-square w-full rounded-3xl object-cover"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {l.verificado && (
                <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-foreground">
                  <ShieldCheck className="h-3.5 w-3.5" /> Perfil verificado
                </span>
              )}
              {rating > 0 && (
                <span className="inline-flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-foreground" /> {rating.toFixed(1)} ·{" "}
                  {localResenas.length} reseñas
                </span>
              )}
            </div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">{l.nombre}</h1>
            <p className="mt-1 flex items-center gap-1 text-muted-foreground">
              <MapPin className="h-4 w-4" /> {l.ciudad} · {l.modalidad} · {l.experiencia} años de
              experiencia
            </p>

            <p className="mt-4 text-muted-foreground">{l.bio}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {l.especialidades.map((e: Especialidad) => (
                <span key={e} className="rounded-full border border-border px-3 py-1 text-sm">
                  {e}
                </span>
              ))}
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
              <Stat label="Nº colegiado" value={l.colegiado} />
              <Stat label="Tarifa" value={`${l.tarifa} € / sesión`} />
              <Stat label="Modalidad" value={l.modalidad} />
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => setContacto(true)}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" /> Contactar
              </button>
              <button
                onClick={() => toggle(l.id)}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm"
              >
                <Heart className={`h-4 w-4 ${isFav(l.id) ? "fill-primary text-primary" : ""}`} />
                {isFav(l.id) ? "Guardado" : "Guardar"}
              </button>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-card px-5 text-sm"
              >
                <Download className="h-4 w-4" /> Descargar CV
              </a>
            </div>
          </div>
        </header>

        {/* Reseñas */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Opiniones</h2>
          </div>
          {localResenas.length === 0 ? (
            <p className="mt-4 text-muted-foreground">
              Aún no hay reseñas. Sé el primero en dejar una.
            </p>
          ) : (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2">
              {localResenas.map((r, i) => (
                <li key={i} className="rounded-2xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{r.autor}</p>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <Star className="h-3.5 w-3.5 fill-foreground" /> {r.puntuacion}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{r.fecha}</p>
                  <p className="mt-3 text-sm">{r.texto}</p>
                </li>
              ))}
            </ul>
          )}

          <FormResena onAdd={(r) => setLocalResenas((prev) => [r, ...prev])} />
        </section>

        {/* Ubicación */}
        <section className="mt-14">
          <h2 className="text-xl font-semibold">Ubicación</h2>
          <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" /> {l.ciudad}, España
          </p>
          <div className="mt-4 overflow-hidden rounded-3xl border border-border">
            <iframe
              title={`Mapa de ${l.ciudad}`}
              src={`https://www.openstreetmap.org/export/embed.html?layer=mapnik&bbox=&marker=&q=${encodeURIComponent(
                l.ciudad + ", España",
              )}`}
              className="h-[360px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <a
            href={`https://www.openstreetmap.org/search?query=${encodeURIComponent(l.ciudad + ", España")}`}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm text-primary hover:underline"
          >
            Ver en OpenStreetMap →
          </a>
        </section>
      </article>

      {contacto && <ContactoModal nombre={l.nombre} onClose={() => setContacto(false)} />}

      <Footer />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-muted/50 px-4 py-3">
      <dt className="text-[11px] uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}

function FormResena({ onAdd }: { onAdd: (r: Resena) => void }) {
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");
  const [puntuacion, setPuntuacion] = useState(5);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!autor.trim() || !texto.trim()) return;
    onAdd({
      autor: autor.trim().slice(0, 60),
      texto: texto.trim().slice(0, 500),
      puntuacion,
      fecha: new Date().toLocaleDateString("es-ES", { month: "short", year: "numeric" }),
    });
    setAutor("");
    setTexto("");
    setPuntuacion(5);
  }

  return (
    <form onSubmit={submit} className="mt-8 rounded-2xl border border-border bg-card p-5">
      <h3 className="font-medium">Deja tu reseña</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
        <input
          value={autor}
          onChange={(e) => setAutor(e.target.value)}
          placeholder="Tu nombre"
          maxLength={60}
          className="h-11 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
        />
        <select
          value={puntuacion}
          onChange={(e) => setPuntuacion(Number(e.target.value))}
          className="h-11 rounded-full border border-border bg-background px-4 text-sm outline-none"
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} ★
            </option>
          ))}
        </select>
      </div>
      <textarea
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Cuenta tu experiencia…"
        maxLength={500}
        rows={3}
        className="mt-3 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
      />
      <button className="mt-3 inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background">
        Publicar reseña
      </button>
    </form>
  );
}

function ContactoModal({ nombre, onClose }: { nombre: string; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-foreground/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {sent ? (
          <div className="py-6 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground">
              <MessageCircle className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-lg font-semibold">Mensaje enviado</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {nombre} se pondrá en contacto contigo pronto.
            </p>
            <button
              onClick={onClose}
              className="mt-5 inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm text-background"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <h3 className="text-lg font-semibold">Contactar con {nombre}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Te responderá por email en menos de 48h.
            </p>
            <div className="mt-4 grid gap-3">
              <input
                required
                placeholder="Tu nombre"
                maxLength={80}
                className="h-11 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
              />
              <input
                required
                type="email"
                placeholder="Tu email"
                maxLength={120}
                className="h-11 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
              />
              <textarea
                required
                rows={4}
                maxLength={1000}
                placeholder="Cuéntale qué necesitas…"
                className="rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="h-10 rounded-full px-4 text-sm text-muted-foreground"
              >
                Cancelar
              </button>
              <button className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground">
                Enviar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
