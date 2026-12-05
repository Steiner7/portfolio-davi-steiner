import { timingSafeEqual } from "node:crypto";
import { Hono, type MiddlewareHandler } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "./db/client.js";
import { mensagens, projetos } from "./db/schema.js";
import { contatoSchema, projetoSchema } from "./validacao.js";
import { dentroDoLimite } from "./limite.js";
import { republicarSite } from "./republicar.js";
import { notificarContato } from "./notificacao.js";

const origens = (process.env.ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const ipDe = (c: { req: { header: (n: string) => string | undefined } }) =>
  c.req.header("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconhecido";

const somenteAdmin: MiddlewareHandler = async (c, next) => {
  const esperado = process.env.ADMIN_TOKEN ?? "";
  const recebido = c.req.header("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const a = Buffer.from(recebido);
  const b = Buffer.from(esperado);
  if (!esperado || a.length !== b.length || !timingSafeEqual(a, b)) {
    return c.json({ erro: "Não autorizado." }, 401);
  }
  await next();
};

const pedirNovoBuild = () =>
  republicarSite().catch((erro) => console.error("Falha ao pedir novo build do site:", erro));

const publico = ({ id, criadoEm, atualizadoEm, ...resto }: typeof projetos.$inferSelect) => resto;

export const app = new Hono();

app.use("*", secureHeaders());
app.use(
  "*",
  cors({
    origin: (origem) => (origens.includes(origem) ? origem : null),
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    maxAge: 86400,
  }),
);

app.get("/", (c) => c.json({ nome: "portfolio-api", status: "ok" }));
app.get("/saude", (c) => c.json({ status: "ok", horario: new Date().toISOString() }));

app.get("/projetos", async (c) => {
  const lista = await db.select().from(projetos).orderBy(asc(projetos.ordem), desc(projetos.ano));
  c.header("Cache-Control", "public, max-age=60");
  return c.json(lista.map(publico));
});

app.get("/projetos/:slug", async (c) => {
  const [projeto] = await db.select().from(projetos).where(eq(projetos.slug, c.req.param("slug"))).limit(1);
  if (!projeto) return c.json({ erro: "Projeto não encontrado." }, 404);
  return c.json(publico(projeto));
});

app.post("/contato", async (c) => {
  const ip = ipDe(c);
  if (!dentroDoLimite(`contato:${ip}`, 5, 15 * 60 * 1000)) {
    return c.json({ erro: "Muitas mensagens em pouco tempo. Aguarde alguns minutos." }, 429);
  }
  const corpo = await c.req.json().catch(() => null);
  const resultado = contatoSchema.safeParse(corpo);
  if (!resultado.success) {
    return c.json({ erro: resultado.error.issues[0]?.message ?? "Dados inválidos." }, 400);
  }
  const { site, ...dados } = resultado.data;
  if (site) return c.json({ ok: true }, 201);

  await db.insert(mensagens).values({ ...dados, ip });
  notificarContato(dados).catch((erro) => console.error("Falha ao enviar notificação por e-mail:", erro));
  return c.json({ ok: true }, 201);
});

app.get("/admin/mensagens", somenteAdmin, async (c) => {
  const lista = await db.select().from(mensagens).orderBy(desc(mensagens.criadoEm)).limit(200);
  return c.json(lista);
});

app.put("/admin/projetos/:slug", somenteAdmin, async (c) => {
  const corpo = await c.req.json().catch(() => null);
  const resultado = projetoSchema.safeParse({ ...corpo, slug: c.req.param("slug") });
  if (!resultado.success) return c.json({ erro: resultado.error.issues }, 400);

  const [salvo] = await db
    .insert(projetos)
    .values(resultado.data)
    .onConflictDoUpdate({ target: projetos.slug, set: { ...resultado.data, atualizadoEm: new Date() } })
    .returning();
  pedirNovoBuild();
  return c.json(publico(salvo));
});

app.delete("/admin/projetos/:slug", somenteAdmin, async (c) => {
  const removidos = await db.delete(projetos).where(eq(projetos.slug, c.req.param("slug"))).returning({ id: projetos.id });
  if (!removidos.length) return c.json({ erro: "Projeto não encontrado." }, 404);
  pedirNovoBuild();
  return c.body(null, 204);
});

app.notFound((c) => c.json({ erro: "Rota não encontrada." }, 404));
app.onError((erro, c) => {
  console.error(erro);
  return c.json({ erro: "Erro interno." }, 500);
});
