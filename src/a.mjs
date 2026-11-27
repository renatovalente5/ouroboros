// Proposta A «Tatame»: preta, com o dourado das publicações deles. Títulos em Anton (a letra alta e estreita dos
// cartazes «The cycle never ends»), texto em Public Sans. Cabeçalho transparente por cima da capa, que fica preto
// ao descer; menu em ecrã inteiro no telemóvel; coleção em grelha com filtros; ficha com miniaturas por baixo.
import { MARCA, esc, url, asset, icone, waUrl, WA_GERAL, instagramUrl, foto, imagensDaPeca, imgPeca, categoriaDe, ANO, jpgDe, absolutoAsset } from './util.mjs';
import { CICLO, ENCOMENDAR, CONTACTOS, TERMOS, PRIVACIDADE, ERRO, identificacao, passosEncomenda, canalHtml, produtos, categorias, outros } from './conteudo.mjs';
import { opcoes, botaoEncomendar, preco } from './peca.mjs';
import { ldInicio } from './layout.mjs';
import { livroReclamacoes } from '../legal-comum/index.mjs';

const NAV = [['/colecao/', 'Coleção'], ['/o-ciclo/', 'O ciclo'], ['/encomendar/', 'Encomendar'], ['/contactos/', 'Contactos']];
const atual = (pg, c) => (pg.caminho === c || (c !== '/' && pg.caminho.startsWith(c)) ? ' aria-current="page"' : '');
const palavra = (classe) => `<img class="${classe}" src="${asset('/assets/marca/palavra-branca-600.png')}" width="600" height="97" alt="Ouroboros Fightwear">`;

function cabecalho(pg) {
  const sobre = pg.id === 'inicio';
  return `<header class="a-topo${sobre ? ' a-topo--sobre' : ''}" data-topo>
  <div class="contentor a-topo__barra">
    <a class="a-topo__marca" href="${url('/')}" aria-label="Ouroboros Fightwear, início">${palavra('a-topo__palavra')}</a>
    <nav class="a-topo__nav" aria-label="Principal">${NAV.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="a-topo__wa" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar</span></a>
    <button class="a-topo__menu" type="button" data-menu aria-expanded="false" aria-controls="menu-a">${icone('menu')}<span class="sr">Abrir o menu</span></button>
  </div>
  <div class="a-menu" id="menu-a" data-painel-menu hidden>
    <div class="contentor a-menu__topo">${palavra('a-topo__palavra')}<button class="a-menu__fechar" type="button" data-fechar-menu>${icone('fechar')}<span class="sr">Fechar o menu</span></button></div>
    <nav class="contentor a-menu__nav" aria-label="Menu">${[['/', 'Início'], ...NAV].map(([c, t]) => `<a href="${url(c)}"${c === '/' ? (pg.caminho === '/' ? ' aria-current="page"' : '') : atual(pg, c)}>${t}</a>`).join('')}</nav>
    <div class="contentor a-menu__base">
      <a class="a-botao a-botao--ouro" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar pelo WhatsApp</span></a>
      <a class="a-menu__ig" href="${instagramUrl()}" target="_blank" rel="noopener">${icone('instagram')}<span>@${esc(MARCA.instagram)}</span></a>
    </div>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="a-rodape">
  <div class="contentor a-rodape__grelha">
    <div class="a-rodape__marca">
      <img src="${asset('/assets/marca/logo-branco-240.png')}" srcset="${asset('/assets/marca/logo-branco-480.png')} 2x" width="240" height="206" alt="Ouroboros Fightwear">
      <p>${esc(MARCA.lema)}</p>
      <div class="a-redes">
        <a href="${instagramUrl()}" target="_blank" rel="noopener" aria-label="Instagram da Ouroboros">${icone('instagram')}</a>
        <a href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener" aria-label="WhatsApp da Ouroboros">${icone('whatsapp')}</a>
      </div>
    </div>
    <nav class="a-rodape__col" aria-label="Coleção"><h2>Coleção</h2>
      ${categorias.map((c) => `<a href="${url('/colecao/')}#${c.id}">${esc(c.nome)}</a>`).join('')}
      <a href="${url('/colecao/')}">Ver tudo</a>
    </nav>
    <nav class="a-rodape__col" aria-label="Ajuda"><h2>Ajuda</h2>
      <a href="${url('/encomendar/')}">Como encomendar</a>
      <a href="${url('/termos/')}#livre-resolucao">Trocas e devoluções</a>
      <a href="${url('/contactos/')}">Contactos</a>
    </nav>
    <div class="a-rodape__col"><h2>Fala connosco</h2>
      <a href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="mailto:${esc(MARCA.email)}">${esc(MARCA.email)}</a>
      <a href="${instagramUrl()}" target="_blank" rel="noopener">@${esc(MARCA.instagram)}</a>
    </div>
  </div>
  <div class="contentor a-rodape__base">
    <p>© ${ANO} ${esc(MARCA.nome)}</p>
    <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
  </div>
</footer>`;
}

