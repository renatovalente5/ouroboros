// Proposta C «Faixa»: branca e desportiva, com as cores das faixas do Jiu-Jitsu (branca, azul, roxa, castanha,
// preta) como o ciclo de quem treina. Títulos em Michroma (larga e quadrada, como o «OUROBOROS» do logótipo),
// texto em Chivo. Menu numa cápsula preta a flutuar; capa com o mote e a peça ao lado; coleção em filas por
// categoria; ficha com as imagens em grelha.
import { MARCA, esc, url, asset, icone, waUrl, WA_GERAL, instagramUrl, foto, imagensDaPeca, imgPeca, categoriaDe, ANO, jpgDe } from './util.mjs';
import { CICLO, ENCOMENDAR, CONTACTOS, TERMOS, PRIVACIDADE, ERRO, identificacao, passosEncomenda, canalHtml, produtos, categorias, outros } from './conteudo.mjs';
import { opcoes, botaoEncomendar, preco } from './peca.mjs';
import { ldInicio } from './layout.mjs';
import { livroReclamacoes } from '../legal-comum/index.mjs';

const NAV = [['/colecao/', 'Coleção'], ['/o-ciclo/', 'O ciclo'], ['/encomendar/', 'Encomendar'], ['/contactos/', 'Contactos']];
const FAIXAS = ['#F1F1EE', '#1F4FA3', '#5B2389', '#6B3E1F', '#0E0E0E'];
const atual = (pg, c) => (pg.caminho === c || (c !== '/' && pg.caminho.startsWith(c)) ? ' aria-current="page"' : '');
const palavra = (classe) => `<img class="${classe}" src="${asset('/assets/marca/palavra-branca-600.png')}" width="600" height="97" alt="Ouroboros Fightwear">`;
const ponteira = () => '<span class="c-ponteira" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
const faixas = (classe = 'c-faixas') => `<div class="${classe}" aria-hidden="true">${FAIXAS.map((c) => `<i style="--c:${c}"></i>`).join('')}</div>`;

function cabecalho(pg) {
  return `<header class="c-topo" data-topo>
  <div class="c-capsula">
    <a class="c-capsula__marca" href="${url('/')}" aria-label="Ouroboros Fightwear, início">${palavra('c-capsula__palavra')}</a>
    <nav class="c-capsula__nav" aria-label="Principal">${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="c-capsula__wa" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar</span></a>
    <button class="c-capsula__menu" type="button" data-menu aria-expanded="false" aria-controls="menu-c"><span>Menu</span>${icone('menu')}</button>
  </div>
  <div class="c-menu" id="menu-c" data-painel-menu hidden>
    <nav class="c-menu__lista" aria-label="Menu">${[['/', 'Início'], ...NAV].map(([c, t], i) => `<a href="${url(c)}"${c === '/' ? (pg.caminho === '/' ? ' aria-current="page"' : '') : atual(pg, c)}><i style="--c:${FAIXAS[i]}" aria-hidden="true"></i><span>${t}</span></a>`).join('')}</nav>
    <button type="button" class="c-menu__fechar" data-fechar-menu>${icone('fechar')}<span>Fechar</span></button>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="c-rodape">
  ${faixas('c-faixas c-faixas--rodape')}
  <div class="contentor c-rodape__grelha">
    <div class="c-rodape__marca">
      <img src="${asset('/assets/marca/logo-preto-240.png')}" srcset="${asset('/assets/marca/logo-preto-480.png')} 2x" width="240" height="206" alt="Ouroboros Fightwear">
      <p>${esc(MARCA.lema)}</p>
    </div>
    <nav class="c-rodape__col" aria-label="Coleção"><h2>Coleção</h2>
      ${categorias.map((c) => `<a href="${url('/colecao/')}#${c.id}">${esc(c.nome)}</a>`).join('')}
    </nav>
    <nav class="c-rodape__col" aria-label="Ajuda"><h2>Ajuda</h2>
      <a href="${url('/encomendar/')}">Como encomendar</a>
      <a href="${url('/termos/')}#livre-resolucao">Trocas e devoluções</a>
      <a href="${url('/contactos/')}">Contactos</a>
    </nav>
    <div class="c-rodape__col"><h2>Fala connosco</h2>
      <a class="c-rodape__rede" href="${instagramUrl()}" target="_blank" rel="noopener">${icone('instagram')}<span>@${esc(MARCA.instagram)}</span></a>
      <a class="c-rodape__rede" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>WhatsApp</span></a>
    </div>
  </div>
  <div class="contentor c-rodape__base">
    <p>© ${ANO} ${esc(MARCA.nome)}</p>
    <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
  </div>
</footer>`;
}

