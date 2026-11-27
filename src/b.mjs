// Proposta B «Ciclo»: clara, cor de osso, calma (a arrumação do iOS com a cara da marca). Uma só letra, Commissioner.
// Cabeçalho com o nome ao centro e o menu dos dois lados; capa só de texto, ao centro; as duas peças em painéis
// grandes; coleção com as categorias numa coluna; ficha com as miniaturas ao lado e escolhas em cápsulas.
import { MARCA, esc, url, asset, icone, anel, waUrl, WA_GERAL, instagramUrl, foto, imagensDaPeca, imgPeca, categoriaDe, ANO, jpgDe } from './util.mjs';
import { CICLO, ENCOMENDAR, CONTACTOS, TERMOS, PRIVACIDADE, ERRO, identificacao, passosEncomenda, produtos, categorias, outros } from './conteudo.mjs';
import { opcoes, botaoEncomendar, preco } from './peca.mjs';
import { ldInicio } from './layout.mjs';
import { livroReclamacoes } from '../legal-comum/index.mjs';

const atual = (pg, c) => (pg.caminho === c || (c !== '/' && pg.caminho.startsWith(c)) ? ' aria-current="page"' : '');
const palavra = (classe) => `<img class="${classe}" src="${asset('/assets/marca/palavra-preta-600.png')}" width="600" height="97" alt="Ouroboros Fightwear">`;
const ESQ = [['/colecao/', 'Coleção'], ['/o-ciclo/', 'O ciclo']];
const DIR = [['/encomendar/', 'Encomendar'], ['/contactos/', 'Contactos']];

function cabecalho(pg) {
  return `<header class="b-topo" data-topo>
  <div class="contentor b-topo__barra">
    <button class="b-topo__menu" type="button" data-menu aria-expanded="false" aria-controls="menu-b">${icone('menu')}<span class="sr">Abrir o menu</span></button>
    <nav class="b-topo__nav b-topo__nav--esq" aria-label="Principal">${ESQ.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="b-topo__marca" href="${url('/')}" aria-label="Ouroboros Fightwear, início">${palavra('b-topo__palavra')}</a>
    <nav class="b-topo__nav b-topo__nav--dir" aria-label="Ajuda">${DIR.map(([c, t]) => `<a href="${url(c)}"${atual(pg, c)}>${t}</a>`).join('')}</nav>
    <a class="b-topo__wa" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener" aria-label="Encomendar pelo WhatsApp">${icone('whatsapp')}</a>
  </div>
  <div class="b-menu" id="menu-b" data-painel-menu hidden>
    <div class="b-menu__folha">
      <div class="b-menu__topo"><span class="b-menu__titulo">Menu</span><button type="button" class="b-menu__fechar" data-fechar-menu>${icone('fechar')}<span class="sr">Fechar o menu</span></button></div>
      <nav class="b-menu__lista" aria-label="Menu">${[['/', 'Início'], ...ESQ, ...DIR].map(([c, t]) => `<a href="${url(c)}"${c === '/' ? (pg.caminho === '/' ? ' aria-current="page"' : '') : atual(pg, c)}><span>${t}</span>${icone('seta')}</a>`).join('')}</nav>
      <a class="b-botao b-botao--largo" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar pelo WhatsApp</span></a>
    </div>
  </div>
</header>`;
}

