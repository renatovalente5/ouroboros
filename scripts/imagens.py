#!/usr/bin/env python3
"""As imagens do site da Ouroboros em versões para a web (correr à mão quando mudar alguma coisa em media/).

Lê   media/fotos/*.jpg (fotografias das publicações, sem os textos) e media/produtos/*.jpg (peças)
Escreve assets/img/<nome>-<largura>.webp (+ <nome>-<largura>.jpg da maior, para partilhas) e content/imagens.json
     assets/marca/partilha-{a,b,c}.jpg (o logótipo ao centro, 1200x630, no fundo de cada proposta)

    /usr/bin/python3 scripts/imagens.py
"""
import json, os, site, sys
sys.path.append(site.getusersitepackages())
from PIL import Image, ImageOps

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SAIDA = os.path.join(RAIZ, 'assets', 'img')
LARGURAS = [480, 800, 1200, 1600]
os.makedirs(SAIDA, exist_ok=True)
manifesto = {}

for pasta in ('fotos', 'produtos'):
    d = os.path.join(RAIZ, 'media', pasta)
    for f in sorted(os.listdir(d)):
        if not f.lower().endswith('.jpg'):
            continue
        nome = f[:-4]
        im = ImageOps.exif_transpose(Image.open(os.path.join(d, f))).convert('RGB')
        ws = [w for w in LARGURAS if w < im.width] + [im.width]
        for w in ws:
            h = round(im.height * w / im.width)
            r = im if w == im.width else im.resize((w, h), Image.LANCZOS)
            r.save(os.path.join(SAIDA, f'{nome}-{w}.webp'), 'WEBP', quality=80, method=6)
        r.save(os.path.join(SAIDA, f'{nome}-{ws[-1]}.jpg'), 'JPEG', quality=84, optimize=True, progressive=True)
        manifesto[nome] = {'w': im.width, 'h': im.height, 'larguras': ws, 'tipo': pasta}
        print(nome, im.size, ws)

json.dump(manifesto, open(os.path.join(RAIZ, 'content', 'imagens.json'), 'w'), indent=1, ensure_ascii=False)

# cartões de partilha: o logótipo inteiro ao centro, ao tamanho do desenho (nunca aumentado)
M = os.path.join(RAIZ, 'assets', 'marca')
for v, fundo, logo in (('a', (10, 10, 10), 'logo-branco-480.png'), ('b', (244, 242, 237), 'logo-preto-480.png'), ('c', (255, 255, 255), 'logo-preto-480.png')):
    c = Image.new('RGB', (1200, 630), fundo)
    l = Image.open(os.path.join(M, logo)).convert('RGBA')
    alt = 420
    l = l.resize((round(l.width * alt / l.height), alt), Image.LANCZOS) if l.height > alt else l
    c.paste(l, ((1200 - l.width) // 2, (630 - l.height) // 2), l)
    c.save(os.path.join(M, f'partilha-{v}.jpg'), 'JPEG', quality=90, subsampling=0, optimize=True)
print('partilhas ok')
