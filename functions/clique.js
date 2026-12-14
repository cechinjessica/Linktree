// Conta os cliques nos botões da página. O script em public/index.html manda o
// nome do botão; os totais ficam no KV ligado ao projeto como CLIQUES, em duas
// chaves: "midia-kit" (desde sempre) e "midia-kit:2026-12" (no mês).
const BOTOES = new Set([
  'parceria', 'yoga', 'midia-kit', 'indicacoes',
  'instagram', 'youtube', 'substack', 'linkedin', 'github', 'site',
]);

export async function onRequestPost({ request, env }) {
  const botao = (await request.text()).trim();
  if (env.CLIQUES && BOTOES.has(botao)) {
    const mes = new Date().toISOString().slice(0, 7);
    await Promise.all([botao, `${botao}:${mes}`].map(async (chave) => {
      const total = parseInt((await env.CLIQUES.get(chave)) ?? '0', 10);
      await env.CLIQUES.put(chave, String(total + 1));
    }));
  }
  return new Response(null, { status: 204 });
}
