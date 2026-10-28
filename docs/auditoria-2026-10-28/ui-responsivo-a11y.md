# Auditoria de UI: responsivo, animações, acessibilidade e bugs (2026-10-28)

Área: Navbar, Hero, About, Audience, Benefits, Courses, CourseModal, Director,
Testimonials, GraduateCard, Graduates, Footer (fora dos links legais), Reveal, TextReveal,
FloatingWhatsApp e `pages/*`. Referência: WCAG 2.2 AA.

Regra do dono respeitada: cores, paleta, tipografia e desenho mantidos; só defeitos
corrigidos, e contraste apenas com tons que já existem no site.

## 1. Base, método e evidências

- **Branch** `worktree-agent-a4c80aeac9639cea2`. O worktree nasceu em `9653efd`
  (`origin/main` desatualizado, ainda com Tailwind CDN) e foi avançado por fast-forward para
  o `main` local `7ae0b63`. Depois recebeu os merges de `integracao/site-profissional-20261028`:
  - `4144af9`, com Legal e Desempenho (seção 6);
  - `f0c0e76` e `f07057b`, com SEO e o vhost candidato (seção 7).
- **Builds**, sempre fora do `dist/` de produção:
  - em `/root/audit-artifacts/futuristas-auditoria-20261028/ui/`:
    - `dist-antes`: `7ae0b63`;
    - `dist`: só o trabalho de UI;
    - `dist-integrado`: com Legal e Desempenho;
  - `/root/audit-artifacts/futuristas-auditoria-20261028/final/dist`: build pré-renderizado
    final, com SEO (seção 7).
- **Servidor de teste** próprio, com a CSP de produção no header e fallback SPA
  (`ui/scripts/servidor-csp.cjs`): porta 3231 para o antes e 3232 para o depois e o integrado.
  - Em HTTP local, o WebKit aplica `upgrade-insecure-requests` também a 127.0.0.1 e tenta
    buscar os assets em `https://127.0.0.1`. Por isso ele usou servidores à parte (3233/3234)
    com a mesma CSP, só sem essa diretiva, que em produção (HTTPS) não tem efeito.
- **Navegadores**: Chromium 1208 e Firefox 146 no host (Playwright 1.58.2).
  - O WebKit 26 não abre no host (faltam libs GTK4/GStreamer) e rodou num contêiner efêmero
    da imagem `mcr.microsoft.com/playwright:v1.58.2-noble` (`--rm`, rótulo
    `audit=futuristas-ui-20261028`, `ui/scripts/rodar-webkit.sh`). Nenhum contêiner
    existente foi tocado.
- **Larguras**: 360, 390, 768, 1024, 1280, 1440 e 1920, mais 320 (zoom de 400%). O zoom de 200%
  foi simulado com 640×400 e 960×540.
- **Rotas**: `/`, os 5 cursos, `/blog`, os 6 posts e as 3 páginas legais (na integração), além de
  `/ruta-inexistente`, `/cursos/no-existe` e `/blog/no-existe`.
- **Ferramentas**, em `ui/scripts/`:
  - `auditoria.cjs`: overflow, texto cortado, conteúdo invisível, alvos de toque, imagens,
    títulos, foco por teclado, console, CSP e screenshots de página inteira (em faixas acima
    de 15 000 px, porque o Chromium deixa em branco o que passa de ~16 384 px);
  - `fluxos.cjs`: âncoras, voltar, rolagem, menu móvel, abas, filtros, CLS e reduced-motion;
  - `checagens-extras.cjs`: zoom, foco encoberto (2.4.11) e alvos (2.5.8);
  - `cookies-lcp.cjs`: aviso de cookies × CTAs/foco, H1 no primeiro paint, animações de
    filter e galeria;
  - `axe-rotas.cjs`: axe-core depois de rolar a página;
  - `console-producao.cjs`: GET normal da produção;
  - `lighthouse-integrado.sh`: Lighthouse 13.5.
- **Evidências** em `/root/audit-artifacts/futuristas-auditoria-20261028/ui/`:
  - `antes/` e `depois/`: pares antes × depois, com o mesmo nome por rota e largura em `prints/`;
  - `antes-fluxos/` e `depois-fluxos/`: fluxos;
  - `depois-extras/`: checagens extras;
  - `integrado/`: auditoria, fluxos, aviso de cookies, galeria e WebKit;
  - `final/`: build final em 320, 360 e 390 px;
  - `pares/`: lado a lado (`curso-topo-1280.png`, `curso-360-overflow.png`, `nav-1024.png`,
    `hero-320.png`);
  - `axe/`, `lighthouse/` e `producao/`.
