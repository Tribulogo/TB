import { useEffect, useState } from "react";

const KEY = "tribulogo:favoritos";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function useFavoritos() {
  const [favs, setFavs] = useState<string[]>([]);
  useEffect(() => setFavs(read()), []);

  function toggle(id: string) {
    setFavs((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }

  return { favs, toggle, isFav: (id: string) => favs.includes(id) };
}
