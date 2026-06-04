import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CheckCircle2, FileText, IdCard, UserCircle2 } from "lucide-react";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { CIUDADES } from "@/data/logopedas";
import { useEspecialidades } from "@/lib/especialidades";

export const Route = createFileRoute("/profesionales")({
  head: () => ({
    meta: [
      { title: "Portal del logopeda · Tribulogo" },
      {
        name: "description",
        content:
          "Regístrate como logopeda, sube tu CV y colegiación, y gestiona tu perfil profesional en Tribulogo.",
      },
    ],
  }),
  component: Profesionales,
});

function Profesionales() {
  const [sent, setSent] = useState(false);
  const ESPECIALIDADES = useEspecialidades();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:py-20">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
            Portal del logopeda
          </span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Crece tu consulta con Tribulogo.
          </h1>
          <p className="mt-4 max-w-lg text-muted-foreground">
            Crea tu perfil verificado, comparte tu currículum y empieza a recibir solicitudes de
            pacientes en tu zona o en línea.
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <Beneficio
              icon={<UserCircle2 className="h-5 w-5" />}
              title="Gestión sencilla de perfil"
            >
              Actualiza foto, especialidades, tarifa y disponibilidad cuando quieras.
            </Beneficio>
            <Beneficio icon={<FileText className="h-5 w-5" />} title="CV descargable">
              Tus pacientes pueden descargar tu currículum directamente desde tu perfil.
            </Beneficio>
            <Beneficio icon={<IdCard className="h-5 w-5" />} title="Verificación de colegiación">
              Sube tu número de colegiado y obtén la insignia de profesional verificado.
            </Beneficio>
          </ul>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-xl shadow-black/5 sm:p-8">
          {sent ? (
            <div className="py-8 text-center">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-xl font-semibold">Solicitud recibida</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Revisaremos tu colegiación y te contactaremos en 48h para activar tu perfil
                verificado.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="grid gap-4"
            >
              <h2 className="text-xl font-semibold">Regístrate como logopeda</h2>
              <Input label="Nombre completo" name="nombre" required maxLength={80} />
              <Input label="Email profesional" name="email" type="email" required maxLength={120} />
              <div className="grid gap-4 sm:grid-cols-2">
                <Select label="Ciudad" name="ciudad" required options={[...CIUDADES]} />
                <Input label="Nº de colegiado" name="colegiado" required maxLength={20} />
              </div>
              <div>
                <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Especialidades
                </label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {ESPECIALIDADES.map((e) => (
                    <label
                      key={e}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-background px-3 py-1.5 text-xs has-[input:checked]:border-primary has-[input:checked]:bg-primary/10 has-[input:checked]:text-primary"
                    >
                      <input type="checkbox" name="especialidades" value={e} className="sr-only" />
                      {e}
                    </label>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <File label="Currículum (PDF)" name="cv" />
                <File label="Colegiación" name="colegiacion" />
              </div>
              <button className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground hover:opacity-95">
                Enviar solicitud
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Al enviar aceptas el código deontológico de Tribulogo.
              </p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

function Beneficio({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground">
        {icon}
      </span>
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-muted-foreground">{children}</p>
      </div>
    </li>
  );
}

function Input({
  label,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <input
        {...rest}
        className="mt-1 h-11 w-full rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
      />
    </label>
  );
}

function Select({
  label,
  options,
  ...rest
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <select
        {...rest}
        className="mt-1 h-11 w-full rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
      >
        <option value="">Selecciona…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

function File({ label, name }: { label: string; name: string }) {
  return (
    <label className="block">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <input
        type="file"
        name={name}
        accept=".pdf,.jpg,.png"
        className="mt-1 block w-full cursor-pointer rounded-2xl border border-dashed border-border bg-background px-3 py-2.5 text-xs file:mr-3 file:rounded-full file:border-0 file:bg-foreground file:px-3 file:py-1.5 file:text-xs file:text-background"
      />
    </label>
  );
}