- **Build final** (HEAD deste branch): `ui/dist-final`. Passa em `tsc --noEmit`,
  `test:security` (6/6), `test:build` (3/3) e `tests/assets-output.test.cjs` (4/4).
- A máquina estava com load average entre 8 e 15 durante as medições. Os tempos do Lighthouse
  de desempenho são indicativos; as auditorias qualitativas (animação não composta, reflow,
  LCP element) não dependem disso.

## 2. Resultado antes × depois

O resultado final, já com SEO e pré-renderização (e2e, varredura de 19 rotas e Lighthouse
mobile/desktop), está na seção 7.4. Esta tabela registra as etapas intermediárias.

| Métrica | Antes (`7ae0b63`) | Só UI (`dist`) | Integrado (`dist-integrado`) |
|---|---|---|---|
| Rotas com overflow horizontal (Chromium) | 13 rotas a 360 px e a home a 320 px | só a home a 320/360 px (filtro do Graduates, corrigido pelo Legal) | **0** em todas as larguras de 320 a 1920 |
| Texto cortado (exceto abas roláveis) | "Inscríbete" a 768/1024 px em todas as rotas; nome do diretor a 768/1024 px | 0 | 0 |
| Conteúdo sob o header no topo | "Volver" em todos os cursos e posts a ≥768 px | 0 | 0 |
| Violações de CSP / erros de console | 0 / 0 | 0 / 0 | **0 / 0** (Chromium; WebKit sem screenshot também 0)* |
| Lighthouse acessibilidade (local) | home 89 | home 92 | home **97**; curso, blog, post, privacidade e cookies **100**** |
| Lighthouse boas práticas | 100 | 100 | 100 |
| Lighthouse desempenho, home mobile (local, máquina carregada) | 34: TBT 3 020 ms, LCP 30 s, TTI 31 s, 1 animação não composta, reflow forçado de 204 ms | não medido | 48: TBT 830 ms, CLS 0, **0 animações não compostas**, **sem reflow forçado**, LCP = h1 com render delay de 607 ms (antes 1 943 ms) |
| axe (todas as rotas, 390 e 1280 px) | 231 nós de contraste, 28 páginas com heading-order, 28 com region e 4 select-name | 58 de contraste (quase todos do Legal e do CTA do hero), 2 heading-order, 28 region e 4 select-name | integrado: 4 de 34 páginas, só contraste (CTA do hero, 3 rótulos do formulário do Legal, `dt` da Política de Cookies), 0 heading-order, 0 region e 0 select-name. **Build final: só o CTA do hero** |
| JS (min / gzip) | 468,9 / 145,1 kB | 433,8 / 134,7 kB | 479,6 / 148,4 kB, já com as páginas legais e o aviso de cookies (521,6 kB antes de o aviso usar `m`) |
| Botão do menu móvel | 28×28, sem foco visível, sem aria-expanded | 44×44, com foco e aria-expanded/controls | igual |
| CLS do fluxo móvel / rolagem no desktop | 0,035 / 0,004 | 0 / 0,010 | 0 / 0,010 (0,0087 vem do bloco do hero na troca de fonte) |

\* No WebKit, as capturas de tela do Playwright injetam um `<style>`, e a CSP bloqueia: são 3
violações `style-src-elem inline` por página com screenshot, e zero sem screenshot
(`integrado/webkit-final.log`). É um artefato do teste; a referência e2e do PRJ-466 já tinha
registrado o mesmo.

\*\* A home fica em 97 só pelo contraste do CTA vermelho do hero, que é decisão do dono (seção 5).

## 3. Achados e correções

Gravidade: **A** (alta: quebra função ou esconde conteúdo), **M** (média: atrapalha uso ou
falha WCAG AA), **B** (baixa: polimento ou robustez).

