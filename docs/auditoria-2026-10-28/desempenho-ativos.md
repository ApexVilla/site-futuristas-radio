# Auditoria 2026-10-28: desempenho e ativos

Área: imagens, fontes, ícones/favicons, imagem social e peso da página do site
futuristasdelaradio.com. Nada foi publicado: o `dist/` de produção não foi tocado. Os builds
de teste foram gerados fora dele, em `/root/audit-artifacts/futuristas-auditoria-20261028/assets/`,
onde também ficam as evidências (relatórios Lighthouse, JSON das medições, screenshots e diffs).

## Resumo

- A home passou de **6.971 KiB para 438 KiB** no Lighthouse mobile e de **11,2 MB para 0,8–1,3 MB**
  quando se rola a página inteira. As fotos agora são WebP no tamanho em que aparecem, com
  `srcset`/`sizes`, `width`/`height`, `loading="lazy"` e `decoding="async"` fora da primeira dobra.
- As fontes saíram do Google Fonts. Os arquivos woff2 locais são **byte a byte os mesmos** que o
  Google servia, e a amostra tipográfica (28 combinações de peso e estilo) dá **0 pixel diferente**.
  Não restou nenhuma requisição a terceiros nem CSS bloqueante externo.
- No LCP mobile simulado da home, o tempo caiu de **29,0 s para 3,4 s** e o FCP de **3,1 s para 2,0 s**.
  No desktop, o LCP foi de **4,5 s para 0,69 s**. O CLS ficou em 0 em todas as rotas.
- Foram criados o favicon (`.ico` com 16, 32 e 48 px), o `apple-touch-icon`, os ícones 192 e 512
  (com versão maskable), o `site.webmanifest`, o `theme-color` e a imagem social `og-image.jpg`
  (1200×630, 116 KiB).
- No navegador, com a CSP de produção, todas as rotas carregaram sem 404 e sem violação. As alturas
  de página ficaram idênticas e, na primeira dobra, a diferença de pixels ficou em 0,08% ou menos.
- A meta de LCP mobile abaixo de 2,5 s **ainda não foi atingida**. O que falta já não depende dos
  ativos: é a renderização no cliente mais a animação de entrada do título do hero. Ver
  "Pendências".

## Método

- Os builds "antes" (HEAD `7ae0b63`) e "depois" (este branch) foram feitos com
  `npx --no-install vite build --outDir <fora do dist>`.
- Um servidor Node (`tools/serve.cjs`) imita o vhost. Ele aplica `try_files` com fallback SPA,
  devolve 404 para estático ausente, comprime com gzip, manda os mesmos `Cache-Control` da
  produção e envia **a CSP estrita de produção**. As portas usadas foram 3221 (antes) e 3222 (depois).
- **Lighthouse 13.5.0** rodou localmente com o Chromium do Playwright, no modo simulado padrão:
  mobile (Moto G Power, 4G lento e CPU 4x) e desktop. Antes e depois foram rodados em pares
  intercalados, para que as duas versões passassem pela mesma carga da máquina.
- **Playwright** com `PerformanceObserver` mediu LCP, CLS, bytes por rota, terceiros, 404, CSP e
  imagens (tamanho natural × exibido) em 1440×900 (1x) e 390×844 (3x). Também houve uma série
  com throttling (CPU 4x, 9 Mbps e 85 ms) de 5 carregamentos por variante.
- A VPS é compartilhada e estava com load average entre 9 e 12 em 8 núcleos. **O TBT oscilou
  muito** (de 0,7 s a 10 s na mesma build) e não deve ser lido como resultado desta tarefa. O TBT
  depende do JavaScript, que esta área não alterou.
- Os headers da produção foram lidos com GET simples. HTML e `/assets/` seguem a política esperada.
  Os arquivos de `public/` saem com `public, max-age=2592000` e não são imutáveis. Um `.webp`
  ausente devolve 404, não o fallback SPA.

## Antes × depois

### Lighthouse (local, mediana das execuções)

