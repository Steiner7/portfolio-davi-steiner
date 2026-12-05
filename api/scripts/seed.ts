import { db } from "../src/db/client.js";
import { projetos } from "../src/db/schema.js";
import { projetoSchema } from "../src/validacao.js";
import { projetosLocais } from "../../web/src/data/projetos.js";

for (const item of projetosLocais) {
  const dados = projetoSchema.parse(item);
  await db
    .insert(projetos)
    .values(dados)
    .onConflictDoUpdate({ target: projetos.slug, set: { ...dados, atualizadoEm: new Date() } });
  console.log(`✓ ${dados.slug}`);
}

console.log(`${projetosLocais.length} projetos sincronizados.`);