| # | Grav. | Rota / largura | Evidência (antes) | Correção |
|---|---|---|---|---|
| 1 | A | todas, menu e rodapé | Clicar em "Cursos", "Nosotros" etc. na home levava ao **topo**, e não à seção (`home-menu-cursos`: scrollY 0). O `Link` chamava `navigate('/#courses')`, o `path` virava `/#courses`, nenhuma rota casava e a Homepage era **remontada** pelo fallback, perdendo o estado e as animações. | `components/sectionNav.ts`: o roteador recebe só o caminho, o hash vai por `replaceState` e a rolagem espera a seção existir. Navbar, Footer e "Volver a Cursos" usam `<a href>` com esse handler, e Ctrl/Cmd+clique abre em nova aba. A seção fica no topo (top=100 = scroll-padding) e não há remontagem. |
| 2 | A | ≤1023 px, menu móvel | Escolher um item do menu móvel não rolava até a seção. A animação de altura do menu faz o framer-motion medir a página e devolver a rolagem com `window.scrollTo(0, y)`. | A navegação acontece em `onExitComplete`, depois que o menu fecha. Rola até `#courses`, inclusive vindo de `/blog`. |
| 3 | A | 768–1023 px, todas | O botão **"Inscríbete" do menu de desktop era cortado** (80 px a 768 e 34 px a 1024). | O menu de desktop vale a partir de `lg`, com `lg:space-x-6 xl:space-x-8`; abaixo disso fica o menu móvel. |
| 4 | A | 640×360 (deitado) | Menu móvel aberto: o fim da lista ficava **inalcançável** (bottom=592 numa tela de 360). | `max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain`. |
| 5 | A | ≥768 px, cursos e blog | O logo do header (128 px) **cobria "Volver a Cursos/al Blog"**. | `md:pt-36` nas páginas. |
| 6 | M | 360 px, cursos/blog/posts | **Overflow horizontal** (scrollWidth 385) vindo dos brilhos `w-96`. | `overflow-x-clip` no invólucro da página; o `sticky` continua funcionando. |
| 7 | M | 768–1279 px | O **nome do diretor era cortado** (227 px / 107 px). | `whitespace-nowrap md:whitespace-normal xl:whitespace-nowrap`. |
| 8 | M | ≥1024 px | **Cartões de curso com alturas diferentes** e botões desalinhados. | Reveal: com `h-full` no invólucro, o filho animado também fica com `h-full`. |
| 9 | M | Diretor | A foto ficava com **altura 0 durante a animação** e "pipocava" no fim. | Mesma correção do item 8: 608×961 durante e depois da animação. |
| 10 | M | todas | **`prefers-reduced-motion` era ignorado**. | `MotionProvider` (LazyMotion + `MotionConfig reducedMotion="user"`), `motion-safe:` no bounce/pulse, `repeat: 0` no brilho e `scroll-behavior: auto` em `index.css`. As transições CSS `all` que brigavam com o framer foram trocadas. Resultado: deslocamento instantâneo, só o fade de opacidade. |
| 11 | M | home (PSI) | **Animação não composta**: `filter: blur` no Reveal "blur-in" e `box-shadow` em JS sem parar no CTA. | "blur-in" = opacidade + escala, corrigido no próprio Reveal para todos os usos. O brilho do CTA é uma camada com a sombra fixa e só a opacidade pulsa. Lighthouse: 0 animações não compostas. |
| 12 | M | home (PSI) | **Reflow forçado** (204 ms): o motor de projeção do framer-motion lia `window.innerWidth` ao montar cada elemento animado, e o scroll do Navbar lia `scrollY`. | Componentes `m.*` com `LazyMotion`, inclusive o aviso de cookies; IntersectionObserver para o estado "rolado" e para o scroll-spy. Lighthouse: sem reflow forçado. |
| 13 | M | todas | **Ordem de títulos** quebrada (h4 antes do h2, h3 logo depois do h1, h4/h5 nos posts, h3 no rodapé das 404). | `<p>` no antetítulo; h2/h3 coerentes nas páginas e no rodapé, com as mesmas classes. |
| 14 | M | home | Títulos de **Cursos e Graduados em dois h2 cada**, e o TextReveal era lido **letra por letra**. | Um h2 só; o texto inteiro fica em `sr-only` e as letras com `aria-hidden`. |
| 15 | M | home, blog | **Links idênticos com destinos diferentes** ("Ver Detalles del Curso", "Leer Más", Instagram/Facebook da academia e do diretor). | Complemento `sr-only` com o título e rótulos distintos. |
| 16 | M | cursos | Abas sem semântica nem teclado. | Padrão WAI-ARIA completo; a aba ativa tem sublinhado. |
| 17 | M | blog | Filtro ativo indicado **só por cor**. | `aria-pressed`, ícone de check e `aria-live` com a contagem. |
| 18 | M | 360/390 | **Alvos pequenos** (menu 28×28, ícones de 36 e 40 px, "Leer Más" 71×16, filtros com 38 px). | 44 px: `p-2 -m-2` e área invisível por `::after` (`AREA_TOQUE`); `py-3 -my-3` em "Leer Más"/"Volver". Os links do rodapé ficaram com 28 px (≥24 px, 2.5.8). |
| 19 | M | 390 | Botão do menu **sem foco visível**. | Contorno de foco dourado no escuro e vinho no claro (`components/foco.tsx`). |
| 20 | M | menu móvel | Sem `aria-expanded`; Esc não fechava; o fundo rolava. | `aria-expanded`/`controls`, Esc devolve o foco, fecha com toque fora, ao navegar e no desktop, e trava a rolagem. |
| 21 | M | todas | Sem estado ativo nem `aria-current` no menu. | `aria-current` page/location/true, scroll-spy por IO, dourado e sublinhado também no menu móvel. |
| 22 | M | várias | **Contraste** < 4,5:1 com solução nos tons do site. | gray-500→gray-400, vinotinto/40→vinotinto, white/70 nas sublinhas do público, red-400 cheio e texto `#121316` nos botões verdes de WhatsApp (curso, post e página legal). |
| 23 | M | todas | **Árvore de acessibilidade**: elementos fora de landmarks, listas feitas com `div`, decorativos expostos, `nav` sem nome. | `header`/`nav aria-label`/`aside`, `ul/ol/dl`, `aria-hidden`, `blockquote`. |
| 24 | M | 390 | O WhatsApp flutuante **cobria o fim do rodapé**. | `pb-28 md:pb-10` no rodapé. |
| 25 | B | Graduados | `new Date('AAAA-MM-DD').getFullYear()` caía no ano anterior em UTC-4. | Corrigido e depois superado pelo item 39: a data deixou de existir. |
| 26 | B | Testimonials | Fallback do avatar em `api.dicebear.com` (terceiro). | Iniciais locais atrás da foto (`relative isolate -z-10`); no `onError` a foto fica invisível. Não há mais nenhum pedido a dicebear no build. |
| 27 | B | Footer | `new Date().getFullYear()` no render diverge entre pré-render e cliente. | `useSyncExternalStore` com snapshot de servidor `null`. |
| 28 | B | Navbar | Header transparente ao recarregar no meio da página; timeouts sem limpeza. | Sentinela com IO; os timeouts foram removidos. |
| 29 | B | CourseModal | **Código morto** (ninguém importa). Se voltar a ser usado, faltam `role="dialog"`, `aria-modal`, Esc, foco preso, trava de rolagem que restaure o valor anterior (linhas 14-22) e `li` dentro de `ul` (linha 133). | Só reportado, a pedido do coordenador. Recomendo apagar o arquivo. |
| 30 | B | Director | Instagram do diretor com o rastreio `?igsh=…` (pedido do Legal). | URL do perfil, sem o parâmetro. |
| 31 | B | código | `any`, `key` por índice e imports mortos. | Tipos, chaves estáveis e imports limpos. |
| 32 | B | blog | Datas sem semântica. | `<time dateTime>`. |
| 33 | A | home, LCP | O h1 do hero (elemento LCP) partia de opacidade 0 (render delay de 1,9 s). | Visível desde o primeiro paint, com só 24 px de transform. Medido: opacidade 1 no primeiro quadro (Chromium e WebKit), LCP = h1. |
| 34 | M | ≥1024 px | Regressão do item 8, achada na revalidação: a descrição `flex-grow line-clamp-3` mostrava linhas cortadas pela metade. | `flex-grow` removido. |
| 35 | M | menu móvel | O item ativo era indicado **só por cor**. | Sublinhado dourado, como no desktop. |
| 36 | B | 320 px | O ícone dos botões de WhatsApp encolhia até virar um ponto. | `shrink-0`. |
| 37 | B | produção (PSI) | "Errores en la consola" **não se reproduziu**: 0 erros no GET da produção (Chromium) e `errors-in-console` limpo no Lighthouse local contra a produção. Provavelmente algo transitório do ambiente do PSI. | Nenhuma correção necessária. |
| 38 | M | home, teclado | O whileTap do framer tornava focável o invólucro do CTA "Inscríbete ahora", criando uma **parada de Tab extra** sem nome. | `tabIndex={-1}` no invólucro. |
| 39 | A | home (decisão do dono) | **Depoimentos com nomes, cargos, cursos, datas e frases inventados** sobre fotos reais (seção 6.2). | Galeria de fotos sem nomes; depoimentos só reais (lista vazia = seção oculta). |
| 41 | M | 320 px (zoom de 400%), home | O título do hero sem quebra deixava o bloco do hero mais largo que a tela, e a seção cortava ~7 px de cada lado (aspas, parágrafo e botões). | A 2ª linha só fica sem quebra a partir de 360 px (`min-[360px]:whitespace-nowrap`); em 320 px ela quebra. |
| 42 | A | 320–1920 px, home (pós-SEO) | A **lista de perguntas frequentes** (10 itens, dentro de um Reveal) ficava **invisível para sempre** em telas onde o bloco passa de ~5 alturas de tela: com o critério de 20% visível, o Reveal nunca disparava. | O Reveal também dispara quando o topo passa de 3/4 da tela. |
| 43 | M | voltar (consolidação) | Num link de âncora nativo (`href="#contact"`), o navegador cria a entrada do histórico sem estado, e o voltar não sabia onde restaurar. | O popstate dá chave a essas entradas; o voltar de um curso restaura a posição exata (4085 → 4085). |
| 44 | M | 320 px, home | O nome do diretor era cortado pelo cartão. | Sem quebra só a partir de 360 px. |
| 40 | M | celular, aviso de cookies | O aviso (fixo embaixo, largura total, z-60) **cobria o WhatsApp flutuante** e o fim do rodapé, e o foco do teclado podia ficar atrás dele. No WebKit, o foco também ia para baixo do header. | Seção 6.1. |