| Home | PSI produção (dono) | Antes (local) | Depois (local) |
|---|---|---|---|
| **Mobile** FCP | 3,1 s | 3,1 s | **2,0 s** |
| **Mobile** LCP | 8,6 s | 29,0 s ¹ | **3,4 s** |
| **Mobile** CLS | 0,017 | 0 | **0** |
| **Mobile** Speed Index | — | 3,2 s | 2,8–5,3 s ² |
| **Mobile** score | — | 42 | **61** |
| Peso total | 6.152 KiB | 6.971 KiB | **438 KiB** |
| Requisições | — | 17 | **12** |
| Requisições de terceiros | Google Fonts (CSS + 3 woff2) | 4 (Google Fonts, 95 KiB) | **0** |
| "Solicitudes que bloquean" (mobile) | ~1.630 ms | 900–1.500 ms | **0–150 ms** (só o CSS local) |
| "Mejorar la entrega de imágenes" | ~2,78 MB | 2.780 KiB | **58 KiB** |
| **Desktop** FCP | 0,8 s | 0,69 s | **0,46 s** |
| **Desktop** LCP | 1,7 s | 4,5 s | **0,69 s** |
| **Desktop** CLS | 0,002 | 0,002 | **0** |
| **Desktop** score | — | 63 | **90** |

¹ No modo simulado, o Lighthouse soma ao LCP as 6,9 MB de imagens que disputavam a banda de
1,6 Mbps. A produção medida pelo PSI deu 8,6 s. As duas medições apontam a mesma causa.
² O Speed Index variou junto com a carga da CPU da máquina. Nos pares intercalados ficou em
2,8 s, 3,2 s e 5,3 s.

Outras rotas, mobile, uma execução cada:

| Rota | LCP antes → depois | FCP antes → depois | Peso antes → depois | CLS antes → depois |
|---|---|---|---|---|
| `/blog` | 15,2 s → **3,5 s** | 2,7 s → **1,8 s** | 5.670 → **548 KiB** | 0,016 → **0** |
| `/blog/como-ser-locutor-profesional-en-venezuela` | 15,3 s → **2,7 s** | 2,8 s → **1,7 s** | 2.667 → **303 KiB** | 0,033 → **0** |
| `/cursos/locucion-profesional` | 4,3 s → **2,5 s** | 2,8 s → **1,7 s** | 2.016 → **250 KiB** | 0,021 → **0** |

### Peso por rota (Playwright, cache desligado)

"Inicial" é o que carrega até o LCP estabilizar. "Total" inclui a rolagem da página inteira, que
dispara o lazy loading. Os números de antes não incluem o `favicom.png` de 1,5 MB, pedido pelo
navegador para a aba (o Playwright headless não pede favicon; o Lighthouse contou 1.502 KiB).
Depois, o favicon é o `favicon.ico` de 11 KiB.

| Rota | Tela | Inicial antes | Inicial depois | Total antes | Total depois | Terceiros |
|---|---|---|---|---|---|---|
| `/` | 1440 (1x) | 5.473 KiB / 16 req | **426 KiB** / 10 req | 11.227 KiB | **808 KiB** | 4 → 0 |
| `/` | 390 (3x) | 5.473 KiB / 16 req | **467 KiB** / 10 req | 11.227 KiB | **1.273 KiB** | 4 → 0 |
| `/blog` | 1440 | 4.171 KiB | **449 KiB** | 4.171 KiB | **449 KiB** | 3 → 0 |
| `/blog` | 390 | 4.171 KiB | **645 KiB** | 4.171 KiB | **645 KiB** | 3 → 0 |
| `/blog/como-ser-…` | 1440 | 1.169 KiB | **291 KiB** | 1.169 KiB | **291 KiB** | 3 → 0 |
| `/blog/como-ser-…` | 390 | 1.169 KiB | **317 KiB** | 1.169 KiB | **317 KiB** | 3 → 0 |
| `/cursos/locucion-profesional` | 1440 | 517 KiB | **239 KiB** | 517 KiB | **239 KiB** | 3 → 0 |
| `/cursos/locucion-profesional` | 390 | 517 KiB | **245 KiB** | 517 KiB | **245 KiB** | 3 → 0 |

Com throttling (CPU 4x, 9 Mbps e 85 ms), foram 5 carregamentos da home. A tabela mostra a mediana:

| Home | FCP | LCP | CLS | Bytes até o LCP |
|---|---|---|---|---|
| 390 (3x) antes → depois | 1,92 → **1,72 s** | 3,22 → **2,75 s** | 0 → 0 | 5.372 → **376 KiB** |
| 1440 (1x) antes → depois | 2,37 → **2,00 s** | 3,49 → **2,86 s** | 0,002 → **0** | 5.372 → **423 KiB** |

