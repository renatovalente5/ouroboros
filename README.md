# Ouroboros Fightwear — site

Site da **Ouroboros Fightwear** (@ouroborosfw): roupa de BJJ e No-Gi em Portugal, «The cycle never ends».
As encomendas fazem-se pelo WhatsApp, com a peça, a cor e o tamanho já escritos na mensagem.

- Pré-visualização (noindex): num Worker da Cloudflare só de ficheiros (`ouroboros-site`, desde 14 dez 2026; o endereço está na variável `SITE_URL` do repositório). Três sites para a marca escolher, cada um
  com o seu cabeçalho, rodapé, início, coleção e ficha (o conteúdo e os textos legais são os mesmos):
  - A «Tatame» na raiz — preta e dourada, Anton + Public Sans;
  - B «Ciclo» em `/propostas/b/` — cor de osso, calma, Commissioner;
  - C «Faixa» em `/propostas/c/` — branca com as cores das faixas, Michroma + Chivo (construída, mas fora da
    barrinha das propostas: à marca só se enviaram a A e a B, a 27 nov 2026).
- Conteúdo: `content/marca.json` (textos e contactos da marca, com as fontes) e `content/produtos.json` (as peças).
  O que a marca ainda não disse (preços, tamanhos, pagamentos, envios, identificação) aparece «[por confirmar: …]».
- Imagens: `media/` (recortes das publicações e do destaque #THECYCLE, sem os textos por cima) →
  `scripts/imagens.py` → `assets/img/`. A rashguard é um desenho (`assets/img/rashguard-*.svg`) até haver fotografias.
- Marca: `assets/marca/` — o logótipo deles a branco e a preto (alfa tirado do perfil, sem redesenhar), a palavra
  «OUROBOROS / FIGHTWEAR» recortada do mesmo desenho para o cabeçalho, e o anel dourado das publicações traçado.

```sh
/usr/bin/python3 scripts/imagens.py   # versões web das fotografias e os cartões de partilha (só quando media/ muda)
sh scripts/construir.sh                # gera _site/ com as três propostas (local: node scripts/servir.mjs → http://127.0.0.1:8993)
node scripts/testar.mjs                # ligações, imagens, partilhas, noindex e frases que a lei proíbe
```