Verificado sem defeito: imagens distorcidas (nenhuma, todas com `object-cover`); conteúdo que
nunca aparece depois de rolar (nenhum, fora o tooltip do WhatsApp, que é de propósito); `/ruta-inexistente` renderiza a home.

## 4. Para outros agentes

**SEO**: os nove itens que eu tinha listado estão resolvidos. Uns já vieram do SEO, outros eu
fiz na consolidação final (seção 7), quando o Router e o App passaram para mim:

| Item | Situação |
|---|---|
| hash no `path` e home remontada | `normalizePath` do SEO |
| `Link` com Ctrl/Cmd+clique | SEO; acrescentei `defaultPrevented` |
| rolagem suave que ignorava reduced-motion | eu, no Router |
| voltar sem restaurar a rolagem | eu, no Router |
| `<MotionProvider>` uma vez no App | eu |
| soft 404 / `noindex` | `NotFound` do SEO |
| `CLAUDE.md` desatualizado | SEO |

Fica a recomendação de tirar `api.dicebear.com` e as Google Fonts da CSP do Traefik, que
não toquei.

**Legal**:

- Os itens que eu tinha apontado foram resolvidos na reformulação: contraste do formulário,
  `toLocaleDateString`, `substr` e o select sem label (que saiu junto com o filtro).