// cartão vertical (filas da coleção)
function cartao(p, { prioridade = false } = {}) {
  const im = imagensDaPeca(p)[0];
  return `<article class="c-cartao" data-categoria="${p.categoria}">
  <div class="c-cartao__img${im.svg ? ' c-cartao__img--desenho' : ''}">${imgPeca(im, { sizes: '(min-width: 900px) 320px, 72vw', prioridade })}</div>
  <div class="c-cartao__info">
    <h3><a href="${url(`/colecao/${p.id}/`)}">${esc(p.nome)}</a></h3>
    <p>${esc(p.linha)}</p>
    ${p.cores?.length ? `<span class="c-cores" aria-label="${p.cores.length} cores">${p.cores.map((c) => `<i style="--c:${c.hex}"></i>`).join('')}</span>` : ''}
  </div>
  <span class="c-cartao__seta" aria-hidden="true">${icone('seta')}</span>
</article>`;
}
// cartão deitado (página inicial)
function deitado(p) {
  const im = imagensDaPeca(p)[0];
  return `<article class="c-deitado">
  <div class="c-deitado__img${im.svg ? ' c-deitado__img--desenho' : ''}">${imgPeca(im, { sizes: '(min-width: 900px) 260px, 40vw' })}</div>
  <div class="c-deitado__info">
    <p class="c-rotulo">${esc(categoriaDe(p.categoria).nome)}</p>
    <h3><a href="${url(`/colecao/${p.id}/`)}">${esc(p.nome)}</a></h3>
    <p>${esc(p.linha)}</p>
    ${p.cores?.length ? `<span class="c-cores">${p.cores.map((c) => `<i style="--c:${c.hex}"></i>`).join('')}</span>` : ''}
    <span class="c-deitado__ver" aria-hidden="true">Ver a peça ${icone('seta')}</span>
  </div>
</article>`;
}

const topo = (rotulo, titulo, frase) => `<section class="c-topo-pagina"><div class="contentor">
  ${rotulo ? `<p class="c-etiqueta">${ponteira()}<span>${esc(rotulo)}</span></p>` : ''}
  <h1 class="c-titulo-pagina">${esc(titulo)}</h1>${frase ? `<p class="c-topo-pagina__frase">${frase}</p>` : ''}
</div></section>`;

function inicio() {
  const rg = produtos[0];
  return `<section class="c-capa"><div class="contentor c-capa__grelha">
  <div class="c-capa__texto">
    <p class="c-etiqueta">${ponteira()}<span>BJJ · No-Gi Fightwear</span></p>
    <h1 class="c-capa__titulo">${MARCA.mote.map((m) => `<span>${esc(m)}</span>`).join('')}</h1>
    <p class="c-capa__frase">${esc(MARCA.frase)} ${esc(MARCA.lemaPt)}</p>
    <div class="c-botoes">
      <a class="c-botao" href="${url('/colecao/')}">Ver a coleção ${icone('seta')}</a>
      <a class="c-botao c-botao--linha" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>WhatsApp</span></a>
    </div>
  </div>
  <a class="c-capa__peca" href="${url(`/colecao/${rg.id}/`)}">
    ${imgPeca(imagensDaPeca(rg)[0], { prioridade: true })}
    <span class="c-capa__legenda"><strong>${esc(rg.nome)}</strong><span>${esc(rg.linha)}</span></span>
  </a>
</div>
<div class="contentor">${faixas()}</div></section>
<section class="c-seccao"><div class="contentor">
  <div class="c-seccao__topo"><h2 class="c-titulo">A coleção</h2><a class="c-ligacao" href="${url('/colecao/')}">Ver tudo ${icone('seta')}</a></div>
  <div class="c-deitados">${produtos.map(deitado).join('')}</div>
</div></section>
<section class="c-verdades"><div class="contentor c-verdades__grelha">
  <div>
    <h2 class="c-titulo">Verdades sobre o Jiu-Jitsu</h2>
    <ol class="c-verdades__lista">
      ${MARCA.manifesto.map((l, i) => `<li><i style="--c:${FAIXAS[i]}" aria-hidden="true"></i><span>${esc(l)}</span></li>`).join('')}
      <li class="c-verdades__volta"><i style="--c:${FAIXAS[4]}" aria-hidden="true"></i><span>${esc(MARCA.volta)}</span></li>
    </ol>
    <p class="c-verdades__ciclo">${esc(MARCA.ciclo)}</p>
  </div>
  <figure class="c-verdades__foto">${foto('guarda', { alt: 'Duas atletas de kimono a treinar no tatame', sizes: '(min-width: 900px) 46vw, 92vw' })}</figure>
</div></section>`;
}