// ——— peças ———
function cartao(p, { prioridade = false } = {}) {
  const im = imagensDaPeca(p)[0];
  return `<article class="a-cartao" data-categoria="${p.categoria}">
  <div class="a-cartao__img${im.svg ? ' a-cartao__img--desenho' : ''}">${imgPeca(im, { sizes: '(min-width: 1100px) 520px, (min-width: 700px) 45vw, 82vw', prioridade })}</div>
  <div class="a-cartao__info">
    <h3><a href="${url(`/colecao/${p.id}/`)}">${esc(p.nome)}</a></h3>
    <p>${esc(p.linha)}</p>
    ${p.cores?.length ? `<span class="a-cartao__cores" aria-label="${p.cores.length} cores">${p.cores.map((c) => `<i style="--c:${c.hex}"></i>`).join('')}</span>` : ''}
  </div>
  <span class="a-cartao__seta" aria-hidden="true">${icone('seta')}</span>
</article>`;
}

const topoPagina = (titulo, frase, extra = '') => `<section class="a-pagina-topo"><div class="contentor">
  <h1 class="a-titulo-pagina">${esc(titulo)}</h1>${frase ? `<p class="a-pagina-topo__frase">${frase}</p>` : ''}${extra}
</div></section>`;

function inicio() {
  return `<section class="a-capa">
  ${foto('faixa', { alt: 'Atleta de costas, de kimono preto, a apertar a faixa', sizes: '100vw', classe: 'a-capa__foto', prioridade: true })}
  <div class="contentor a-capa__texto">
    <p class="a-sobretitulo">BJJ · No-Gi Fightwear</p>
    <h1 class="a-capa__titulo">O ciclo<br>nunca termina.</h1>
    <p class="a-capa__frase">${esc(MARCA.frase)}</p>
    <div class="a-botoes">
      <a class="a-botao a-botao--ouro" href="${url('/colecao/')}">Ver a coleção</a>
      <a class="a-botao a-botao--linha" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar</span></a>
    </div>
  </div>
</section>
<section class="a-seccao">
  <div class="contentor">
    <div class="a-seccao__topo"><h2 class="a-titulo">A coleção</h2><a class="a-ligacao" href="${url('/colecao/')}">Ver tudo ${icone('seta')}</a></div>
    <div class="a-grelha a-grelha--fila">${produtos.map((p) => cartao(p)).join('')}</div>
  </div>
</section>
<section class="a-manifesto">
  <div class="contentor a-manifesto__grelha">
    <div class="a-manifesto__texto">
      <p class="a-sobretitulo">Verdades sobre o Jiu-Jitsu</p>
      <ul class="a-manifesto__lista">${MARCA.manifesto.map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
      <p class="a-manifesto__volta">${esc(MARCA.volta)}</p>
      <p class="a-manifesto__ciclo">${esc(MARCA.ciclo)}</p>
    </div>
    <figure class="a-manifesto__foto">${foto('projecao', { alt: 'Projeção num treino, dois atletas de kimono', sizes: '(min-width: 900px) 34vw, 70vw' })}</figure>
  </div>
</section>`;
}

function colecao() {
  const filtros = `<div class="a-filtros" role="group" aria-label="Mostrar">
    <button type="button" data-filtro="todos" aria-pressed="true">Tudo</button>
    ${categorias.map((c) => `<button type="button" data-filtro="${c.id}" aria-pressed="false">${esc(c.nome)}</button>`).join('')}
  </div>`;
  return `${topoPagina('Coleção', 'Rashguards para o No-Gi e sweats para antes e depois do treino.', filtros)}
<section class="a-seccao a-seccao--colada"><div class="contentor">
  <div class="a-grelha" data-grelha-filtros>${produtos.map((p, i) => cartao(p, { prioridade: i === 0 })).join('')}</div>
</div></section>`;
}