function rodape() {
  return `<footer class="b-rodape">
  <div class="contentor b-rodape__grelha">
    <div class="b-rodape__marca">
      <img src="${asset('/assets/marca/logo-preto-240.png')}" srcset="${asset('/assets/marca/logo-preto-480.png')} 2x" width="240" height="206" alt="Ouroboros Fightwear">
      <p>${esc(MARCA.lema)}</p>
      <div class="b-redes">
        <a href="${instagramUrl()}" target="_blank" rel="noopener" aria-label="Instagram da Ouroboros">${icone('instagram')}</a>
        <a href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener" aria-label="WhatsApp da Ouroboros">${icone('whatsapp')}</a>
      </div>
    </div>
    <nav class="b-rodape__col" aria-label="Coleção"><h2>Coleção</h2>
      ${produtos.map((p) => `<a href="${url(`/colecao/${p.id}/`)}">${esc(p.nome)}</a>`).join('')}
      <a href="${url('/colecao/')}">Ver tudo</a>
    </nav>
    <nav class="b-rodape__col" aria-label="Ajuda"><h2>Ajuda</h2>
      <a href="${url('/encomendar/')}">Como encomendar</a>
      <a href="${url('/termos/')}#livre-resolucao">Trocas e devoluções</a>
      <a href="${url('/o-ciclo/')}">A marca</a>
    </nav>
    <div class="b-rodape__col"><h2>Fala connosco</h2>
      <a href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">WhatsApp</a>
      <a href="mailto:${esc(MARCA.email)}">Email</a>
      <a href="${instagramUrl()}" target="_blank" rel="noopener">Instagram</a>
    </div>
  </div>
  <div class="contentor b-rodape__base">
    <p>© ${ANO} ${esc(MARCA.nome)}</p>
    <nav aria-label="Informação legal"><a href="${url('/termos/')}">Termos e condições</a><a href="${url('/privacidade/')}">Política de privacidade</a>${livroReclamacoes()}</nav>
  </div>
</footer>`;
}

function cartao(p, { prioridade = false } = {}) {
  const im = imagensDaPeca(p)[0];
  return `<article class="b-cartao" data-categoria="${p.categoria}">
  <div class="b-cartao__img${im.svg ? ' b-cartao__img--desenho' : ''}">${imgPeca(im, { sizes: '(min-width: 1000px) 360px, 46vw', prioridade })}</div>
  <div class="b-cartao__info">
    <h3><a href="${url(`/colecao/${p.id}/`)}">${esc(p.nome)}</a></h3>
    <p>${esc(p.linha)}</p>
    ${p.cores?.length ? `<span class="b-cartao__cores" aria-label="${p.cores.length} cores">${p.cores.map((c) => `<i style="--c:${c.hex}"></i>`).join('')}</span>` : ''}
  </div>
  <span class="b-cartao__seta" aria-hidden="true">${icone('seta')}</span>
</article>`;
}

const topo = (sobre, titulo, frase) => `<section class="b-topo-pagina"><div class="contentor">
  ${sobre ? `<p class="b-sobre">${esc(sobre)}</p>` : ''}<h1>${esc(titulo)}</h1>${frase ? `<p class="b-topo-pagina__frase">${frase}</p>` : ''}
</div></section>`;

function inicio() {
  const [rg, hd] = [produtos[0], produtos[1]];
  return `<section class="b-capa"><div class="contentor">
  <p class="b-sobre">BJJ · No-Gi Fightwear</p>
  <h1>O ciclo nunca termina.</h1>
  <p class="b-capa__frase">${esc(MARCA.frase)}</p>
  <div class="b-botoes">
    <a class="b-botao" href="${url('/colecao/')}">Ver a coleção</a>
    <a class="b-ligacao" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">Encomendar pelo WhatsApp ${icone('seta')}</a>
  </div>
</div></section>
<section class="b-montra"><div class="contentor b-montra__grelha">
  <a class="b-painel" href="${url(`/colecao/${rg.id}/`)}">
    <span class="b-painel__texto"><strong>Rashguard</strong><span>Manga curta, para o No-Gi.</span><span class="b-painel__ver">Ver ${icone('seta')}</span></span>
    <span class="b-painel__img">${imgPeca(imagensDaPeca(rg)[0], { prioridade: true })}</span>
  </a>
  <a class="b-painel b-painel--escuro" href="${url(`/colecao/${hd.id}/`)}">
    <span class="b-painel__texto"><strong>Hoodie</strong><span>Para antes e depois do treino.</span><span class="b-painel__ver">Ver ${icone('seta')}</span></span>
    <span class="b-painel__img b-painel__img--foto">${imgPeca(imagensDaPeca(hd)[0], { sizes: '(min-width: 800px) 46vw, 92vw' })}</span>
  </a>
</div></section>
<section class="b-mote"><div class="contentor b-mote__grelha">
  ${anel('b-mote__anel')}
  <div>
    <p class="b-mote__frase">${MARCA.mote.map((m) => `<span>${esc(m)}</span>`).join(' ')}</p>
    <p class="b-mote__texto">${esc(CICLO.frase)}</p>
    <a class="b-ligacao" href="${url('/o-ciclo/')}">A marca ${icone('seta')}</a>
  </div>
</div></section>
<section class="b-verdades"><div class="contentor b-verdades__grelha">
  <figure class="b-verdades__foto">${foto('finalizacao', { alt: 'Duas atletas de kimono num treino de Jiu-Jitsu', sizes: '(min-width: 900px) 46vw, 92vw' })}</figure>
  <div>
    <p class="b-sobre">Verdades sobre o Jiu-Jitsu</p>
    <ul class="b-verdades__lista">${MARCA.manifesto.map((l) => `<li>${esc(l)}</li>`).join('')}<li class="b-verdades__volta">${esc(MARCA.volta)}</li></ul>
    <p class="b-verdades__ciclo">${esc(MARCA.ciclo)}</p>
  </div>
</div></section>`;
}

