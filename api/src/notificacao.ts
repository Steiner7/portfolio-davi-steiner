interface Mensagem {
  nome: string;
  email: string;
  mensagem: string;
}

const escapar = (texto: string) =>
  texto.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function montarHtml({ nome, email, mensagem }: Mensagem) {
  const data = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });
  return `<!doctype html>
<html lang="pt-BR">
  <body style="margin:0;padding:24px;background:#f4f4f8;font-family:Segoe UI,Roboto,Arial,sans-serif;color:#12121c">
    <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden">
      <tr><td style="padding:24px 28px;background:linear-gradient(120deg,#7c5cff,#22d3ee);color:#ffffff">
        <div style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;opacity:.9">Portfólio · Nova mensagem</div>
        <div style="font-size:22px;font-weight:700;margin-top:6px">${escapar(nome)} entrou em contato</div>
      </td></tr>
      <tr><td style="padding:24px 28px">
        <p style="margin:0 0 6px;font-size:13px;color:#6b6b80">E-mail</p>
        <p style="margin:0 0 18px"><a href="mailto:${escapar(email)}" style="color:#7c5cff">${escapar(email)}</a></p>
        <p style="margin:0 0 6px;font-size:13px;color:#6b6b80">Mensagem</p>
        <p style="margin:0;white-space:pre-wrap;line-height:1.6">${escapar(mensagem)}</p>
        <p style="margin:24px 0 0;font-size:12px;color:#8a8aa0">Recebida em ${data}. Responda este e-mail para falar direto com ${escapar(nome)}.</p>
      </td></tr>
    </table>
  </body>
</html>`;
}

export async function notificarContato(dados: Mensagem): Promise<void> {
  const chave = process.env.RESEND_API_KEY;
  const destino = process.env.NOTIFY_EMAIL;
  if (!chave || !destino) return;

  const resposta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${chave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM ?? "Portfólio <onboarding@resend.dev>",
      to: [destino],
      reply_to: dados.email,
      subject: `Nova mensagem no portfólio: ${dados.nome}`,
      html: montarHtml(dados),
      text: `${dados.nome} <${dados.email}>\n\n${dados.mensagem}`,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!resposta.ok) {
    throw new Error(`Resend respondeu ${resposta.status}: ${await resposta.text()}`);
  }
}
