// Confere o site construído (_site/, as três propostas): ligações e ficheiros que existem, título, descrição e
// partilha em cada página, noindex na pré-visualização, o número do WhatsApp, nada de «undefined» e nenhuma das
// frases que a lei proíbe (legal-comum). Corre depois de construir:  node scripts/testar.mjs [_site] [/base]
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { procurarFrasesProibidas } from '../legal-comum/index.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = join(raiz, process.argv[2] || '_site');
const base = (process.argv[3] || '').replace(/\/$/, '');
const marca = JSON.parse(readFileSync(join(raiz, 'content/marca.json'), 'utf8'));
const erros = [];
const falha = (f, m) => erros.push(`${f.replace(site, '')}: ${m}`);

const paginas = [];
(function andar(d) {
  for (const n of readdirSync(d)) {
    const f = join(d, n);
    if (statSync(f).isDirectory()) { if (n !== 'assets') andar(f); } else if (n.endsWith('.html')) paginas.push(f);
  }
})(site);
if (paginas.length !== 30) falha(site, `esperava 30 páginas (3 propostas × 10), há ${paginas.length}`);

const existe = (href) => {
  let c = decodeURIComponent(href.split('#')[0].split('?')[0]);
  if (base && c.startsWith(base)) c = c.slice(base.length);
  if (!c.startsWith('/')) return true;
  const f = join(site, c);
  return existsSync(f) && (statSync(f).isFile() || existsSync(join(f, 'index.html')));
};

for (const f of paginas) {
  const h = readFileSync(f, 'utf8');
  if (!/<title>[^<]{5,}<\/title>/.test(h)) falha(f, 'sem <title>');
  if (!/<meta name="description" content="[^"]{20,}">/.test(h)) falha(f, 'sem descrição');
  if (!h.includes('name="robots" content="noindex')) falha(f, 'a pré-visualização tem de ser noindex');
  if (/undefined|NaN|\[object /.test(h.replace(/<script[\s\S]*?<\/script>/g, ''))) falha(f, 'texto estragado (undefined/NaN/[object])');
  for (const [, href] of h.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:|#)/.test(href)) continue;
    if (!existe(href)) falha(f, `ligação partida: ${href}`);
  }
  for (const [, lista] of h.matchAll(/srcset="([^"]+)"/g)) {
    for (const parte of lista.split(',')) { const u = parte.trim().split(/\s+/)[0]; if (!existe(u)) falha(f, `imagem em falta: ${u}`); }
  }
  for (const [, href] of h.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)) {
    if (!href.startsWith(`https://wa.me/${marca.whatsapp}`)) falha(f, `WhatsApp com outro número: ${href.slice(0, 40)}`);
  }
  const og = h.match(/property="og:image" content="([^"]+)"/);
  if (!og) falha(f, 'sem og:image');
  else { const p = og[1].replace(/^https?:\/\/[^/]+/, ''); if (!existe(p)) falha(f, `og:image em falta: ${p}`); }
  const texto = h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  for (const p of procurarFrasesProibidas(texto)) falha(f, `frase proibida: «${p.frase}»`);
  if (/\d{3}\s?\d{3}\s?\d{3}/.test(texto.replace(/NIF[^.]*\./g, ''))) falha(f, 'número de telefone escrito à vista (o WhatsApp vai só como ligação)');
  if (!/Livro de Reclamações/.test(h)) falha(f, 'sem a ligação ao Livro de Reclamações no rodapé');
}
// cada proposta usa a sua folha de estilo e a do conteúdo partilhado
for (const v of ['a', 'b', 'c']) if (!existsSync(join(site, 'assets/css', v + '.css'))) falha(site, `falta assets/css/${v}.css`);

if (erros.length) { console.error(`${erros.length} problema(s):\n` + erros.join('\n')); process.exit(1); }
console.log(`ok: ${paginas.length} páginas, ligações, imagens, partilhas, noindex e textos legais conferidos`);
