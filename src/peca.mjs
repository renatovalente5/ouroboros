// As escolhas de uma peça (cor e tamanho) e o botão do WhatsApp: a mesma marcação nas três propostas (cada uma
// pinta-a à sua maneira). O assets/js/site.js actualiza a mensagem do WhatsApp quando se escolhe, e pede o
// tamanho se ainda não foi escolhido.
import { esc, waUrl, waPeca, asset, icone, porConfirmar } from './util.mjs';

let n = 0;
export function opcoes(p, { rotuloCor = 'Cor das mangas' } = {}) {
  n += 1;
  const cor0 = p.cores?.[0];
  const grupoCor = p.cores?.length ? `<div class="opcoes__grupo" role="radiogroup" aria-labelledby="cor-${n}">
    <p class="opcoes__legenda" id="cor-${n}">${esc(rotuloCor)}: <strong data-escolhida>${esc(cor0.nome)}</strong></p>
    <div class="opcoes__lista opcoes__lista--cores">
      ${p.cores.map((c, i) => `<label class="opcoes__cor" style="--cor:${c.hex}" title="${esc(c.nome)}">
        <input type="radio" name="cor-${n}" value="${c.id}" data-nome="${esc(c.nome)}" data-rotulo="${esc(c.rotulo)}" data-imagem="${asset('/assets/img/' + c.imagem)}" data-alt="${esc(`${p.nome}, ${c.rotulo} (desenho)`)}"${i === 0 ? ' checked' : ''}>
        <span class="opcoes__amostra" aria-hidden="true"></span><span class="sr">${esc(c.nome)}</span>
      </label>`).join('')}
    </div>
  </div>` : '';
  const grupoTam = `<div class="opcoes__grupo" role="radiogroup" aria-labelledby="tam-${n}" data-grupo-tamanho>
    <p class="opcoes__legenda" id="tam-${n}">Tamanho<span class="opcoes__escolhido" data-escolhida></span></p>
    <div class="opcoes__lista opcoes__lista--tamanhos">
      ${p.tamanhos.map((t) => `<label class="opcoes__tamanho"><input type="radio" name="tam-${n}" value="${esc(t)}"><span>${esc(t)}</span></label>`).join('')}
    </div>
    <p class="opcoes__nota">${porConfirmar('tamanhos e medidas')}</p>
  </div>`;
  return `<div class="opcoes" data-opcoes data-nome="${esc(p.nome)}">${grupoCor}${grupoTam}</div>`;
}

/** O botão que abre o WhatsApp com a peça, a cor e o tamanho já escritos. */
export function botaoEncomendar(p, classe, texto = 'Encomendar pelo WhatsApp') {
  const cor0 = p.cores?.[0];
  return `<a class="${classe}" data-encomendar href="${esc(waUrl(waPeca(p, cor0, null)))}" target="_blank" rel="noopener">${icone('whatsapp')}<span>${esc(texto)}</span></a>
<p class="aviso-tamanho" data-aviso role="alert" hidden>Escolhe primeiro o tamanho.</p>`;
}

/** O preço (ainda por confirmar: o Instagram não o diz). */
export const preco = (p) => (p.preco ? `<span class="preco">${esc(p.preco)}</span>` : `<span class="preco preco--falta">${porConfirmar('preço')}</span>`);