function ficha(p) {
  const ims = imagensDaPeca(p);
  const cat = categoriaDe(p.categoria);
  const principal = ims[0];
  const miniaturas = ims.length > 1 ? `<div class="a-galeria__mini">${ims.map((im, i) => `<button type="button" class="a-galeria__botao" data-mini="${i}" aria-label="Ver ${esc(im.alt)}"${i === 0 ? ' aria-current="true"' : ''}>${imgPeca(im, { sizes: '96px' })}</button>`).join('')}</div>` : '';
  return `<div class="contentor a-ficha">
  <nav class="a-migalhas" aria-label="Caminho"><a href="${url('/colecao/')}">Coleção</a><span aria-hidden="true">/</span><span aria-current="page">${esc(p.nome)}</span></nav>
  <div class="a-ficha__grelha">
    <div class="a-galeria" data-galeria>
      <div class="a-galeria__principal${principal.svg ? ' a-galeria__principal--desenho' : ''}">${imgPeca(principal, { sizes: '(min-width: 900px) 52vw, 92vw', prioridade: true, atributos: 'data-imagem-principal' })}</div>
      ${miniaturas}
    </div>
    <div class="a-ficha__info">
      <p class="a-sobretitulo">${esc(cat.nome)}</p>
      <h1 class="a-ficha__nome">${esc(p.nome)}</h1>
      <p class="a-ficha__linha">${esc(p.linha)}</p>
      <p class="a-ficha__preco">${preco(p)}</p>
      <p class="a-ficha__desc">${esc(p.descricao)}</p>
      ${opcoes(p)}
      ${botaoEncomendar(p, 'a-botao a-botao--ouro a-botao--largo')}
      <ul class="a-ficha__linhas">
        <li>${icone('whatsapp')}<span>Dizemos-te o total com o envio antes de confirmares.</span></li>
        <li>${icone('escudo')}<a href="${url('/termos/')}#livre-resolucao">Trocas, devoluções e garantia</a></li>
      </ul>
    </div>
  </div>
</div>
<section class="a-seccao a-seccao--outros"><div class="contentor">
  <div class="a-seccao__topo"><h2 class="a-titulo">Também na coleção</h2></div>
  <div class="a-grelha a-grelha--fila">${outros(p).map((o) => cartao(o)).join('')}</div>
</div></section>`;
}

function ciclo() {
  return `<section class="a-ciclo"><div class="contentor a-ciclo__grelha">
  <div class="a-ciclo__texto">
    <p class="a-sobretitulo">A marca</p>
    <h1 class="a-titulo-pagina">${esc(CICLO.titulo)}</h1>
    <p class="a-ciclo__frase">${esc(CICLO.frase)}</p>
    ${CICLO.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
  </div>
  <figure class="a-ciclo__foto">${foto('cumprimento', { alt: 'Dois atletas de kimono a cumprimentarem-se no tatame', sizes: '(min-width: 900px) 40vw, 92vw', prioridade: true })}</figure>
</div></section>
<section class="a-ingles"><div class="contentor">
  <p class="a-ingles__linhas">${CICLO.ingles.map((l) => `<span>${esc(l)}</span>`).join(' ')}</p>
  <p class="a-ingles__pt">No tatame e na vida.</p>
</div></section>
<section class="a-seccao"><div class="contentor">
  <ul class="a-factos">${CICLO.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
</div></section>`;
}

function encomendar() {
  return `${topoPagina(ENCOMENDAR.titulo, esc(ENCOMENDAR.frase))}
<section class="a-seccao a-seccao--colada"><div class="contentor">
  <ul class="a-info">${ENCOMENDAR.linhas.map((l) => `<li>${icone(l.icone)}<div><strong>${esc(l.t)}</strong><span>${l.d}</span></div></li>`).join('')}</ul>
  <div class="a-passos">
    <h2 class="a-titulo">Passo a passo</h2>
    ${passosEncomenda()}
    <a class="a-botao a-botao--ouro" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar pelo WhatsApp</span></a>
  </div>
</div></section>`;
}

function contactos() {
  return `${topoPagina(CONTACTOS.titulo, esc(CONTACTOS.frase))}
<section class="a-seccao a-seccao--colada"><div class="contentor">
  <div class="a-canais">${CONTACTOS.canais.map((c) => canalHtml(c, 'a-canal')).join('')}</div>
  <div class="a-quem"><h2 class="a-titulo">Quem vende</h2>${identificacao()}</div>
</div></section>`;
}

const legal = (d) => `${topoPagina(d.titulo, esc(d.frase))}
<section class="a-seccao a-seccao--colada"><div class="contentor"><div class="texto">${d.html()}</div></div></section>`;

function erro() {
  return `<section class="a-erro"><div class="contentor">
  <h1 class="a-titulo-pagina">${esc(ERRO.titulo)}</h1>
  <p class="a-pagina-topo__frase">${esc(ERRO.frase)}</p>
  <a class="a-botao a-botao--ouro" href="${url('/')}">Voltar ao início</a>
</div></section>`;
}

export const variante = {
  nome: 'Tatame',
  tema: '#0A0A0A',
  fontes: ['anton.woff2', 'public-sans.woff2'],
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
