import { useNavigate } from "@tanstack/react-router";
import { Search, MapPin, Sparkles, Monitor } from "lucide-react";
import { useState } from "react";
import { CIUDADES, type Modalidad } from "@/data/logopedas";
import { useEspecialidades } from "@/lib/especialidades";

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const ESPECIALIDADES = useEspecialidades();
  const [especialidad, setEspecialidad] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [modalidad, setModalidad] = useState<Modalidad | "">("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    navigate({
      to: "/buscar",
      search: {
        especialidad: especialidad || undefined,
        ciudad: ciudad || undefined,
        modalidad: modalidad || undefined,
      },
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`mx-auto flex w-full max-w-4xl flex-col items-stretch gap-2 rounded-3xl border border-border bg-card p-2 shadow-xl shadow-black/5 md:flex-row md:items-center md:gap-0 md:rounded-full md:p-1.5 ${
        compact ? "" : ""
      }`}
    >
      <Field icon={<Sparkles className="h-4 w-4" />} label="Especialidad">
        <select
          value={especialidad}
          onChange={(e) => setEspecialidad(e.target.value)}
          className="w-full bg-transparent text-sm outline-none"
        >
          <option value="">Cualquiera</option>
          {ESPECIALIDADES.map((e) => (
            <option key={e}>{e}</option>
          ))}
        </select>
      </Field>
      <Divider />
      <Field icon={<MapPin className="h-4 w-4" />} label="Ciudad">
        <select
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
          className="w-full bg-transparent text-sm outline-none"
        >
          <option value="">Toda España</option>
          {CIUDADES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </Field>
      <Divider />
      <Field icon={<Monitor className="h-4 w-4" />} label="Modalidad">
        <select
          value={modalidad}
          onChange={(e) => setModalidad(e.target.value as Modalidad | "")}
          className="w-full bg-transparent text-sm outline-none"
        >
          <option value="">Indiferente</option>
          <option>Presencial</option>
          <option>Online</option>
          <option>Ambas</option>
        </select>
      </Field>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:opacity-95 md:h-12 md:px-5"
      >
        <Search className="h-4 w-4" />
        Buscar
      </button>
    </form>
  );
}

function Field({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-1 items-center gap-3 rounded-2xl px-4 py-2 transition hover:bg-muted/60 md:rounded-full">
      <span className="text-muted-foreground">{icon}</span>
      <span className="flex flex-1 flex-col">
        <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        {children}
      </span>
    </label>
  );
}

function Divider() {
  return <span className="hidden h-8 w-px bg-border md:block" />;
}