## Imagens

### Conversões

`scripts/optimize-images.py` gera as imagens com Pillow (Lanczos) e `cwebp -m 6 -sharp_yuv`,
sem metadados. Ele não amplia nenhuma imagem. As fotos usam qualidade 82. O logo usa 90, por
causa do texto fino. O fundo do hero usa 75: ele fica sob o overlay escuro, e com esse overlay
aplicado a diferença dá PSNR de 45,7 dB e SSIM de 0,992. Os originais **continuam em `public/`**.
O site passa a usar `public/img/` e o manifesto `images.ts`, que é gerado pelo mesmo script.

| Original | Natural | KB | Usado agora | Variantes (largura e KB) | Redução da principal |
|---|---|---|---|---|---|
| `krystal_studio.png` (hero) | 1024×1024 | 854 | `/img/krystal-studio.webp` | 1024w 112 | 87% |
| `about-1.png` | 681×1024 | 816 | `/img/about-1.webp` | 480w 26 · 681w 39 | 95% |
| `about-2.png` | 820×1024 | 960 | `/img/about-2.webp` | 480w 27 · 820w 48 | 95% |
| `course-locution.png` | 1024×1024 | 651 | `/img/course-locution.webp` | 480w 27 · 800w 52 · 1024w 71 | 89% |
| `course-oratory.png` | 1024×1024 | 577 | `/img/course-oratory.webp` | 480w 17 · 800w 33 · 1024w 46 | 92% |
| `course-journalism.png` | 1024×1024 | 751 | `/img/course-journalism.webp` | 480w 40 · 800w 77 · 1024w 105 | 86% |
| `course-podcast.png` | 1024×1024 | 856 | `/img/course-podcast.webp` | 480w 46 · 800w 95 · 1024w 136 | 84% |
| `director.png` | 915×1024 | 612 | `/img/director.webp` | 480w 10 · 800w 18 · 915w 21 | 97% |
| `graduado-nuevo.jpg` | 871×1122 | 108 | `/img/graduado-nuevo.webp` | 160w 8 · 480w 37 · 871w 79 | 26% |
| `graduado-1.jpg` | 848×1024 | 170 | `/img/graduado-1.webp` | 160w 8 · 480w 28 · 848w 52 | 69% |
| `graduado-2.png` | 796×1024 | 957 | `/img/graduado-2.webp` | 160w 7 · 480w 27 · 796w 49 | 95% |
| `graduado-3.png` | 848×1024 | 792 | `/img/graduado-3.webp` | 160w 5 · 480w 19 · 848w 38 | 95% |
| `9b562520-…jpeg` | 896×1195 | 274 | `/img/graduado-9b562520.webp` | 160w 9 · 480w 47 · 896w 114 | 58% |
| `logo.jpg` | 1024×1024 | 287 | `/img/logo.webp` | 128w 8 · 192w 15 · 288w 26 | 91% |

Somando as versões principais, foram de 8,5 MB para 0,9 MB. A pasta `public/img/`, com todas as
variantes, tem 1,7 MB.

As larguras saíram da medição do tamanho exibido. Na tela 1440 a 1x, os cards de curso e de blog
têm cerca de 384 px, a capa do post 793 px, as fotos do "Sobre" 280 px, os graduados 198 px, os
avatares 46 px, o logo de 64 a 96 px e o diretor 859 px (efetivo, com `object-cover`). Na tela de
390 px a 3x, quase tudo pede cerca de 1.070 px, então o `srcset` entrega a largura natural.
O hero cobre a tela inteira e já precisava de mais que os 1.024 px do original, por isso ficou
sem variantes.

A qualidade foi medida com SSIM (luma) e PSNR entre o original e o WebP, no tamanho exibido. Os
números estão em `evidence/ssim.txt`. Nas fotos, o SSIM fica entre 0,965 e 0,996 e o PSNR entre
37 e 44 dB. Os recortes ampliados lado a lado estão em `evidence/crop-*.png` e não mostram
diferença visível.

### Atributos de `<img>`