function colecao() {
  const contagem = (id) => produtos.filter((p) => id === 'todos' || p.categoria === id).length;
  const lista = [{ id: 'todos', nome: 'Tudo' }, ...categorias];
  return `${topo('', 'Coleção', 'Rashguards para o No-Gi e sweats para antes e depois do treino.')}
<section class="b-loja"><div class="contentor b-loja__grelha">
  <nav class="b-categorias" aria-label="Categorias">
    ${lista.map((c) => `<a href="${url('/colecao/')}${c.id === 'todos' ? '' : '#' + c.id}" data-filtro="${c.id}"><span>${esc(c.nome)}</span><span class="b-categorias__n">${contagem(c.id)}</span></a>`).join('')}
    <p class="b-categorias__nota">Encomendas pelo <a href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">WhatsApp</a>.</p>
  </nav>
  <div class="b-grelha" data-grelha-filtros>${produtos.map((p, i) => cartao(p, { prioridade: i === 0 })).join('')}</div>
</div></section>`;
}

function ficha(p) {
  const ims = imagensDaPeca(p);
  const cat = categoriaDe(p.categoria);
  const principal = ims[0];
  const mini = ims.length > 1 ? `<div class="b-galeria__mini">${ims.map((im, i) => `<button type="button" class="b-galeria__botao" data-mini="${i}" aria-label="Ver ${esc(im.alt)}"${i === 0 ? ' aria-current="true"' : ''}>${imgPeca(im, { sizes: '80px' })}</button>`).join('')}</div>` : '';
  const outro = outros(p)[0];
  return `<div class="contentor b-ficha">
  <nav class="b-migalhas" aria-label="Caminho"><a href="${url('/colecao/')}">${icone('setaEsq')}<span>Coleção</span></a></nav>
  <div class="b-ficha__grelha">
    <div class="b-galeria${ims.length > 1 ? ' b-galeria--com-mini' : ''}" data-galeria>
      ${mini}
      <div class="b-galeria__principal${principal.svg ? ' b-galeria__principal--desenho' : ''}">${imgPeca(principal, { sizes: '(min-width: 900px) 50vw, 92vw', prioridade: true, atributos: 'data-imagem-principal' })}</div>
    </div>
    <div class="b-ficha__info">
      <p class="b-sobre">${esc(cat.nome)}</p>
      <h1>${esc(p.nome)}</h1>
      <p class="b-ficha__linha">${esc(p.linha)}</p>
      <p class="b-ficha__preco">${preco(p)}</p>
      <p class="b-ficha__desc">${esc(p.descricao)}</p>
      ${opcoes(p)}
      ${botaoEncomendar(p, 'b-botao b-botao--largo')}
      <ul class="b-ficha__linhas">
        <li><span>${icone('whatsapp')}</span>Dizemos-te o total com o envio antes de confirmares.</li>
        <li><span>${icone('escudo')}</span><a href="${url('/termos/')}#livre-resolucao">Trocas, devoluções e garantia</a></li>
      </ul>
    </div>
  </div>
</div>
${outro ? `<section class="b-seccao"><div class="contentor">
  <a class="b-outro" href="${url(`/colecao/${outro.id}/`)}">
    <span class="b-outro__img${imagensDaPeca(outro)[0].svg ? ' b-outro__img--desenho' : ''}">${imgPeca(imagensDaPeca(outro)[0], { sizes: '200px' })}</span>
    <span class="b-outro__texto"><span class="b-sobre">Também na coleção</span><strong>${esc(outro.nome)}</strong><span>${esc(outro.linha)}</span></span>
    <span class="b-outro__seta" aria-hidden="true">${icone('seta')}</span>
  </a>
</div></section>` : ''}`;
}