- Mexi em `CookieConsent.tsx` (variável de altura e `m`), `LegalLayout.tsx:183` (texto do
  botão verde), `CookiePolicy.tsx:41` (gray-400), `CommentForm.tsx:230,249` e
  `CommentsSection.tsx:70` (gray-400→gray-500 nos rótulos pequenos, de 2,4–2,5:1 para
  4,6–4,8:1). Os detalhes estão na seção 6.1.
- `docs/auditoria-2026-10-28/desempenho-ativos.md:301-303` e `privacidade-cookies.md` ainda
  citam os nomes antigos e o dicebear. São documentos e não entram no build; não editei.

**Assets / Desempenho**:

1. Legenda com nome gravada em `graduado-9b562520`: **resolvido** na consolidação (seção 7).
2. `Navbar` e `Footer`: o alt "Futuristas de la Radio Logo" repete o rótulo do link e o h2 ao
   lado; pode ser vazio.
3. `public/graduado-mujer.jpg` e `public/nueva-graduada.jpg`: fotos de pessoas sem uso no site,
   mas servidas pelo build (`public/` é copiado inteiro). Avaliar remover.

## 5. Para o dono

1. **CTA "Inscríbete ahora" do hero**: branco sobre `#E63946` = 4,16:1, abaixo do mínimo de 4,5:1.
   Não existe tom no site que resolva sem mudar o vermelho da marca ou a fonte. É a única
   falha do Lighthouse de acessibilidade da home (97); corrigida, a nota vai a 100.
2. Botões verdes de WhatsApp com texto escuro `#121316` (branco dava 1,98:1). Se preferir
   branco, seria preciso um verde mais escuro, que não existe hoje no site.
3. "En línea ahora" (Director) é fixo: diz sempre que há alguém online.
4. Versículo em About: "unigenito" → "unigénito" e "creé" → "cree".
5. Telefone e e-mail do rodapé poderiam ser links `tel:`/`mailto:`.

## 6. Integração e decisão do dono (pós-integração)

### 6.1 Merge de `integracao/site-profissional-20261028`

- Os conflitos eram de import (foco/sectionNav/MotionProvider da UI + `imageProps` do
  Desempenho), do rodapé e do `onError` dos depoimentos. Todos foram resolvidos preservando
  os dois lados:
  - linhas de `<img>`: do Desempenho;
  - formulário, FAQ, links legais e "Configurar cookies": do Legal;
  - o resto, desta área.