function colecao() {
  return `${topo('BJJ · No-Gi', 'Coleção', 'Rashguards para o No-Gi e sweats para antes e depois do treino.')}
<section class="c-seccao c-seccao--colada"><div class="contentor">
  ${categorias.map((c, i) => {
    const ps = produtos.filter((p) => p.categoria === c.id);
    return `<div class="c-fila" id="${c.id}">
    <div class="c-fila__topo"><h2 class="c-titulo c-titulo--fila"><i style="--c:${FAIXAS[[2, 4][i] ?? 1]}" aria-hidden="true"></i>${esc(c.nome)}</h2><p>${esc(c.frase)}</p></div>
    <div class="c-fila__pecas">${ps.map((p, k) => cartao(p, { prioridade: i === 0 && k === 0 })).join('')}</div>
  </div>`;
  }).join('')}
</div></section>`;
}

function ficha(p) {
  const ims = imagensDaPeca(p);
  const cat = categoriaDe(p.categoria);
  return `<div class="contentor c-ficha">
  <nav class="c-migalhas" aria-label="Caminho"><a href="${url('/colecao/')}">${icone('setaEsq')}<span>Coleção</span></a><span aria-hidden="true">/</span><span>${esc(cat.nome)}</span></nav>
  <div class="c-ficha__grelha">
    <div class="c-fotos${ims.length > 1 ? ' c-fotos--duas' : ''}">
      ${ims.map((im, i) => `<figure class="c-fotos__item${im.svg ? ' c-fotos__item--desenho' : ''}"${im.cor ? ` data-foto-cor="${im.cor}"` : ''}>${imgPeca(im, { sizes: ims.length > 1 ? '(min-width: 900px) 28vw, 46vw' : '(min-width: 900px) 56vw, 92vw', prioridade: i === 0 })}${im.cor ? `<figcaption>${esc(p.cores[i].nome)}</figcaption>` : ''}</figure>`).join('')}
    </div>
    <div class="c-ficha__info">
      <p class="c-etiqueta">${ponteira()}<span>${esc(cat.nome)}</span></p>
      <h1 class="c-ficha__nome">${esc(p.nome)}</h1>
      <p class="c-ficha__linha">${esc(p.linha)}</p>
      <p class="c-ficha__preco">${preco(p)}</p>
      <p class="c-ficha__desc">${esc(p.descricao)}</p>
      ${opcoes(p)}
      ${botaoEncomendar(p, 'c-botao c-botao--largo')}
      <ul class="c-ficha__linhas">
        <li>${icone('whatsapp')}<span>Dizemos-te o total com o envio antes de confirmares.</span></li>
        <li>${icone('escudo')}<a href="${url('/termos/')}#livre-resolucao">Trocas, devoluções e garantia</a></li>
      </ul>
    </div>
  </div>
</div>
<section class="c-seccao"><div class="contentor">
  <div class="c-seccao__topo"><h2 class="c-titulo">Também na coleção</h2></div>
  <div class="c-deitados">${outros(p).map(deitado).join('')}</div>
</div></section>`;
}

