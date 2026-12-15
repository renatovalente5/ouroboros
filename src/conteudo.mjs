// O conteúdo que as três propostas partilham (cada uma arruma-o à sua maneira): os textos da marca, a encomenda
// pelo WhatsApp e as páginas legais. Os textos da lei vêm da legal-comum; o que a marca ainda não disse aparece
// «[por confirmar: …]» (só na pré-visualização). A identificação NÃO vai no rodapé: Contactos, Termos e
// Privacidade. O Livro de Reclamações só no rodapé, discreto.
import {
  COMO_SE_FAZ_A_ENCOMENDA, LIVRE_RESOLUCAO, FORMULARIO_LIVRE_RESOLUCAO, textoGarantia, ralHtml,
  destinatariosHtml, direitosHtml, LIVRO_URL,
} from '../legal-comum/index.mjs';
import { MARCA, CATALOGO, esc, url, absoluto, porConfirmar, waUrl, WA_DUVIDA, instagramUrl, icone } from './util.mjs';

const e = MARCA.empresa;
const valor = (v, falta) => (typeof v === 'string' && v.trim() ? esc(v.trim()) : porConfirmar(falta));
const emailHtml = `<a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>`;
const paragrafos = (t) => t.split('\n\n').map((x) => `<p>${esc(x)}</p>`).join('');

export const identificacao = () => `<ul class="identificacao">
  <li><span>Nome</span> ${valor(e.nome, 'nome ou firma de quem vende')}</li>
  <li><span>NIF</span> ${valor(e.nif, 'NIF')}</li>
  <li><span>Morada</span> ${valor(e.morada, 'morada')}</li>
  <li><span>Email</span> ${emailHtml}</li>
</ul>`;

const pagamentos = MARCA.pagamentos?.length ? esc(MARCA.pagamentos.join(', ')) : porConfirmar('formas de pagamento');
const envios = MARCA.envios ? esc(MARCA.envios) : porConfirmar('portes e prazos de entrega');

export const passosEncomenda = () => COMO_SE_FAZ_A_ENCOMENDA({
  canal: 'whatsapp', pagamentos: MARCA.pagamentos || [], urlTermos: url('/termos/'), classe: 'passos',
});

// ——— O ciclo (a página da marca) ———
export const CICLO = {
  titulo: 'O ciclo nunca termina.',
  frase: 'Ouroboros é a serpente que morde a própria cauda: o símbolo antigo de um ciclo sem fim.',
  texto: [
    'No Jiu-Jitsu é igual. Treinas, cais, aprendes e voltas ao tatame no dia seguinte. Sempre mais um treino, sempre mais um passo.',
    'A Ouroboros Fightwear faz roupa para esse caminho: rashguards para o No-Gi e sweats para antes e depois do treino.',
  ],
  ingles: MARCA.ingles,
  factos: [
    { t: 'BJJ e No-Gi', d: 'Roupa para treinar com e sem kimono.' },
    { t: 'Primeiro lote', d: 'A rashguard nasceu numa pré-venda, em agosto de 2026.' },
    { t: 'Em Portugal', d: 'Encomendas pelo WhatsApp.' },
  ],
};

// ——— Como encomendar ———
export const ENCOMENDAR = {
  titulo: 'Como encomendar',
  frase: 'As encomendas fazem-se pelo WhatsApp: escolhes a peça, a cor e o tamanho, e respondemos com o total.',
  linhas: [
    { icone: 'cartao', t: 'Pagamento', d: pagamentos },
    { icone: 'caixa', t: 'Envios', d: envios },
    { icone: 'regua', t: 'Tamanhos', d: porConfirmar('medidas de cada tamanho') },
    { icone: 'escudo', t: 'Trocas e garantia', d: `<a href="${url('/termos/')}#livre-resolucao">Ver as condições</a>` },
  ],
};

// ——— Contactos ———
export const CONTACTOS = {
  titulo: 'Contactos',
  frase: 'Para encomendas, tamanhos ou qualquer dúvida.',
  canais: [
    { icone: 'whatsapp', t: 'WhatsApp', d: 'Enviar uma mensagem', href: waUrl(WA_DUVIDA), externo: true },
    { icone: 'email', t: 'Email', d: MARCA.email, href: `mailto:${MARCA.email}` },
    { icone: 'instagram', t: 'Instagram', d: '@' + MARCA.instagram, href: instagramUrl(), externo: true },
  ],
};

export const canalHtml = (c, classe) => `<a class="${classe}" href="${esc(c.href)}"${c.externo ? ' rel="noopener" target="_blank"' : ''}>
  <span class="${classe}__icone">${icone(c.icone)}</span>
  <span class="${classe}__texto"><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></span>
  ${icone('seta', `icone ${classe}__seta`)}
</a>`;

// ——— Páginas legais (iguais nas três; noindex e fora do mapa do site) ———
export const TERMOS = {
  titulo: 'Termos e condições',
  frase: 'As condições das encomendas da Ouroboros Fightwear.',
  html: () => `
<h2>1. Quem vende</h2>
${identificacao()}
<h2>2. Como se faz a encomenda</h2>
${passosEncomenda()}
<h2>3. Preços e pagamento</h2>
<p>Os preços incluem IVA. O total, com os portes, vem no resumo que lhe enviamos antes de confirmar. Formas de pagamento: ${pagamentos}.</p>
<h2>4. Prazos e entrega</h2>
<p>${envios}</p>
<h2 id="livre-resolucao">5. Direito de livre resolução</h2>
<p>${esc(LIVRE_RESOLUCAO)}</p>
<p>Pode dizer-nos por email para ${emailHtml} ou usar este formulário:</p>
<pre>${esc(FORMULARIO_LIVRE_RESOLUCAO)}</pre>
<h2>6. Garantia</h2>
${paragrafos(textoGarantia())}
<h2>7. Litígios e reclamações</h2>
${ralHtml({ ambito: 'nacional' })}
<p>Pode também usar o <a href="${LIVRO_URL}" rel="noopener">Livro de Reclamações Eletrónico</a>.</p>`,
};

export const PRIVACIDADE = {
  titulo: 'Política de privacidade',
  frase: 'Que dados tratamos, para quê, e os seus direitos.',
  html: () => `
<h2>Quem trata os dados</h2>
${identificacao()}
<h2>Que dados e para quê</h2>
<ul>
  <li><strong>Mensagens:</strong> o nome, o número ou o email e o que nos escreve no WhatsApp, por email ou no Instagram, para responder e tratar da encomenda (12 meses).</li>
  <li><strong>Encomendas:</strong> nome, morada de entrega, contacto e NIF (se o der), para enviar e faturar a encomenda (execução do contrato e obrigações fiscais). Guardamos as encomendas 10 anos, como a lei fiscal obriga.</li>
  <li><strong>Este site</strong> não usa cookies nem estatísticas e não tem formulários.</li>
</ul>
<h2>A quem os damos</h2>
${destinatariosHtml({ alojamento: 'cloudflare', email: 'google', whatsapp: true, instagram: true }, { formato: 'lista' })}
<h2>Os seus direitos</h2>
${direitosHtml({ email: MARCA.email })}`,
};

export const ERRO = {
  titulo: 'Esta página não existe.',
  frase: 'Não precisas de ser perfeito — precisas de continuar.',
};

export const produtos = CATALOGO.produtos;
export const categorias = CATALOGO.categorias;
export const produto = (id) => CATALOGO.produtos.find((p) => p.id === id);
export const outros = (p) => CATALOGO.produtos.filter((x) => x.id !== p.id);
export { absoluto };