function ciclo() {
  return `${topo('A marca', CICLO.titulo, esc(CICLO.frase))}
<section class="b-seccao b-seccao--colada"><div class="contentor b-ciclo">
  <figure class="b-ciclo__foto">${foto('cumprimento', { alt: 'Dois atletas de kimono a cumprimentarem-se no tatame', sizes: '(min-width: 900px) 50vw, 92vw', prioridade: true })}</figure>
  <div class="b-ciclo__texto">
    ${CICLO.texto.map((t) => `<p>${esc(t)}</p>`).join('')}
    <p class="b-ciclo__ingles">${CICLO.ingles.map((l) => `<span>${esc(l)}</span>`).join(' ')}</p>
  </div>
</div></section>
<section class="b-seccao"><div class="contentor">
  <ul class="b-factos">${CICLO.factos.map((f) => `<li><strong>${esc(f.t)}</strong><span>${esc(f.d)}</span></li>`).join('')}</ul>
</div></section>`;
}

function encomendar() {
  return `${topo('', ENCOMENDAR.titulo, esc(ENCOMENDAR.frase))}
<section class="b-seccao b-seccao--colada"><div class="contentor b-estreito">
  <ul class="b-grupo">${ENCOMENDAR.linhas.map((l) => `<li><span class="b-grupo__icone">${icone(l.icone)}</span><span class="b-grupo__texto"><strong>${esc(l.t)}</strong><span>${l.d}</span></span></li>`).join('')}</ul>
  <h2 class="b-titulo">Passo a passo</h2>
  ${passosEncomenda()}
  <a class="b-botao" href="${esc(waUrl(WA_GERAL))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>Encomendar pelo WhatsApp</span></a>
</div></section>`;
}

function contactos() {
  return `${topo('', CONTACTOS.titulo, esc(CONTACTOS.frase))}
<section class="b-seccao b-seccao--colada"><div class="contentor b-estreito">
  <div class="b-grupo b-grupo--ligacoes">${CONTACTOS.canais.map((c) => `<a href="${esc(c.href)}"${c.externo ? ' target="_blank" rel="noopener"' : ''}><span class="b-grupo__icone">${icone(c.icone)}</span><span class="b-grupo__texto"><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></span>${icone('seta', 'icone b-grupo__seta')}</a>`).join('')}</div>
  <h2 class="b-titulo">Quem vende</h2>
  <div class="b-grupo b-grupo--dados">${identificacao()}</div>
</div></section>`;
}

const legal = (d) => `${topo('', d.titulo, esc(d.frase))}
<section class="b-seccao b-seccao--colada"><div class="contentor b-estreito"><div class="texto">${d.html()}</div></div></section>`;

const erro = () => `<section class="b-erro"><div class="contentor">
  ${anel('b-erro__anel')}
  <h1>${esc(ERRO.titulo)}</h1>
  <p>${esc(ERRO.frase)}</p>
  <a class="b-botao" href="${url('/')}">Voltar ao início</a>
</div></section>`;

export const variante = {
  nome: 'Ciclo',
  tema: '#F4F2ED',
  fontes: ['commissioner.woff2'],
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
