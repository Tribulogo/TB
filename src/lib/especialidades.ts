import { useEffect, useState } from "react";
import { ESPECIALIDADES_DEFAULT } from "@/data/logopedas";

const KEY = "tribulogo:especialidades";
const EVENT = "tribulogo:especialidades:changed";

function read(): string[] {
  if (typeof window === "undefined") return [...ESPECIALIDADES_DEFAULT];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [...ESPECIALIDADES_DEFAULT];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((x) => typeof x === "string")) {
      return parsed;
    }
  } catch {
    // ignore
  }
  return [...ESPECIALIDADES_DEFAULT];
}

function write(list: string[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function getEspecialidades(): string[] {
  return read();
}

export function setEspecialidades(list: string[]) {
  write(list);
}

export function resetEspecialidades() {
  localStorage.removeItem(KEY);
  window.dispatchEvent(new CustomEvent(EVENT));
}

export function useEspecialidades(): string[] {
  const [list, setList] = useState<string[]>(() => read());
  useEffect(() => {
    const refresh = () => setList(read());
    refresh();
    window.addEventListener(EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return list;
}
