import type { Projeto } from "./tipos";
import { projetosLocais } from "./projetos";

export const apiUrl = (import.meta.env.PUBLIC_API_URL ?? "").replace(/\/$/, "");

let cache: Promise<Projeto[]> | null = null;

async function buscar(): Promise<Projeto[]> {
  if (!apiUrl) return projetosLocais;
  try {
    const resposta = await fetch(`${apiUrl}/projetos`, { signal: AbortSignal.timeout(60_000) });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const dados = (await resposta.json()) as Projeto[];
    return dados.length ? dados.sort((a, b) => a.ordem - b.ordem) : projetosLocais;
  } catch (erro) {
    console.warn(`[projetos] usando dados locais: ${(erro as Error).message}`);
    return projetosLocais;
  }
}

export function getProjetos(): Promise<Projeto[]> {
  cache ??= buscar();
  return cache;
}