function ciclo() {
  return `${topo('A marca', CICLO.titulo, esc(CICLO.frase))}
<section class="c-seccao c-seccao--colada"><div class="contentor c-ciclo">
  <figure class="c-ciclo__foto">${foto('projecao', { alt: 'Projeção num treino, dois atletas de kimono', sizes: '(min-width: 900px) 34vw, 80vw', prioridade: true })}</figure>
  <div class="c-ciclo__texto">
    ${CICLO.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
    ${faixas('c-faixas c-faixas--curta')}
    <p class="c-ciclo__ingles">${CICLO.ingles.map((l) => `<span>${esc(l)}</span>`).join(' ')}</p>
  </div>
</div></section>
<section class="c-seccao c-seccao--cinza"><div class="contentor">
  <ul class="c-factos">${CICLO.factos.map((f, i) => `<li><i style="--c:${FAIXAS[i + 1]}" aria-hidden="true"></i><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
</div></section>`;
}

function encomendar() {
  return `${topo('', ENCOMENDAR.titulo, esc(ENCOMENDAR.frase))}
<section class="c-seccao c-seccao--colada"><div class="contentor">
  <ul class="c-info">${ENCOMENDAR.linhas.map((l) => `<li>${icone(l.icone)}<strong>${esc(l.t)}</strong><span>${l.d}</span></li>`).join('')}</ul>
  <div class="c-passos">
    <h2 class="c-titulo">Passo a passo</h2>
    ${passosEncomenda()}
    <a class="c-botao" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar pelo WhatsApp</span></a>
  </div>
</div></section>`;
}

function contactos() {
  return `${topo('', CONTACTOS.titulo, esc(CONTACTOS.frase))}
<section class="c-seccao c-seccao--colada"><div class="contentor">
  <div class="c-canais">${CONTACTOS.canais.map((c) => canalHtml(c, 'c-canal')).join('')}</div>
  <div class="c-quem"><h2 class="c-titulo">Quem vende</h2>${identificacao()}</div>
</div></section>`;
}

const legal = (d) => `${topo('', d.titulo, esc(d.frase))}
<section class="c-seccao c-seccao--colada"><div class="contentor"><div class="texto">${d.html()}</div></div></section>`;

const erro = () => `<section class="c-erro"><div class="contentor">
  <p class="c-etiqueta">${ponteira()}<span>404</span></p>
  <h1 class="c-titulo-pagina">${esc(ERRO.titulo)}</h1>
  <p class="c-topo-pagina__frase">${esc(ERRO.frase)}</p>
  <a class="c-botao" href="${url('/')}">Voltar ao início ${icone('seta')}</a>
</div></section>`;

export const variante = {
  nome: 'Faixa',
  tema: '#FFFFFF',
  fontes: ['michroma.woff2', 'chivo.woff2'],
  cabecalho,
  rodape,
  paginas() {
    return [
      { caminho: '/', id: 'inicio', inicio: true, titulo: MARCA.nome, corpo: inicio(), ld: ldInicio() },
      { caminho: '/colecao/', id: 'colecao', titulo: 'Coleção', descricao: 'Rashguards de manga curta para o No-Gi e o hoodie da Ouroboros. Encomendas pelo WhatsApp.', corpo: colecao() },
      ...produtos.map((p) => ({ caminho: `/colecao/${p.id}/`, id: 'ficha', titulo: p.nome, descricao: `${p.nome}: ${p.descricao}`, corpo: ficha(p), imagem: p.cores?.length ? undefined : jpgDe(p.imagens[0]) })),
      { caminho: '/o-ciclo/', id: 'ciclo', titulo: 'O ciclo', descricao: CICLO.frase, corpo: ciclo() },
      { caminho: '/encomendar/', id: 'encomendar', titulo: ENCOMENDAR.titulo, descricao: ENCOMENDAR.frase, corpo: encomendar() },
      { caminho: '/contactos/', id: 'contactos', titulo: CONTACTOS.titulo, descricao: 'Fala com a Ouroboros Fightwear pelo WhatsApp, por email ou no Instagram.', corpo: contactos() },
      { caminho: '/termos/', id: 'texto', titulo: TERMOS.titulo, descricao: TERMOS.frase, corpo: legal(TERMOS), indexar: false },
      { caminho: '/privacidade/', id: 'texto', titulo: PRIVACIDADE.titulo, descricao: PRIVACIDADE.frase, corpo: legal(PRIVACIDADE), indexar: false },
      { caminho: '/404.html', id: 'erro', titulo: 'Página não encontrada', corpo: erro(), indexar: false },
    ];
  },
};
