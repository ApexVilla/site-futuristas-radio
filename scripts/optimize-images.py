#!/usr/bin/env python3
"""Gera as versoes WebP das imagens de public/ e o manifesto images.ts.

Os originais continuam em public/ (links externos podem apontar para eles); o site
usa as copias em public/img/. Cada imagem sai na largura natural (nome.webp) e nas
larguras menores listadas (nome-<largura>.webp), para o srcset escolher conforme a
tela. Nunca amplia: larguras acima da natural sao ignoradas.

Requisitos: Python 3 com Pillow e o cwebp (libwebp) no PATH.
Uso, na raiz do projeto:  python3 scripts/optimize-images.py
Só algumas imagens:       python3 scripts/optimize-images.py --only graduado-9b562520
  (regrava apenas os WebP dessas imagens e o images.ts; icones e demais arquivos ficam como estao)
"""
import os
import subprocess
import sys
import tempfile

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
OUT = os.path.join(PUBLIC, 'img')
MANIFEST = os.path.join(ROOT, 'images.ts')

PHOTO_Q = 82   # fotos: indistinguivel do original no tamanho exibido
HERO_Q = 75    # fundo do hero fica sob o overlay escuro: com o overlay, PSNR 45,7 dB e SSIM 0,992
LOGO_Q = 90    # logo tem texto fino e bordas nitidas

# (arquivo original em public/, nome de saida em public/img/, larguras menores, qualidade)
# As larguras seguem o tamanho exibido medido em 1440 px (1x) e 390 px (2x/3x):
#   cards de curso/blog ~384 px, capa do post ~800 px, fotos do "Sobre" ~290 px,
#   graduados ~200 px (desktop) / largura total (celular), avatares 48 px, logo 64-96 px.
SOURCES = [
    ('krystal_studio.png', 'krystal-studio', [], HERO_Q),  # fundo do hero: cobre a tela, usa a largura natural
    ('about-1.png', 'about-1', [480], PHOTO_Q),
    ('about-2.png', 'about-2', [480], PHOTO_Q),
    ('course-locution.png', 'course-locution', [480, 800], PHOTO_Q),
    ('course-oratory.png', 'course-oratory', [480, 800], PHOTO_Q),
    ('course-journalism.png', 'course-journalism', [480, 800], PHOTO_Q),
    ('course-podcast.png', 'course-podcast', [480, 800], PHOTO_Q),
    ('director.png', 'director', [480, 800], PHOTO_Q),
    ('graduado-nuevo.jpg', 'graduado-nuevo', [160, 480], PHOTO_Q),
    ('graduado-1.jpg', 'graduado-1', [160, 480], PHOTO_Q),
    ('graduado-2.png', 'graduado-2', [160, 480], PHOTO_Q),
    ('graduado-3.png', 'graduado-3', [160, 480], PHOTO_Q),
    ('9b562520-ea63-48d5-ac2e-eb784b8031f5.jpeg', 'graduado-9b562520', [160, 480], PHOTO_Q),
    # O logo aparece com no maximo 96 px; 288 cobre telas 3x. Nao precisa da largura natural.
    ('logo.jpg', 'logo', [128, 192], LOGO_Q, 288),
]

# Recortes (esquerda, topo, direita, base) aplicados antes de gerar os WebP.
# graduado-9b562520: a foto original trazia, gravada na imagem, uma faixa vermelha com o nome
# do graduado (y ~1098-1191 de 1195). Decisao do dono (28/10/2026): fotos de graduados sem
# nomes. O recorte tira a faixa inteira com folga; o que sai sao so os pes no piso. O JPEG
# original em public/ (que tambem e servido) ja foi recortado do mesmo jeito; com ele, este
# recorte nao muda nada, mas fica para o caso de o original voltar a ser trocado.
CROPS = {
    'graduado-9b562520': (0, 0, 896, 1090),
}


def load_rgb(path):
    im = ImageOps.exif_transpose(Image.open(path))
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        if im.getchannel('A').getextrema()[0] < 255:
            raise SystemExit(f'{path}: tem transparencia; trate a parte')
    return im.convert('RGB')


def to_webp(im, width, quality, dest):
    if width < im.width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    with tempfile.NamedTemporaryFile(suffix='.png') as tmp:
        im.save(tmp.name, optimize=False, compress_level=1)
        subprocess.run(['cwebp', '-quiet', '-q', str(quality), '-m', '6', '-sharp_yuv', '-metadata', 'none',
                        tmp.name, '-o', dest], check=True)
    return im.size


THEME_BG = (0x12, 0x13, 0x16)  # #121316, fundo do site e theme-color


