import { createServerFn } from "@tanstack/react-start";
import { useSession } from "@tanstack/react-start/server";
import { z } from "zod";

type AdminSession = { authed?: true; at?: number };

function sessionConfig() {
  const password =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD ||
    "fallback-dev-only-secret-change-me-please-32chars";
  return {
    password: password.padEnd(32, "x"),
    name: "tribulogo_admin",
    maxAge: 60 * 60 * 4, // 4h
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "strict" as const,
      path: "/",
    },
  };
}

export const verifyAdminPassword = createServerFn({ method: "POST" })
  .inputValidator(z.object({ password: z.string().min(1).max(200) }))
  .handler(async ({ data }) => {
    const expected = process.env.ADMIN_PASSWORD;
    if (!expected) {
      return { ok: false as const, error: "Admin no configurado en el servidor." };
    }
    if (data.password !== expected) {
      return { ok: false as const, error: "Contraseña incorrecta" };
    }
    const session = await useSession<AdminSession>(sessionConfig());
    await session.update({ authed: true, at: Date.now() });
    return { ok: true as const };
  });

export const checkAdminSession = createServerFn({ method: "GET" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  return { authed: session.data.authed === true };
});

export const logoutAdmin = createServerFn({ method: "POST" }).handler(async () => {
  const session = await useSession<AdminSession>(sessionConfig());
  await session.clear();
  return { ok: true as const };
});