| Onde | `sizes` | Carregamento | `alt` |
|---|---|---|---|
| Hero (`Hero.tsx`) | sem `srcset` (largura natural) | eager, `fetchpriority="high"` | `""` (fundo decorativo sob o overlay e o título) |
| Logo do menu (`Navbar.tsx`) | `(min-width: 768px) 96px, 64px` | eager | "Futuristas de la Radio, ir al inicio" (logo é link) |
| Sobre (`About.tsx`) | `(min-width: 1024px) 290px, 50vw` | lazy + async | Descrições da foto (micrófono; "Estudiante de locución grabando en la cabina de Futuristas de la Radio") |
| Cards de curso (`Courses.tsx`) | `(min-width: 1024px) 384px, (min-width: 768px) 50vw, 100vw` | lazy + async | `imageAlt` do curso |
| Graduados (`GraduateCard.tsx`) | `(min-width: 768px) 200px, 100vw` | lazy + async | `imageAlt` do graduado |
| Diretor (`Director.tsx`) | `(min-width: 768px) 860px, 100vw` | lazy + async | "Lcdo. Jhonny Gutiérrez, director de la Academia de Locución Futuristas de la Radio" |
| Avatares (`Testimonials.tsx`) | `48px` | lazy + async | `""` (nome ao lado; a foto completa está em "Graduados") |
| Logo do rodapé (`Footer.tsx`) | `64px` | lazy + async | "Logo de la Academia de Locución Futuristas de la Radio" |
| Destaque do blog (`BlogMain.tsx`) | `(min-width: 1024px) 710px, 100vw` | eager | `imageAlt` do post |
| Cards do blog (`BlogMain.tsx`) | como os cards de curso | lazy + async | `imageAlt` do post |
| Capa do post (`BlogPost.tsx`) | `(min-width: 1024px) 800px, 100vw` | eager, `fetchpriority="high"` (é o LCP da rota) | `imageAlt` do post |

- `width`/`height` vêm do manifesto em todas as imagens. Eles reservam o espaço antes do
  carregamento, e o CSS continua definindo o tamanho exibido. As alturas de página ficaram
  idênticas, como mostram os screenshots.
- Os `onError` agora usam `fallbackTo()`. A função remove o `srcset` (sem isso, trocar só o `src`
  não teria efeito) e troca a imagem uma única vez, sem laço. Isso foi testado simulando 404: o card
  cai para `course-locution.webp` e o avatar cai para o DiceBear, que a CSP permite.
- `types.ts` ganhou `imageAlt?` em `Course`, `Graduate` e `BlogPost`, e o `data.ts` traz um `alt`
  descritivo em espanhol para cada imagem.
- `CourseModal.tsx` não é importado em lugar nenhum (código morto) e não foi alterado.

## Fontes

- **Antes**: CSS do Google Fonts bloqueante, mais 3 woff2 de `fonts.gstatic.com`, o que entrega o
  IP do visitante a um terceiro.
- **Depois**: o `fonts.css`, importado no topo do `index.css`, tem 18 regras `@font-face` que
  **espelham o CSS do Google**: as mesmas famílias, Montserrat 300 a 800 e Playfair Display 400,
  700 e itálico 400; o mesmo `font-display: swap`; o mesmo `unicode-range`, só latin e latin-ext,
  que cobrem todos os caracteres do site (conferido); e a mesma ordem. O Vite empacota os woff2
  com hash em `/assets/`, que tem cache imutável de um ano.
- Os arquivos vêm de `@fontsource-variable/montserrat`, `@fontsource-variable/playfair-display` e
  `@fontsource/playfair-display`, os três em `5.3.0` fixa no `package.json`, licença OFL.
  **O SHA-256 bate com os arquivos que o Google serve** a Chrome no Windows e no Linux (Montserrat
  v31, Playfair Display v40). Para Android e macOS, o Google manda os mesmos contornos sem as
  tabelas de hinting (`cvt`/`fpgm`/`prep`/`cvar`). O fontTools confirmou contornos, métricas, `gvar`
  e `GPOS` idênticos.
- Uma regra por peso, como no Google, mantém cada peso igual: com uma faixa `300 800`, um
  `font-semibold` em Playfair renderizaria 600 em vez de 700. O itálico continua sendo só o 400
  estático, e por isso o "itálico negrito" das citações continua sintetizado como antes.
