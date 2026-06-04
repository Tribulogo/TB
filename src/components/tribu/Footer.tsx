import { Link } from "@tanstack/react-router";
import logo from "@/assets/tribulogo-logo.jpg.asset.json";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-sm sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <img src={logo.url} alt="Tribulogo" className="h-9 w-9 object-contain" />
            <span className="font-semibold">Tribulogo</span>
          </div>
          <p className="mt-3 text-muted-foreground">
            Logopedas verificados en España. Conectamos pacientes y familias con los mejores
            profesionales.
          </p>
        </div>
        <div>
          <h4 className="font-medium">Plataforma</h4>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>Buscar logopeda</li>
            <li>Especialidades</li>
            <li>Ciudades</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Profesionales</h4>
          <ul className="mt-3 space-y-2 text-muted-foreground">
            <li>Registro</li>
            <li>Verificación de colegiación</li>
            <li>Gestión de perfil</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Tribulogo · Hecho con cuidado en España ·{" "}
        <Link to="/admin/especialidades" className="hover:text-foreground">
          Admin
        </Link>
      </div>
    </footer>
  );
}
