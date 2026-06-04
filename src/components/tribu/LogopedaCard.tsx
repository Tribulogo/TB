import { Link } from "@tanstack/react-router";
import { Heart, MapPin, ShieldCheck, Star } from "lucide-react";
import { useFavoritos } from "@/lib/favoritos";
import { promedio, type Logopeda } from "@/data/logopedas";

export function LogopedaCard({ l }: { l: Logopeda }) {
  const { isFav, toggle } = useFavoritos();
  const rating = promedio(l.resenas);

  return (
    <Link
      to="/logopeda/$id"
      params={{ id: l.id }}
      className="group block overflow-hidden rounded-3xl bg-card transition hover:-translate-y-0.5"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
        <img
          src={l.foto}
          alt={l.nombre}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            toggle(l.id);
          }}
          aria-label="Favorito"
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur transition hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 ${isFav(l.id) ? "fill-primary text-primary" : "text-foreground"}`}
          />
        </button>
        {l.verificado && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground shadow-sm">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Verificado
          </span>
        )}
      </div>
      <div className="px-1 pt-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-[15px] font-semibold leading-tight">{l.nombre}</h3>
          {rating > 0 && (
            <span className="inline-flex items-center gap-1 text-sm">
              <Star className="h-3.5 w-3.5 fill-foreground" /> {rating.toFixed(1)}
            </span>
          )}
        </div>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> {l.ciudad} · {l.modalidad}
        </p>
        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
          {l.especialidades.join(" · ")}
        </p>
        <p className="mt-2 text-sm">
          <span className="font-semibold">{l.tarifa} €</span>{" "}
          <span className="text-muted-foreground">/ sesión</span>
        </p>
      </div>
    </Link>
  );
}
