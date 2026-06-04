import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Plus, Trash2, Save, RotateCcw, Lock, Pencil, Check, X } from "lucide-react";
import { Header } from "@/components/tribu/Header";
import { Footer } from "@/components/tribu/Footer";
import { useEspecialidades, setEspecialidades, resetEspecialidades } from "@/lib/especialidades";
import { verifyAdminPassword, checkAdminSession, logoutAdmin } from "@/lib/admin.functions";

export const Route = createFileRoute("/admin/especialidades")({
  head: () => ({
    meta: [{ title: "Admin · Especialidades · Tribulogo" }, { name: "robots", content: "noindex" }],
  }),
  component: AdminEspecialidades,
});

function AdminEspecialidades() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    checkAdminSession()
      .then((r) => setAuthed(r.authed))
      .catch(() => setAuthed(false));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        {authed === null ? (
          <p className="text-center text-sm text-muted-foreground">Cargando…</p>
        ) : authed ? (
          <Panel />
        ) : (
          <Login onOk={() => setAuthed(true)} />
        )}
      </section>
      <Footer />
    </div>
  );
}

function Login({ onOk }: { onOk: () => void }) {
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
          const res = await verifyAdminPassword({ data: { password: pass } });
          if (res.ok) {
            onOk();
          } else {
            setError(res.error ?? "Contraseña incorrecta");
          }
        } catch {
          setError("Error al validar. Inténtalo de nuevo.");
        } finally {
          setLoading(false);
        }
      }}
      className="mx-auto max-w-sm rounded-3xl border border-border bg-card p-8 shadow-xl shadow-black/5"
    >
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent text-accent-foreground">
        <Lock className="h-5 w-5" />
      </div>
      <h1 className="mt-4 text-center text-xl font-semibold">Panel de administración</h1>
      <p className="mt-1 text-center text-sm text-muted-foreground">
        Introduce la contraseña para gestionar especialidades.
      </p>
      <input
        type="password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        placeholder="Contraseña"
        className="mt-6 h-11 w-full rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
      />
      {error && <p className="mt-2 text-center text-xs text-destructive">{error}</p>}
      <button
        disabled={loading}
        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground hover:opacity-95 disabled:opacity-50"
      >
        {loading ? "Verificando…" : "Acceder"}
      </button>
    </form>
  );
}

function Panel() {
  const current = useEspecialidades();
  const [draft, setDraft] = useState<string[]>(current);
  const [nueva, setNueva] = useState("");
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editValue, setEditValue] = useState("");
  const [saved, setSaved] = useState(false);

  const dirty = JSON.stringify(draft) !== JSON.stringify(current);

  function add() {
    const v = nueva.trim();
    if (!v) return;
    if (draft.some((e) => e.toLowerCase() === v.toLowerCase())) return;
    setDraft([...draft, v]);
    setNueva("");
  }

  function remove(i: number) {
    setDraft(draft.filter((_, idx) => idx !== i));
  }

  function startEdit(i: number) {
    setEditIdx(i);
    setEditValue(draft[i]);
  }

  function confirmEdit() {
    if (editIdx === null) return;
    const v = editValue.trim();
    if (!v) return;
    setDraft(draft.map((e, idx) => (idx === editIdx ? v : e)));
    setEditIdx(null);
    setEditValue("");
  }

  function save() {
    setEspecialidades(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function restoreDefaults() {
    if (!confirm("¿Restaurar la lista por defecto?")) return;
    resetEspecialidades();
    setTimeout(() => setDraft(getFresh()), 0);
  }

  return (
    <div>
      <header className="flex items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-xs text-accent-foreground">
            Administración
          </span>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Especialidades</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Renombra, añade o elimina las especialidades que aparecen en el buscador y los perfiles.
          </p>
        </div>
        <button
          onClick={async () => {
            try {
              await logoutAdmin();
            } finally {
              location.reload();
            }
          }}
          className="text-xs text-muted-foreground hover:text-foreground"
        >
          Salir
        </button>
      </header>

      <div className="mt-8 rounded-3xl border border-border bg-card p-6 shadow-sm">
        <div className="flex gap-2">
          <input
            value={nueva}
            onChange={(e) => setNueva(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                add();
              }
            }}
            placeholder="Añadir nueva especialidad…"
            maxLength={60}
            className="h-11 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
          />
          <button
            onClick={add}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-foreground px-4 text-sm font-medium text-background hover:opacity-90"
          >
            <Plus className="h-4 w-4" /> Añadir
          </button>
        </div>

        <ul className="mt-6 divide-y divide-border">
          {draft.length === 0 && (
            <li className="py-6 text-center text-sm text-muted-foreground">
              No hay especialidades. Añade la primera.
            </li>
          )}
          {draft.map((esp, i) => (
            <li key={i} className="flex items-center gap-3 py-3">
              {editIdx === i ? (
                <>
                  <input
                    autoFocus
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") confirmEdit();
                      if (e.key === "Escape") setEditIdx(null);
                    }}
                    maxLength={60}
                    className="h-10 flex-1 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
                  />
                  <button
                    onClick={confirmEdit}
                    className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"
                    aria-label="Confirmar"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setEditIdx(null)}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border hover:bg-muted"
                    aria-label="Cancelar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 text-sm">{esp}</span>
                  <button
                    onClick={() => startEdit(i)}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-muted"
                    aria-label="Renombrar"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(i)}
                    className="grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    aria-label="Eliminar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <button
            onClick={restoreDefaults}
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restaurar valores por defecto
          </button>
          <div className="flex items-center gap-3">
            {saved && <span className="text-xs text-primary">Guardado ✓</span>}
            <button
              onClick={save}
              disabled={!dirty}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Save className="h-4 w-4" /> Guardar cambios
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Los cambios se aplican al instante en el buscador, la página principal y el registro de
        logopedas.
      </p>
    </div>
  );
}

function getFresh(): string[] {
  // Re-read from store after reset.
  const ev = new CustomEvent("noop");
  void ev;
  const raw =
    typeof window !== "undefined" ? localStorage.getItem("tribulogo:especialidades") : null;
  if (raw) {
    try {
      const p = JSON.parse(raw);
      if (Array.isArray(p)) return p as string[];
    } catch {
      // ignore
    }
  }
  return [
    "Dislexia",
    "Lectoescritura",
    "Retraso del lenguaje",
    "Deglución",
    "Motricidad orofacial",
    "Atención temprana",
    "TEA",
    "Voz",
  ];
}
