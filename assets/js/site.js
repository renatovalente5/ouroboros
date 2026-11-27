// O que mexe nas três propostas: o cabeçalho ao descer, o menu do telemóvel, os filtros da coleção, as escolhas
// da peça (cor e tamanho) e a mensagem do WhatsApp com a peça, a cor e o tamanho já escritos.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // cabeçalho: muda de aspeto quando a página desce
  const topo = $('[data-topo]');
  if (topo) {
    const ver = () => topo.classList.toggle('rolou', window.scrollY > 8);
    ver();
    window.addEventListener('scroll', ver, { passive: true });
  }

  // barra das propostas (pré-visualização): sai quando a última linha do rodapé está por baixo dela, para não a
  // tapar — assim a página não precisa de espaço extra depois do rodapé
  const barra = $('.propostas');
  const baseRodape = $('footer [class*="rodape__base"]');
  if (barra && baseRodape) {
    const verBarra = () => {
      const r = baseRodape.getBoundingClientRect();
      barra.classList.toggle('escondida', r.top < window.innerHeight && r.bottom > window.innerHeight - 80);
    };
    verBarra();
    window.addEventListener('scroll', verBarra, { passive: true });
    window.addEventListener('resize', verBarra);
    if ('ResizeObserver' in window) new ResizeObserver(verBarra).observe(document.body);
  }

  // menu do telemóvel
  const painel = $('[data-painel-menu]');
  const abrir = $$('[data-menu]');
  if (painel && abrir.length) {
    let ultimo = null;
    const fechar = () => {
      painel.hidden = true;
      document.documentElement.classList.remove('menu-aberto');
      abrir.forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (ultimo) ultimo.focus();
    };
    abrir.forEach((b) => b.addEventListener('click', () => {
      if (!painel.hidden) { fechar(); return; }
      ultimo = b;
      painel.hidden = false;
      document.documentElement.classList.add('menu-aberto');
      b.setAttribute('aria-expanded', 'true');
      const primeiro = painel.querySelector('a, button');
      if (primeiro) primeiro.focus();
    }));
    $$('[data-fechar-menu]', painel).forEach((b) => b.addEventListener('click', fechar));
    $$('a', painel).forEach((a) => a.addEventListener('click', () => { painel.hidden = true; document.documentElement.classList.remove('menu-aberto'); }));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !painel.hidden) fechar(); });
    window.matchMedia('(min-width: 960px)').addEventListener('change', (m) => { if (m.matches && !painel.hidden) fechar(); });
  }

  // filtros da coleção (botões ou ligações com data-filtro); o fragmento #rashguards abre já filtrado
  const grelha = $('[data-grelha-filtros]');
  const filtros = $$('[data-filtro]');
  if (grelha && filtros.length) {
    const aplicar = (id, mudarEndereco) => {
      const existe = filtros.some((f) => f.dataset.filtro === id);
      if (!existe) id = 'todos';
      filtros.forEach((f) => {
        const sim = f.dataset.filtro === id;
        if (f.tagName === 'BUTTON') f.setAttribute('aria-pressed', String(sim));
        else if (sim) f.setAttribute('aria-current', 'true'); else f.removeAttribute('aria-current');
      });
      $$('[data-categoria]', grelha).forEach((c) => { c.hidden = id !== 'todos' && c.dataset.categoria !== id; });
      if (mudarEndereco) history.replaceState(null, '', id === 'todos' ? location.pathname : '#' + id);
    };
    filtros.forEach((f) => f.addEventListener('click', (e) => { e.preventDefault(); aplicar(f.dataset.filtro, true); }));
    aplicar(location.hash.slice(1) || 'todos', false);
    window.addEventListener('hashchange', () => aplicar(location.hash.slice(1) || 'todos', false));
  }

  // escolhas da peça e mensagem do WhatsApp
  const opcoes = $('[data-opcoes]');
  const botao = $('[data-encomendar]');
  if (opcoes && botao) {
    const nome = opcoes.dataset.nome;
    const numero = new URL(botao.href).pathname.replace(/\D/g, '');
    const aviso = $('[data-aviso]');
    const principal = $('[data-imagem-principal]');
    const minis = $$('[data-mini]');
    const escolha = (prefixo) => opcoes.querySelector(`input[name^="${prefixo}-"]:checked`);
    const mensagem = () => {
      const cor = escolha('cor');
      const tam = escolha('tam');
      const partes = [nome];
      if (cor) partes.push(cor.dataset.rotulo);
      partes.push(tam ? `tamanho ${tam.value}` : 'tamanho por escolher');
      return `Olá! Quero fazer esta encomenda:\n• ${partes.join(', ')}\nPodem dizer-me o total com o envio?`;
    };
    const atualizar = () => {
      botao.href = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem())}`;
      $$('.opcoes__grupo', opcoes).forEach((g) => {
        const marcado = g.querySelector('input:checked');
        const alvo = g.querySelector('[data-escolhida]');
        if (alvo) alvo.textContent = marcado ? (marcado.dataset.nome || marcado.value) : '';
      });
      const cor = escolha('cor');
      if (cor && principal && cor.dataset.imagem) {
        principal.src = cor.dataset.imagem;
        principal.alt = cor.dataset.alt || principal.alt;
        const i = $$('input[name^="cor-"]', opcoes).indexOf(cor);
        minis.forEach((m, k) => m.setAttribute('aria-current', String(k === i)));
      }
      if (cor) $$('[data-foto-cor]').forEach((f) => f.classList.toggle('ativa', f.dataset.fotoCor === cor.value));
      if (escolha('tam') && aviso) aviso.hidden = true;
    };
    opcoes.addEventListener('change', atualizar);
    botao.addEventListener('click', (e) => {
      if (escolha('tam')) return;
      e.preventDefault();
      if (aviso) aviso.hidden = false;
      const grupo = $('[data-grupo-tamanho]', opcoes);
      if (grupo) {
        grupo.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
        const primeiro = grupo.querySelector('input');
        if (primeiro) primeiro.focus({ preventScroll: true });
      }
    });
    // miniaturas: nas peças com cores, cada miniatura é uma cor
    const cores = $$('input[name^="cor-"]', opcoes);
    minis.forEach((m, k) => m.addEventListener('click', () => {
      if (cores[k]) { cores[k].checked = true; atualizar(); return; }
      const img = m.querySelector('img');
      if (principal && img) { principal.src = img.currentSrc || img.src; principal.alt = img.alt; }
      minis.forEach((x, j) => x.setAttribute('aria-current', String(j === k)));
    }));
    // fotografias de cada cor (proposta C): tocar numa escolhe essa cor
    $$('[data-foto-cor]').forEach((f) => f.addEventListener('click', () => {
      const r = cores.find((c) => c.value === f.dataset.fotoCor);
      if (r) { r.checked = true; atualizar(); }
    }));
    atualizar();
  }
})();