- O `index.html` faz `preload` dos dois arquivos da primeira dobra (Montserrat latin e Playfair
  latin, 38 KiB cada). O Vite reescreve o `href` para o asset com hash.
- **Prova**: a mesma amostra com 2 famílias × 2 estilos × 7 pesos (300 a 900) foi renderizada com o
  CSS do Google e com o `fonts.css` local. O resultado foi **0 pixel diferente em 1x e em 2x**.
  As imagens e o script estão em `tools/fonttest/`.

## Ícones, manifest e imagem social

- O `scripts/optimize-images.py` gera os ícones a partir do selo de `favicom.png`, o favicon atual,
  sem a margem transparente:
  - `favicon.ico`, com 16, 32 e 48 px (11 KiB);
  - `favicon-32x32.png`;
  - `icon-192.png` e `icon-512.png`, com fundo transparente;
  - `apple-touch-icon.png` 180 e `icon-maskable-512.png`, sobre `#121316` e com o selo dentro da
    zona segura.
  Os PNG grandes usam paleta via libimagequant, com cerca de 1/3 do tamanho.
- O `site.webmanifest` tem nome, `short_name`, `lang: es`, `theme_color`/`background_color`
  `#121316` e `display: "browser"`. Essa escolha é conservadora: não abre prompt de instalação nem
  muda o comportamento, mas os atalhos na tela inicial usam os ícones. Para virar app instalável,
  basta trocar para `standalone`. O Chrome leu o manifest sem erros.
- `<meta name="theme-color" content="#121316">` muda só a cor da barra do navegador no celular.
- O `og-image.jpg` tem 1200×630 e 116 KiB. Ele usa a foto do hero com o mesmo overlay, o logo e os
  textos que já estão no hero ("Academia de Locución" / "Futuristas de la Radio"), mais o domínio.
  Não traz nenhuma promessa nova. Na miniatura de 300 px continua legível
  (`evidence/og-thumb-300.png`). Quem aponta `og:image` para ele é o agente de SEO.

## Validação

- `npx --no-install tsc --noEmit`: ok.
- `npm run test:security`: 6/6.
- `SECURITY_DIST=<dist> npm run test:build`: 3/3.
- Teste novo, `SECURITY_DIST=<dist> node --test tests/assets-output.test.cjs`: 4/4. Ele confere:
  - que não há Google Fonts no HTML e que os preloads apontam para woff2 que existem;
  - que cada WebP do manifesto e cada variante existem;
  - que cada imagem do `data.ts` está no manifesto;
  - que nenhuma imagem passa de 200 KiB;
  - que os ícones e o manifest existem;
  - que o `og-image.jpg` tem 1200×630 e menos de 300 KiB.
  O teste **ainda não está no `test:build`**, porque os scripts do `package.json` são da área de SEO.
- Navegador, com o dist servido sob a CSP de produção, em 4 rotas e 2 telas: **0 violação de CSP,
  0 erro de console, 0 requisição com falha ou 404, 0 terceiros**. O modo dev (`vite`) também
  carrega as fontes locais e as imagens novas.
- Screenshots antes × depois em 1440 e em 390 (3x) estão em `before/`, `after/` e `diff/`.
  **As alturas de página são idênticas em todas as rotas.** Na primeira dobra, 0,03% a 0,08% dos
  pixels diferem mais de 24/255, por causa da recompressão do hero sob o overlay; a diferença média
  fica abaixo de 1,4/255. Nas páginas inteiras, as diferenças maiores (até 2,3% no `/blog`
  mobile) aparecem no menu fixo e em animações capturados em outro momento, não nas imagens nem
  no texto.

## Arquivos de `public/` que não são usados

Nenhum foi apagado, porque links externos ou buscadores podem apontar para eles. Somam 15,6 MB.

**Originais substituídos pelos WebP** (o site já não os carrega): `krystal_studio.png`,
`about-1.png`, `about-2.png`, `course-locution.png`, `course-oratory.png`,
`course-journalism.png`, `course-podcast.png`, `director.png`, `graduado-nuevo.jpg`,
`graduado-1.jpg`, `graduado-2.png`, `graduado-3.png`, `9b562520-ea63-48d5-ac2e-eb784b8031f5.jpeg`,
`logo.jpg` e `favicom.png` (1,5 MB, era o favicon).