- **Aviso de cookies × CTAs e foco.** No celular, o aviso cobria o WhatsApp flutuante.
  - `CookieConsent` publica a altura do aviso aberto em `--cookie-banner-altura`, medida por
    `ResizeObserver` (sem ler layout).
  - O WhatsApp sobe essa altura no celular; a partir de 640 px o aviso fica à esquerda e não
    há conflito.
  - O rodapé ganha esse espaço no fim, e `scroll-padding-bottom` usa a mesma variável.
  - No WebKit, o foco não respeita `scroll-padding`. O Navbar centraliza o elemento focado
    pelo teclado quando ele cai sob o header ou sob o aviso.
  - Medido a 390, 768 e 1280 px, no Chromium e no WebKit:
    - WhatsApp fora do aviso;
    - nenhum item do rodapé coberto no fim da página;
    - 0 focos tapados e 0 sem indicador nos 70 primeiros Tabs;
    - o aviso vem primeiro na ordem de Tab;
    - ao decidir, a variável é removida e o botão volta para 24 px.
- O **aviso de cookies** importava `motion`, o que trazia de volta o motor de projeção. Passou
  a usar `m` dentro do `MotionProvider`: o JS caiu de 521,6 para 479,6 kB.
- Contraste com os mesmos tons do site, nas páginas legais e no formulário:
  - botão verde em `LegalLayout`: privacidade de 96 para 100 no Lighthouse;
  - rótulos da tabela em `CookiePolicy`: de 96 para 100;
  - "(opcional)" e "Mensaje directo por WhatsApp" do formulário: gray-500.
  - No build final, o axe na home, num curso, na privacidade e nos cookies (390 e 1280 px)
    só aponta o CTA do hero.
- **Revalidação no build integrado**, com a CSP de produção:
  - Chromium em 320–1920 px e 19 rotas: 0 overflow, 0 CSP e 0 erros de console;
  - WebKit (390 e 1440 px, 5 rotas, sem screenshot): 0 overflow, 0 CSP e 0 erros;
  - H1 do hero com opacidade 1 no primeiro quadro (Chromium e WebKit) e LCP = h1;
  - nenhuma animação de `filter`/`box-shadow` (`document.getAnimations()`), e o Lighthouse
    não aponta animação não composta;
  - fluxos no Chromium (`integrado/fluxos/`), todos ok, exceto o voltar, que é do roteador
    (SEO-3):
    - âncoras pelo menu, pelo rodapé e pelo menu móvel, inclusive vindo de outras páginas e
      para `#graduados`, chegam à seção sem remontar a home;
    - menu móvel com 44×44, Esc, trava de rolagem e lista alcançável deitado;
    - abas por teclado e filtros com `aria-pressed`;
    - WhatsApp sem cobrir o rodapé;
    - reduced-motion: h1 com opacidade 1 e sem transform, sem animação infinita e rolagem
      instantânea;
    - 0 erros e 0 CSP.
  - Depois dessa rodada, mais dois ajustes, verificados no build final (`dist-final`, porta
    3235, `final/`), em 320, 360 e 390 px, na home, num curso e na Política de Cookies:
    0 overflow, 0 texto cortado, 0 CSP e 0 erros:
    - a Política de Cookies com gray-400;
    - o título do hero, que quebra em 320 px em vez de cortar o hero (par em
      `pares/hero-320.png`).

### 6.2 Decisão do dono: graduados com fotos, sem nomes

As 5 fotos de entrega de certificado são reais, mas nomes, cargos, cursos, datas, notas e
frases eram inventados e não batiam com as pessoas.

- `data.ts`/`types.ts`:
  - `initialGraduates` saiu;
  - `graduatePhotos` tem `id`, `image` e `imageAlt`, com alt descritivo e sem nomes. Os
    caminhos WebP do `imageProps` foram mantidos;
  - `testimonials: Testimonial[] = []` tem `name`, `course`, `text` e foto opcional, para
    depoimentos reais com autorização.
- **Graduates** virou galeria no cartão branco de antes:
  - subtítulo "Momentos reales de entrega de certificados en Futuristas de la Radio.";
  - 2 fotos por linha no celular, 3 a partir de 768 px e as 5 numa linha a partir de 1024 px,
    centradas;
  - `aspect-[5/6]` + `object-top`: rostos inteiros e a legenda gravada de uma foto fora do
    quadro;
  - sem o filtro por curso, que dependia do curso inventado.
