// Peças pequenas que os três sites usam: caminhos, escapar texto, imagens, ícones e a ligação do WhatsApp.
import { readFileSync } from 'node:fs';

const raiz = new URL('..', import.meta.url);
const ler = (f) => JSON.parse(readFileSync(new URL(f, raiz), 'utf8'));

export const MARCA = ler('content/marca.json');
export const CATALOGO = ler('content/produtos.json');
export const IMAGENS = ler('content/imagens.json');

// A configuração da construção (src/build.mjs preenche-a a partir da linha de comandos).
export const CFG = { variante: 'a', base: '', baseImg: '', site: 'http://127.0.0.1:8993', propostas: null, previa: true, versao: '1' };

export const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Ligação dentro desta proposta: url('/colecao/') → '/ouroboros/propostas/b/colecao/'. */
export const url = (caminho = '/') => `${CFG.base}${caminho}`;
/** Ficheiro partilhado pelas três propostas (fica na A): asset('/assets/css/a.css'). */
export const asset = (caminho) => `${CFG.baseImg}${caminho}`;
export const absoluto = (caminho) => `${CFG.site}${CFG.base}${caminho}`;
export const absolutoAsset = (caminho) => `${CFG.site}${CFG.baseImg}${caminho}`;

/** O que o cliente ainda não disse: aparece assim na pré-visualização (e um teste impede que vá para o ar). */
export const porConfirmar = (o) => `<span class="por-confirmar">[por confirmar: ${esc(o)}]</span>`;

// ——— WhatsApp: só a ligação, sem mostrar o número (regra do Renato) ———
export const waUrl = (texto) => `https://wa.me/${MARCA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`;
export const WA_GERAL = 'Olá! Vi o vosso site e queria fazer uma encomenda.';
export const WA_DUVIDA = 'Olá! Tenho uma dúvida sobre a Ouroboros.';
/** A mensagem de uma peça: «Olá! Quero fazer esta encomenda: • Rashguard Ouroboros, mangas roxas, tamanho M». */
export function waPeca(p, cor, tamanho) {
  const partes = [p.nome];
  if (cor) partes.push(cor.rotulo);
  partes.push(tamanho ? `tamanho ${tamanho}` : 'tamanho por escolher');
  return `Olá! Quero fazer esta encomenda:\n• ${partes.join(', ')}\nPodem dizer-me o total com o envio?`;
}
export const instagramUrl = () => `https://www.instagram.com/${MARCA.instagram}/`;

// ——— imagens ———
/** <img> responsivo de uma fotografia de media/ (webp nas larguras de content/imagens.json). */
export function foto(nome, { alt = '', sizes = '100vw', classe = '', prioridade = false, atributos = '' } = {}) {
  const m = IMAGENS[nome];
  if (!m) throw new Error(`Imagem desconhecida: ${nome} (correr scripts/imagens.py)`);
  const srcset = m.larguras.map((w) => `${asset(`/assets/img/${nome}-${w}.webp`)} ${w}w`).join(', ');
  const maior = m.larguras.at(-1);
  return `<img${classe ? ` class="${classe}"` : ''} src="${asset(`/assets/img/${nome}-${maior}.webp`)}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt)}"${prioridade ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${atributos ? ' ' + atributos : ''}>`;
}
export const jpgDe = (nome) => absolutoAsset(`/assets/img/${nome}-${IMAGENS[nome].larguras.at(-1)}.jpg`);

/** As imagens de uma peça: as cores (desenhos em SVG) ou as fotografias. */
export function imagensDaPeca(p) {
  if (p.cores?.length) {
    return p.cores.map((c) => ({ cor: c.id, svg: c.imagem, alt: `${p.nome}, ${c.rotulo} (desenho)` }));
  }
  return (p.imagens || []).map((n) => ({ foto: n, alt: `${p.nome}: as costas, com o emblema da Ouroboros` }));
}
/** Uma imagem de peça como <img>. */
export function imgPeca(im, { sizes = '(min-width: 900px) 40vw, 90vw', classe = '', prioridade = false, atributos = '' } = {}) {
  if (im.svg) {
    return `<img${classe ? ` class="${classe}"` : ''} src="${asset('/assets/img/' + im.svg)}" width="1000" height="1000" alt="${esc(im.alt)}"${prioridade ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${atributos ? ' ' + atributos : ''}>`;
  }
  return foto(im.foto, { alt: im.alt, sizes, classe, prioridade, atributos });
}
export const categoriaDe = (id) => CATALOGO.categorias.find((c) => c.id === id);

// ——— ícones (traço 1,5; caixa 24) ———
const ICONES = {
  whatsapp: '<path d="M3.5 20.5l1.3-4.1A8.4 8.4 0 1 1 8 19.6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M9.2 8.3c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.6 1.1 1.5 2 2.6 2.6.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5v.5c0 .3-.1.6-.4.8-.6.4-1.4.6-2.2.4-2.6-.7-4.7-2.8-5.4-5.4-.2-.7 0-1.5.4-2.1z" fill="currentColor"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/>',
  email: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.5 7l7.5 6 7.5-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  seta: '<path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  setaEsq: '<path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  menu: '<path d="M4 8h16M4 16h16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  fechar: '<path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  mais: '<path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
  caixa: '<path d="M4 8l8-4 8 4v8l-8 4-8-4z M4 8l8 4 8-4 M12 12v8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  cartao: '<rect x="3.5" y="6" width="17" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3.5 10h17" stroke="currentColor" stroke-width="1.5"/>',
  regua: '<path d="M3.5 15.5l12-12 5 5-12 12z M7 12l2 2 M10 9l2 2 M13 6l2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
  escudo: '<path d="M12 3.5l7 2.5v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
};
export const icone = (nome, classe = 'icone') => `<svg class="${classe}" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">${ICONES[nome]}</svg>`;

/** O anel da marca (traçado do desenho deles) como SVG em linha, na cor do texto. */
const ANEL = readFileSync(new URL('assets/marca/anel-branco.svg', raiz), 'utf8')
  .replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const ANEL_VB = readFileSync(new URL('assets/marca/anel-branco.svg', raiz), 'utf8').match(/viewBox="([^"]+)"/)[1];
export const anel = (classe = 'anel') => `<svg class="${classe}" viewBox="${ANEL_VB}" fill="currentColor" aria-hidden="true" focusable="false">${ANEL}</svg>`;

export const ANO = 2026;