**Que já não eram usados antes**:

| Arquivo | KB |
|---|---|
| `hero-bg.png` | 696 |
| `course-communication.png` | 677 |
| `course-diction.png` | 637 |
| `course-production.png` | 679 |
| `course-spot.png` | 792 |
| `director-jhonny.jpg` | 316 |
| `graduado-mujer.jpg` | 365 |
| `nueva-graduada.jpg` | 366 |
| `portada.jpg` | 281 |
| `portada_monitor.png` | 646 |
| `rota .pdf` (nome com espaço, publicado como `/rota%20.pdf`) | 359 |

`logo.png` (1 MB) continua referenciado só no JSON-LD (`SEO.tsx` e `BlogPost.tsx`), e quem o baixa
são os buscadores. `googlefb49393c2fe5f1d8.html` é a verificação do Search Console e deve ficar.

## Pendências e recomendações

1. **LCP mobile ainda acima de 2,5 s (3,4 s simulado).** O elemento LCP é o texto
   "Futuristas de la Radio" do `<h1>` do hero, e não a foto: o Chrome ignora imagens que cobrem a
   viewport inteira. O tempo restante é quase todo "element render delay". O texto só aparece
   depois que o bundle de 146 KiB gzip é baixado e executado e que o `Reveal` (`slide-right`, com
   delay de 0,2 s) leva a opacidade de 0 a 1. Os ativos já não pesam nesse caminho: são 376 KiB até
   o LCP. O pré-render (agente de SEO) e o título do hero sem animação de entrada (agente de UI)
   são o que falta para atingir a meta.
2. **Animação não composta no hero.** O Lighthouse aponta o `Reveal variant="blur-in"` do parágrafo
   do hero, que anima `filter: blur`. Não é o elemento LCP, mas fica na primeira dobra. É da área
   de UI.
3. **JavaScript**: há 54 KiB sem uso e 20 tarefas longas no mobile simulado. Dividir as rotas
   `/blog` e `/cursos` com `lazy()` reduziria o bundle da home. Isso não faz parte desta área.
4. **Pré-render**: o hero não ganhou `<link rel="preload">` de imagem. Com o HTML pré-renderizado,
   o `<img fetchpriority="high">` já é descoberto no parse, e um preload no template valeria para
   todas as rotas, desperdiçando 112 KiB em `/blog` e `/cursos`.
5. **CSP (Traefik, com autorização do dono)**: depois que esta versão for publicada, dá para tirar
   `https://fonts.googleapis.com` de `style-src` e `https://fonts.gstatic.com` de `font-src`.
6. **Vhost (deploy, fora deste repositório)**: duas sugestões.
   - Confirmar que o `mime.types` do Nginx serve `.webmanifest` como `application/manifest+json`.
     O Chrome aceita o arquivo mesmo como `octet-stream`.
   - Considerar `immutable` para `/img/`. Hoje as imagens têm 30 dias de cache sem versionamento:
     ao trocar uma imagem, use um nome novo.
7. **Documentação**: `CLAUDE.md` e `README.md` ainda dizem que as fontes vêm do Google Fonts. Não os
   editei, porque estão fora desta tarefa. Também falta incluir `tests/assets-output.test.cjs` no
   `test:build`.
8. **SEO**: o `og:image` deve apontar para `/og-image.jpg`. O `logo.png` de 1 MB do JSON-LD pode
   virar uma versão menor (o Google pede no mínimo 112 px). O `image` do JSON-LD dos posts agora é
   uma URL WebP, que o Google aceita.
9. **Conteúdo, para o dono confirmar**: as fotos de três depoimentos não combinam com os nomes.
   - "Alejandra Bastidas" aparece com a foto de um rapaz.
   - "José Carlos Mendoza" aparece com a foto de uma moça.
   - "Valeria Uzcátegui" aparece com a foto legendada "El Jg y el Futurista Noelvis Camacho".

   Os `alt` descrevem a foto real, sem afirmar quem é quem.
10. **Imagens novas**: entram na lista `SOURCES` de `scripts/optimize-images.py`. Depois, rode
    `python3 scripts/optimize-images.py` (requer Pillow e `cwebp`) e faça o commit de `public/img/`
    e `images.ts`.