- **GraduateCard**: só a foto. **Testimonials** retorna `null` com a lista vazia. O menu
  "Graduados" aponta para `#graduados`, e nenhum link aponta mais para `#testimonios`.
- Verificação:
  - `grep` no código e no build integrado sem "Alejandra", "María Gabriela", "José Carlos",
    "Nelson Rivas", "Valeria", "Edgardo", "Promo 20" nem "dicebear";
  - galeria com 5 fotos carregadas a 390, 768 e 1280/1440 px, sem `select` e sem
    `#testimonios` no DOM (`integrado/prints/chromium-*-galeria.png` e
    `integrado/auditoria/prints/`);
  - 0 violações de CSP.

## 7. Consolidação final (Legal + Desempenho + SEO)

### 7.1 Merge de `integracao/site-profissional-20261028` (f0c0e76 e f07057b)

Os conflitos em Hero, TextReveal, BlogMain, BlogPost, CourseDetail e Homepage foram resolvidos
preservando os dois lados.

- **Do SEO:**
  - breadcrumbs visíveis;
  - títulos e textos de SEO (`seoTitle`, schema de cursos e FAQ de `lib/faq.ts`);
  - "Consultar próximas fechas" com o curso na mensagem;
  - as três abas do curso no HTML;
  - links artigo↔curso, `NotFound` com `noindex`, datas formatadas;
  - espaço real entre as linhas do h1;
  - código seguro para SSR.
- **Da UI:**
  - abas por teclado;
  - `dl/dt`, `aside`, contraste, foco, alvos de toque e `overflow-x-clip`;
  - h1 do hero sem fade, quebrando só abaixo de 360 px;
  - componentes `m`;
  - galeria sem nomes.
- **TextReveal:** o SEO tinha posto espaços entre as palavras animadas para os buscadores não
  lerem "NuestraOferta". Fiquei com uma solução que atende os dois lados:
  - o texto inteiro aparece uma vez só, no `sr-only`;
  - as letras animadas são desenhadas por `::before` (`content: attr(data-l)`) e ficam fora
    do texto do documento;
  - o HTML pré-renderizado da home traz "Nuestra Oferta" uma vez, sem título duplicado nem
    leitura letra a letra.

### 7.2 Router e App (liberados pelo SEO)

- O hash fora do `path` (sem remontar a home) e o `Link` com modificadores já vinham do SEO
  (`normalizePath`). Acrescentei `defaultPrevented` no `Link`.
- **Reduced-motion**: a rolagem para o topo e para âncoras é instantânea com "reduzir
  movimento".
- **Voltar/avançar restauram a rolagem**:
  - cada entrada do histórico ganha uma chave em `history.state`;
  - a posição é guardada ao sair (num mapa e no `sessionStorage`, o que também vale para a
    recarga) e aplicada depois do render;
  - `scrollRestoration = 'manual'`.
- **`<MotionProvider>` uma vez no App**. Saíram os provedores locais; tudo com `m.*` continua
  sob o LazyMotion, inclusive o aviso de cookies.
- A API e a segurança para SSR foram mantidas: `RouterProvider initialPath`, `normalizePath`,
  `matchPath`, `NotFound`. Os efeitos e o `history` só são usados no cliente.

### 7.3 Foto com legenda

- `scripts/optimize-images.py` ganhou `CROPS` e `--only <nome>`.
- A faixa vermelha com o nome (y 1098–1191 de 1195) sai de `graduado-9b562520`: os WebP
  896/480/160 foram regenerados e o `images.ts` passou de 1195 para 1090 de altura.
- O JPEG original em `public/`, que também é servido, foi recortado igual.
- Conferido visualmente: só os pés no piso saíram.
- O certificado na mão do graduado tem o nome impresso em letra pequena (legível só em
  tamanho cheio), como nas outras fotos. É parte da foto; fica para o dono decidir.

### 7.4 Verificação no resultado integrado

Build: `npm run build -- --outDir /root/audit-artifacts/futuristas-auditoria-20261028/final/dist`,
fora do dist vivo.

