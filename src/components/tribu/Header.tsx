import { Link } from "@tanstack/react-router";
import { Heart, UserCircle2 } from "lucide-react";
import logo from "@/assets/tribulogo-logo.jpg.asset.json";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo.url} alt="Tribulogo" className="h-10 w-10 object-contain" />
          <span className="text-lg font-semibold tracking-tight">Tribulogo</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          <Link to="/buscar" className="hover:text-foreground">
            Buscar logopeda
          </Link>
          <Link to="/profesionales" className="hover:text-foreground">
            Soy logopeda
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            to="/favoritos"
            className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm text-foreground hover:bg-muted sm:inline-flex"
          >
            <Heart className="h-4 w-4" /> Favoritos
          </Link>
          <Link
            to="/profesionales"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-card px-3 text-sm shadow-sm hover:shadow"
          >
            <UserCircle2 className="h-5 w-5 text-muted-foreground" />
            <span className="hidden sm:inline">Acceder</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
