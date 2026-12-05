const janelas = new Map<string, number[]>();

export function dentroDoLimite(chave: string, maximo: number, janelaMs: number): boolean {
  const agora = Date.now();
  const recentes = (janelas.get(chave) ?? []).filter((t) => agora - t < janelaMs);
  if (recentes.length >= maximo) {
    janelas.set(chave, recentes);
    return false;
  }
  recentes.push(agora);
  janelas.set(chave, recentes);
  return true;
}

setInterval(() => {
  const agora = Date.now();
  for (const [chave, tempos] of janelas) {
    if (tempos.every((t) => agora - t > 60 * 60 * 1000)) janelas.delete(chave);
  }
}, 10 * 60 * 1000).unref();