def make_icons():
    """Favicons e icones do manifest a partir do selo redondo de favicom.png (fundo transparente)."""
    badge = Image.open(os.path.join(PUBLIC, 'favicom.png')).convert('RGBA')
    badge = badge.crop((72, 61, 952, 941))  # recorta a margem transparente em volta do selo

    def scaled(size):
        return badge.resize((size, size), Image.LANCZOS)

    def on_background(size, ratio):
        canvas = Image.new('RGBA', (size, size), THEME_BG + (255,))
        inner = round(size * ratio)
        offset = (size - inner) // 2
        canvas.alpha_composite(scaled(inner), (offset, offset))
        return canvas.convert('RGB')

    def save_png(im, name):
        # Paleta de 256 cores com libimagequant (como o pngquant): ~1/3 do tamanho, sem diferenca visivel.
        im.quantize(colors=256, method=Image.LIBIMAGEQUANT).save(os.path.join(PUBLIC, name), optimize=True)

    scaled(256).save(os.path.join(PUBLIC, 'favicon.ico'), sizes=[(16, 16), (32, 32), (48, 48)])
    scaled(32).save(os.path.join(PUBLIC, 'favicon-32x32.png'), optimize=True)
    save_png(scaled(192), 'icon-192.png')
    save_png(scaled(512), 'icon-512.png')
    # iOS nao aceita transparencia; maskable precisa do selo dentro da zona segura (80%).
    save_png(on_background(180, 0.86), 'apple-touch-icon.png')
    save_png(on_background(512, 0.76), 'icon-maskable-512.png')


def main():
    only = None
    if '--only' in sys.argv:
        only = set(sys.argv[sys.argv.index('--only') + 1:])
        unknown = only - {item[1] for item in SOURCES}
        if not only or unknown:
            raise SystemExit(f'--only: nomes desconhecidos ou ausentes: {sorted(unknown) or "(nenhum)"}')
    if only is None:
        make_icons()
    os.makedirs(OUT, exist_ok=True)
    entries = []
    for item in SOURCES:
        src, name, widths, quality = item[:4]
        im = load_rgb(os.path.join(PUBLIC, src))
        if name in CROPS:
            im = im.crop(CROPS[name])
        full = min(item[4] if len(item) > 4 else im.width, im.width)
        extra = sorted(w for w in widths if w < full)
        if only is not None and name not in only:
            # Nao regrava: so calcula as dimensoes para o manifesto (mesma conta do to_webp).
            main_w, main_h = (full, round(im.height * full / im.width)) if full < im.width else im.size
            entries.append((f'/img/{name}.webp', main_w, main_h, extra))
            continue
        main_w, main_h = to_webp(im, full, quality, os.path.join(OUT, f'{name}.webp'))
        for w in extra:
            to_webp(im, w, quality, os.path.join(OUT, f'{name}-{w}.webp'))
        entries.append((f'/img/{name}.webp', main_w, main_h, extra))
        sizes = ', '.join(f'{w}w' for w in extra + [main_w])
        print(f'{src} -> /img/{name}.webp ({main_w}x{main_h}; {sizes})', file=sys.stderr)

    lines = [
        '// Gerado por scripts/optimize-images.py. Nao edite a mao: ajuste o script e rode de novo.',
        "import type { SyntheticEvent } from 'react';",
        '',
        '// Para cada WebP: largura e altura do arquivo principal e as larguras menores disponiveis.',
        'const manifest: Record<string, readonly [number, number, readonly number[]]> = {',
    ]
    for path, w, h, extra in entries:
        lines.append(f"  '{path}': [{w}, {h}, [{', '.join(map(str, extra))}]],")
    lines += [
        '};',
        '',
        '/**',
        ' * Atributos de <img> para uma imagem de public/img: src, srcSet, sizes, width e height.',
        ' * width/height reservam o espaco antes do carregamento (sem CLS); o CSS continua',
        ' * definindo o tamanho exibido. Caminhos fora do manifesto voltam so com src.',
        ' */',
        'export function imageProps(src: string, sizes?: string) {',
        '  const entry = manifest[src];',
        '  if (!entry) return { src };',
        '  const [width, height, smaller] = entry;',
        '  if (!sizes || smaller.length === 0) return { src, width, height };',
        "  const base = src.replace(/\\.webp$/, '');",
        "  const srcSet = [...smaller.map(w => `${base}-${w}.webp ${w}w`), `${src} ${width}w`].join(', ');",
        '  return { src, srcSet, sizes, width, height };',
        '}',
        '',
        '/** onError que troca a imagem pelo fallback uma unica vez (sem srcset, para o fallback valer). */',
        'export function fallbackTo(url: string) {',
        '  return (e: SyntheticEvent<HTMLImageElement>) => {',
        '    const img = e.currentTarget;',
        '    if (img.dataset.fallback) return;',
        "    img.dataset.fallback = '1';",
        "    img.removeAttribute('srcset');",
        '    img.src = url;',
        '  };',
        '}',
        '',
    ]
    with open(MANIFEST, 'w') as fh:
        fh.write('\n'.join(lines))


if __name__ == '__main__':
    main()