| Verificação | Resultado |
|---|---|
| `tsc --noEmit` / `test:security` | ok / 6 de 6 |
| `test:build` (build, seo e assets `*-output`) | **19 de 19** |
| e2e do SEO (`npm run test:e2e`) com nginx 1.30.6-alpine descartável, vhost candidato aplicado numa cópia e CSP de produção | desktop 1365 e mobile 390: 19/19 rotas, 19/19 hidratadas, 0 violação de CSP, 0 erro ou aviso de console, 0 pageerror, 9/9 fluxos (`final/e2e/saida.txt`) |
| `/site.webmanifest` no vhost candidato | 200, `application/manifest+json` |
| Varredura de 320 a 1920 px (8 larguras), 19 rotas, CSP de produção (`final/varredura/`) | **0 overflow, 0 violação de CSP, 0 pageerror, 0 conteúdo invisível, 0 salto de título, 0 conteúdo sob o header.** No console, só o `Failed to load resource: 404` esperado das 3 rotas inexistentes, que agora respondem 404 de verdade (o e2e do SEO filtra esse caso e dá 0) |
| Fluxos e aviso de cookies (`final/fluxos/`, `final/cookies/`) | âncoras pelo menu, rodapé e menu móvel ok e sem remontar; voltar de um curso restaura a posição exata; menu móvel (44 px, Esc, trava, deitado) ok; reduced-motion com h1 visível e sem transform; aviso de cookies sem cobrir o WhatsApp nem o rodapé, sem foco tapado; H1 com opacidade 1 no 1º quadro (LCP = h1); nenhuma animação de `filter`/`box-shadow`; 0 erros |
| grep de nomes de graduados, "Promo 20" e "dicebear" no build | nenhum |
| axe, 17 rotas a 390 e 1280 px (`final/axe-final.json`) | **só o CTA vermelho do hero** (2 de 34 páginas, 1 nó cada) |
| Lighthouse da home (`final/lighthouse/`) | tabela abaixo |

| Lighthouse da home | Antes (`7ae0b63`) | Final (servidor de teste, sem gzip) | Final (nginx do vhost candidato, com gzip) |
|---|---|---|---|
| Mobile: desempenho / a11y / boas práticas / SEO | 39 / 89 / 100 / 100 | 61 / 97 / 100 / 100 | **84 / 97 / 100 / 100** |
| Mobile: LCP / TBT / CLS | 30,0 s / 1 270 ms / 0,017 | 6,7 s / 210 ms / 0,02 | **3,5 s / 250 ms / 0** |
| Desktop: desempenho / a11y / boas práticas / SEO | 76 / 89 / 100 / 100 | 96 / 97 / 100 / 100 | **100 / 97 / 100 / 100** |
| Desktop: LCP / TBT / CLS | 4,5 s / 30 ms / 0,002 | 1,2 s / 10 ms / 0,007 | **0,7 s / 0 ms / 0** |
| Animações não compostas | 1 | 0 | 0 |

- O LCP é o h1 do hero, com render delay de 276 ms.
- A acessibilidade fica em 97 só pelo contraste do CTA vermelho (decisão do dono).
- As colunas "Antes" e "Final (servidor de teste)" usam o mesmo servidor Node sem compressão;
  a coluna do nginx é a mais próxima da produção. A falha `bf-cache` nas duas primeiras
  colunas vem do `no-store` do servidor de teste.

## 8. Pendências e limites

- As abas do curso rolam na horizontal em 360–1024 px; a última fica parcialmente fora
  (padrão de abas roláveis, mantido pelo desenho). Com teclado, a aba focada entra na tela.
- Os links do rodapé ficaram com 28 px de altura (passam no 2.5.8 AA, mas não chegam a 44 px
  sem mudar o espaçamento).
- Com reduced-motion, os fades de opacidade continuam (semântica do `reducedMotion="user"`).
- No celular, "VER DETALLES DEL CURSO" quebra em duas linhas (é quebra, não corte; não mexi
  na tipografia).
- O LCP mobile do Lighthouse com nginx/gzip ficou em 3,5 s (meta < 2,5 s), com o h1 já
  pré-renderizado e visível. O resto é CSS que bloqueia a renderização (o CSS de estilos do
  pré-render, de 1,2 kB, e o principal, de 11 kB gz: ~300 ms estimados) e fontes. É tema de
  Desempenho/SEO (CSS crítico inline exigiria mudar a CSP).
- Código morto, só reportado: `types-comments.ts`, `get_color.py`, `get_color_pil.py`,
  `netlify.toml` e `CourseModal.tsx`.
- O que depende de outros:
  - CTA do hero (dono);
  - CSP sem dicebear e sem Google Fonts (infra/Traefik);
  - fotos sem uso em `public/` (Assets/dono);
  - nomes impressos nos certificados das fotos (dono).
- Não fiz push nem deploy. Os únicos merges foram os do branch de integração no meu branch,
  como pedido. O `dist/` de produção e `/root/apexvilla/deploy` não foram alterados; o vhost
  vivo só foi lido, para aplicar o patch numa cópia. Os contêineres de teste (WebKit e
  nginx) foram descartáveis (`--rm`) e removidos ao fim.
