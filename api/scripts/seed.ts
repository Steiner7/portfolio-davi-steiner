import { notInArray } from "drizzle-orm";
import { db } from "../src/db/client.js";
import { projetos } from "../src/db/schema.js";
import { projetoSchema } from "../src/validacao.js";
import { republicarSite } from "../src/republicar.js";
import { projetosLocais } from "../../web/src/data/projetos.js";

const lista = projetosLocais.map((item) => projetoSchema.parse(item));

for (const dados of lista) {
  await db
    .insert(projetos)
    .values(dados)
    .onConflictDoUpdate({ target: projetos.slug, set: { ...dados, atualizadoEm: new Date() } });
  console.log(`✓ ${dados.slug}`);
}

const removidos = await db
  .delete(projetos)
  .where(notInArray(projetos.slug, lista.map((p) => p.slug)))
  .returning({ slug: projetos.slug });
removidos.forEach((p) => console.log(`✗ ${p.slug} removido`));

console.log(`${lista.length} projetos sincronizados, ${removidos.length} removidos.`);

try {
  if (await republicarSite()) console.log("Novo build do site pedido ao Cloudflare.");
  else console.log("CLOUDFLARE_DEPLOY_HOOK não definida: faça um novo deploy no Cloudflare para o site mostrar as mudanças.");
} catch (erro) {
  console.error(`Não foi possível pedir o build ao Cloudflare: ${(erro as Error).message}`);
}
