export async function republicarSite(): Promise<boolean> {
  const hook = process.env.CLOUDFLARE_DEPLOY_HOOK;
  if (!hook) return false;
  const resposta = await fetch(hook, { method: "POST", signal: AbortSignal.timeout(15_000) });
  if (!resposta.ok) throw new Error(`Deploy Hook respondeu HTTP ${resposta.status}`);
  return true;
}
