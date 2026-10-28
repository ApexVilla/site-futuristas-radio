# Auditoria de UI: responsivo, animações, acessibilidade e bugs (2026-10-28)

Área: Navbar, Hero, About, Audience, Benefits, Courses, CourseModal, Director,
Testimonials, GraduateCard, Graduates (fora do formulário e do filtro), Footer (fora dos
links legais), Reveal, TextReveal, FloatingWhatsApp e `pages/*`. Referência: WCAG 2.2 AA.
Regra do dono respeitada: cores, paleta, tipografia e desenho mantidos; só defeitos
corrigidos, e contraste apenas com tons que já existem no site.

## 1. Base, método e evidências

- Branch `worktree-agent-a4c80aeac9639cea2`. O worktree nasceu em `9653efd`
  (`origin/main` desatualizado, ainda com Tailwind CDN). Foi avançado por fast-forward
  para o `main` local (`8df4a36` e depois `7ae0b63`, que remove um depoimento a pedido do dono).
- Builds sempre fora do `dist/` de produção:
  - antes: `/root/audit-artifacts/futuristas-auditoria-20261028/ui/dist-antes` (`7ae0b63`);
  - depois: `/root/audit-artifacts/futuristas-auditoria-20261028/ui/dist`.
- Cada build foi servido por um servidor local próprio, com a CSP de produção no header e
  fallback SPA (`ui/scripts/servidor-csp.cjs`): antes na porta 3231, depois na 3232.
- Navegadores: Chromium 1208 e Firefox 146 no host (Playwright 1.58.2, `chromiumSandbox: false`).
  O WebKit não abre no host (faltam libs do GTK4/GStreamer) e rodou num contêiner efêmero
  da imagem `mcr.microsoft.com/playwright:v1.58.2-noble` (`--rm`, rótulo
  `audit=futuristas-ui-20261028`). Nenhum contêiner existente foi tocado. Em HTTP local, o
  WebKit aplica `upgrade-insecure-requests` também a 127.0.0.1 e tenta buscar os assets em
  `https://127.0.0.1`. Por isso ele usou servidores à parte (3233 antes e 3234 depois) com a
  mesma CSP, só sem essa diretiva, que em produção (HTTPS) não tem efeito.
- Larguras: 320 (zoom de 400%), 360, 390, 768, 1024, 1280, 1440 e 1920. Zoom de 200%
  como 640×400 e 960×540. Rotas: `/`, os 5 cursos, `/blog`, os 6 posts, `/ruta-inexistente`,
  `/cursos/no-existe` e `/blog/no-existe`.
- Ferramentas, todas em `ui/scripts/`:
  - `auditoria.cjs` mede, por rota e largura, overflow, texto cortado, conteúdo invisível,
    alvos de toque, imagens distorcidas, títulos, foco por teclado, console e CSP, e tira
    screenshots de página inteira (em faixas acima de 15 000 px, porque o Chromium deixa
    em branco o que passa de ~16 384 px);
  - `fluxos.cjs` cobre âncoras, botão voltar, rolagem, menu móvel, abas, filtros, CLS e
    reduced-motion;
  - `checagens-extras.cjs` cobre zoom, foco encoberto (2.4.11) e alvos (2.5.8);
  - `axe-rotas.cjs` roda o axe-core em todas as rotas depois de rolar a página;
  - `console-producao.cjs` faz o GET normal da produção;
  - o Lighthouse 13.5.0 também foi rodado.
- Evidências em `/root/audit-artifacts/futuristas-auditoria-20261028/ui/`:
  - `antes/` e `depois/`: JSON e `prints/` com o mesmo nome por rota e largura, que formam
    os pares antes × depois;
  - `antes-fluxos/` e `depois-fluxos/`: fluxos;
  - `depois-extras/`: checagens extras;
  - `axe/`: resultados do axe;
  - `lighthouse/`: relatórios do Lighthouse;
  - `producao/`: console da produção;
  - `pares/`: recortes lado a lado dos defeitos principais;
  - `webkit/`: execução no WebKit.

## 2. Resultado antes × depois

RESULTADOS_TABELA

## 3. Achados e correções

Gravidade: **A** (alta: quebra função ou esconde conteúdo), **M** (média: atrapalha uso ou
falha WCAG AA), **B** (baixa: polimento ou robustez).

| # | Grav. | Rota / largura | Evidência (antes) | Correção (depois) |
|---|---|---|---|---|
| 1 | A | todas, menu e rodapé | Clicar em "Cursos", "Nosotros" etc. na home levava ao **topo**, e não à seção (`home-menu-cursos`: scrollY 0). O `Link` chamava `navigate('/#courses')`, o `path` virava `/#courses`, nenhuma rota casava e a Homepage era **remontada** pelo fallback, perdendo o estado (comentários digitados) e as animações. | `components/sectionNav.ts`: o roteador recebe só o caminho; o hash vai por `replaceState` e a rolagem espera a seção existir. Navbar, Footer e "Volver a Cursos" usam `<a href>` com esse handler. Ctrl/Cmd+clique abre em nova aba. Depois: a seção fica no topo (top=100 = scroll-padding) e não há remontagem. |
| 2 | A | ≤1023 px, menu móvel | Escolher um item do menu móvel não rolava até a seção. A animação de altura do menu faz o framer-motion medir a página e devolver a rolagem com `window.scrollTo(0, y)`. | A navegação acontece em `onExitComplete`, depois que o menu fecha. Depois: rola até `#courses`, inclusive vindo de `/blog`. |
| 3 | A | 768–1023 px, todas | No menu de desktop, o botão **"Inscríbete" era cortado** em 80 px a 768 px e em 34 px a 1024 px. | O menu de desktop passa a valer a partir de `lg` (1024), com `lg:space-x-6 xl:space-x-8`; abaixo disso fica o menu móvel. Depois: nenhum corte. |
| 4 | A | 640×360 (celular deitado) | Menu móvel aberto: o fim da lista ("Inscríbete Ahora", bottom=592 numa tela de 360) ficava **inalcançável** (header fixo). | Lista com `max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain`. Depois: alcançável. |
| 5 | A | ≥768 px, cursos e blog | O logo do header (128 px) **cobria "Volver a Cursos/al Blog"** (`pt-24` = 96 px). | `md:pt-36` nas páginas de curso, blog e post. |
| 6 | M | 360 px, cursos/blog/posts | **Overflow horizontal** (scrollWidth 385): os brilhos decorativos `w-96` (384 px) vazavam. | `overflow-x-clip` no invólucro da página (`clip` não cria contêiner de rolagem, então o card `sticky` continua funcionando). |
| 7 | M | 768–1279 px, home | O nome **"Lcdo. Jhonny Gutiérrez" era cortado** em 227 px a 768 px e em 107 px a 1024 px (`whitespace-nowrap` dentro de `overflow-hidden`). | `whitespace-nowrap md:whitespace-normal xl:whitespace-nowrap`: no celular continua numa linha (ajuste anterior) e na faixa estreita quebra. |
| 8 | M | ≥1024 px, home | **Cartões de curso com alturas diferentes** na mesma linha, com os botões desalinhados: o `h-full` do cartão não alcançava a altura da linha. | Reveal: quando o invólucro tem `h-full`, o filho animado também tem. |
| 9 | M | home, Diretor | Durante a animação de entrada, a foto do diretor ficava com **altura 0** e "pipocava" no fim, porque o transform cria bloco de contenção para o `absolute`. | Mesma correção do item 8. Depois: 608×961 durante e depois da animação. |
| 10 | M | todas | `prefers-reduced-motion` era ignorado: slides, zooms, `scroll-behavior: smooth`, bounce e pulse infinitos e o brilho pulsante do CTA. | `MotionProvider` (LazyMotion + `MotionConfig reducedMotion="user"`) nas páginas, Navbar, Footer e FloatingWhatsApp; `motion-safe:` no bounce/pulse; `repeat: 0` no brilho; regra em `index.css` para `scroll-behavior: auto`; transições CSS `all` trocadas onde brigavam com o transform do framer. Depois: deslocamento instantâneo e só o fade de opacidade. |
| 11 | M | home (PSI) | **Animação não composta**: `filter: blur` no parágrafo do hero (Reveal "blur-in") e `box-shadow` animado em JS sem parar no CTA, que ocupava a thread principal (TBT 3 s, TTI 31 s no Lighthouse local). | O "blur-in" vira fade com leve aproximação (opacidade + escala). O brilho do CTA passa a ser uma camada com a sombra fixa, só com a opacidade pulsando, no compositor e com o mesmo desenho. |
| 12 | M | home (PSI) | **Reflow forçado**: o motor de projeção/layout do framer-motion lia `window.innerWidth` ao montar cada elemento animado (204 ms). O handler de scroll do Navbar lia `scrollY`. | Componentes `m.*` com `LazyMotion features={domAnimation}`, sem o motor de projeção. O estado "rolado" do header vem de IntersectionObserver numa sentinela, e o scroll-spy também usa IO. JS caiu de 468,9 kB para 433,8 kB (gzip de 145,1 para 134,7 kB). |
| 13 | M | todas | **Ordem de títulos** (PSI/axe): h4 "¿Quiénes somos?" antes do h2; h4 nos nomes dos depoimentos depois de h2; h3 direto depois do h1 nos cursos; h4/h5 nos posts; h3 do rodapé depois do h1 nas páginas 404. | Antetítulo vira `<p>`; nomes viram h3; títulos das abas e do card do curso viram h2; h4→h2 e h5→h3 nos posts; rodapé h2/h3. As mesmas classes, então nada muda na tela. |
| 14 | M | home | **"Nuestra Oferta" + "Académica" e "Nuestros" + "Graduados" eram dois h2 cada**, e o TextReveal expunha o título **letra por letra** na árvore de acessibilidade. | Um único h2 com os TextReveal como `span`. O TextReveal tem o texto inteiro em `sr-only` e as letras com `aria-hidden`. |
| 15 | M | home, blog | **Links idênticos com destinos diferentes**: 5 "Ver Detalles del Curso", 6 "Leer Más", "Instagram/Facebook" da academia e do diretor. | Complemento `sr-only` com o título (respeita 2.5.3, porque o texto visível continua no nome) e rótulos "Instagram de Futuristas de la Radio" / "Instagram del Lcdo. Jhonny Gutiérrez". |
| 16 | M | cursos | Abas sem semântica nem teclado. | Padrão WAI-ARIA: `tablist/tab/tabpanel`, `aria-selected`, setas/Home/End e só a aba ativa no Tab. A aba ativa se distingue pelo sublinhado, não só pela cor. |
| 17 | M | blog | Filtro ativo indicado **só por cor**. | `aria-pressed`, ícone de check no ativo e `aria-live` com a contagem. |
| 18 | M | 360/390 | **Alvos de toque pequenos**: botão do menu 28×28; ícones do hero 40×40; redes do rodapé 36×36; "Leer Más" 71×16; filtros 38 px de altura; links do rodapé 18 px de altura. | Menu com `p-2 -m-2` (44×44, mesmo desenho). Área invisível de 44 px por `::after` (`AREA_TOQUE` em `components/foco.tsx`) nos ícones e filtros. `py-3 -my-3` em "Leer Más" e "Volver"; `py-1 -my-1` nos links do rodapé (28 px, ≥ 24 px do 2.5.8 sem sobrepor os vizinhos). |
| 19 | M | 390 | Botão do menu **sem foco visível** (`focus:outline-none`). | Contorno de foco com as cores do site: dourado no escuro e vinho no claro (`FOCO_ESCURO`/`FOCO_CLARO`). Nenhum item ficou sem indicador nos testes de Tab. |
| 20 | M | menu móvel | Sem `aria-expanded`/`aria-controls`; Esc não fechava; o fundo rolava com o menu aberto (scrollY 0→600). | `aria-expanded`, `aria-controls="menu-movil"`, Esc devolve o foco ao botão, fecha com toque fora, ao trocar de página e ao passar para desktop, e trava a rolagem do fundo. |
| 21 | M | todas | **Sem estado ativo** de seção e sem `aria-current` no menu. | `aria-current="page"` (Inicio, Blog), `"location"` na seção visível da home (scroll-spy por IO) e `"true"` para Cursos/Blog nas páginas internas. Usa o dourado e o sublinhado já existentes, também no menu móvel. |
| 22 | M | home, cursos, blog | **Contraste** abaixo de 4,5:1 com tons do site: gray-500 em cards escuros (3,5:1); vinotinto/40 e /60 em fundo claro (2,4:1); sublinhas do público (branco 40% × opacidade 0,5 ≈ 1,7:1, ilegíveis no celular, que não tem hover); antetítulo red-400/70; copyright gray-500 (3,8:1); texto branco nos botões verdes de WhatsApp (1,98:1). | gray-500→gray-400, vinotinto/40→vinotinto, white/70 nas sublinhas, red-400 cheio e texto `#121316` nos botões verdes (o mesmo escuro dos botões dourados): todos tons já usados. O que não tem tom existente vai para a seção 5. |
| 23 | M | todas | **Árvore de acessibilidade**: botão fixo do WhatsApp fora de landmarks; listas feitas com `div`; ícones decorativos expostos; `<nav>` sem rótulo. | `<header>` + `<nav aria-label="Principal">`; `aside` no WhatsApp flutuante e no card de inscrição; `ul/ol/li` e `dl/dt/dd` onde há listas; `aria-hidden` nos decorativos; estrelas com `role="img"` e rótulo; depoimento em `blockquote`. |
| 24 | M | 390, home | O WhatsApp flutuante **cobria o fim do rodapé** (copyright). | `pb-28 md:pb-10` no rodapé. O botão soma `--cookie-banner-altura` ao `bottom` (ver seção 4, Legal). |
| 25 | B | GraduateCard, Testimonials | `new Date('AAAA-MM-DD').getFullYear()`: em UTC-4 uma data de 1º de janeiro cai no ano anterior. | `anoDe()` em `components/fecha.ts` lê o ano da string. |
| 26 | B | Testimonials | Fallback do avatar em `api.dicebear.com` (terceiro). | As iniciais locais ficam atrás da foto no mesmo círculo (`relative isolate` + `-z-10`); no `onError` a foto fica invisível e as iniciais aparecem. O diff em volta do `<img>` foi mantido mínimo, porque o agente de desempenho mexeu nessas linhas. Não há mais pedido externo de imagem; a CSP pode tirar `https://api.dicebear.com` do `img-src` (ver seção 4). |
| 27 | B | Footer | `new Date().getFullYear()` no render diverge entre pré-render e cliente na virada do ano. | `useSyncExternalStore` com snapshot de servidor `null`. |
| 28 | B | Navbar | Header transparente ao recarregar no meio da página até o primeiro scroll; `setTimeout` sem limpeza no Navbar e no Footer. | Sentinela com IO (estado certo desde a montagem); os timeouts foram removidos. |
| 29 | B | CourseModal | **Código morto confirmado**: nenhum arquivo importa `CourseModal` (os cursos abrem `/cursos/:slug`), então não entra no bundle. Se voltar a ser usado, faltam `role="dialog"`, `aria-modal`, `aria-labelledby`, Esc, foco preso e devolvido, trava de rolagem que restaure o valor anterior (hoje força `unset`, linhas 14-22) e `li` dentro de `ul` (linha 133). | Só reportado, a pedido do coordenador. Cheguei a corrigir e reverti. Recomendo apagar o arquivo. |
| 33 | A | home, LCP | O LCP mobile é o `<h1>` do hero, que entrava com `Reveal slide-right` a partir de opacidade 0 (render delay ~1,9 s no Lighthouse local). | O h1 fica visível desde o primeiro paint: sem fade, só um deslizamento de 24 px por transform. Com reduced-motion, não se move. |
| 35 | M | menu móvel | O item ativo era indicado **só por cor** (texto e borda dourados; os outros itens também têm borda, branca a 5%). | Sublinhado dourado no item ativo, como no menu de desktop. |
| 36 | B | 320 px, curso e post | No zoom de 400%, o ícone dos botões de WhatsApp encolhia até virar um ponto na borda. | `shrink-0` no ícone. |
| 37 | B | produção (PSI) | "Errores del navegador en la consola" **não se reproduziu**: 0 erros/avisos/violações de CSP no GET normal da home, de um curso, do blog e de um post (Chromium, desktop e 390 px) e `errors-in-console` = 1 (sem itens) no Lighthouse 13.5 local contra a produção (`ui/producao/`). Provavelmente é algo transitório do ambiente do PSI, como as fontes do Google. Este branch também fica com 0 erros. | Nenhuma correção necessária. |
| 34 | M | ≥1024 px, home | Regressão da correção 8, achada na revalidação: com as alturas iguais, a descrição `flex-grow line-clamp-3` crescia e mostrava pela metade as linhas cortadas. | `flex-grow` removido da descrição; o botão continua no pé do cartão pelo `mt-auto`. |
| 30 | B | Director | Link do Instagram do diretor com o rastreio `?igsh=…` (pedido do agente Legal). | `https://www.instagram.com/jhonnygutierrez/`. |
| 31 | B | código | Tipo `any` (TextReveal), `key` por índice em listas estáticas e imports mortos (`Mic2`, `Instagram`, `Facebook`, `ChevronRight`, `motion` no BlogPost). | Tipos e chaves estáveis; imports removidos. |
| 32 | B | blog | Datas sem semântica. | `<time dateTime>`. |

Verificado sem defeito: imagens distorcidas (nenhuma, todas com `object-cover`); conteúdo
que nunca aparece depois de rolar (nenhum, exceto o tooltip do WhatsApp, que só aparece no
hover/foco de propósito); CSP (zero violações em todas as rotas, larguras e motores); erros
de console (zero); `/ruta-inexistente` renderiza a home; botão voltar entre páginas e
rolagem ao topo ao trocar de página funcionam (com a ressalva do item SEO-3).

## 4. Para outros agentes (não editei)

**SEO** (`components/Router.tsx`, `App.tsx`):

1. `Router.tsx:40-47`: o `navigate(to)` compara e grava `to` inteiro como `path`; com hash
   (`/#x`), nenhuma rota casa e o fallback remonta a página. Sugestão: separar
   `to.split('#')[0]` para o `path` e, havendo hash, rolar até o id em vez do topo. Meus
   componentes não passam mais hash ao roteador, então isso é robustez.
2. `Router.tsx:45`: `window.scrollTo({ behavior: 'smooth' })` ignora
   `prefers-reduced-motion`. Use `behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'`.
3. Botão voltar: a posição de rolagem não é restaurada. Voltando de um curso para a home,
   a página cai no fim ou no topo, conforme o hash. Sugestão: `history.scrollRestoration = 'manual'`;
   antes do `pushState`, gravar `scrollY` no `history.state` da entrada atual (`replaceState`)
   e, no `popstate`, restaurar depois do render (`requestAnimationFrame` após o `setPath`).
4. `Router.tsx:64-70`: o `Link` sempre chama `preventDefault`, inclusive com
   Ctrl/Cmd/Shift/Alt ou botão do meio, o que quebra "abrir em nova aba" nos cards de curso
   e de blog. Sugestão: `if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;`
   antes do `preventDefault`. Há um helper pronto em `components/sectionNav.ts` (`isModifiedClick`).
5. `App.tsx`: envolver o app uma vez com `<MotionProvider>` (`components/MotionProvider.tsx`).
   Hoje cada página e componente global faz isso, o que é redundante mas inofensivo. Também
   evita que um componente novo com `m.*` fique fora do provedor e não anime.
6. Pré-renderização: o conteúdo com Reveal/TextReveal sai no HTML com `opacity:0` inline e
   só aparece com o JS. Se o JS falhar, a página fica em branco. Um `<noscript><style>`
   seria barrado pela CSP. O h1 do hero, que é o LCP, já sai visível (item 33); avaliar o
   mesmo para o restante do hero no HTML pré-renderizado.
7. Rotas desconhecidas (`/ruta-inexistente`) renderizam a home (soft 404, `App.tsx:17`), e os
   estados "Curso/Artículo No Encontrado" não marcam `noindex`.
8. CSP (borda, Traefik): `img-src https://api.dicebear.com` deixou de ser necessário (item 26).
   Tirar de `/root/apex-erp/deploy/traefik/dynamic/futuristas-radio.yml` depois do merge e da
   publicação. Não toquei.

**Legal** (`CommentForm`, `CommentList`, `CommentsSection`, formulário e filtro de `Graduates`):

1. Contraste: `CommentsSection.tsx:66` "Formulario de Interacción" (`text-gray-400` em
   `bg-gray-50`, 2,42:1) e `CommentList.tsx:56` a data (`text-gray-400` em branco, 2,53:1).
   Sugestão: `text-gray-600`, que já é usado no site. Talvez já resolvido na reformulação.
2. `CommentList.tsx:57`: `toLocaleDateString()` sem locale fixo e
   `CommentsSection.tsx:17,24` com `new Date()` no estado inicial divergem entre servidor e
   cliente na hidratação. Sugestão: datas fixas e `toLocaleDateString('es-VE')`.
3. `substr` obsoleto em `CommentsSection.tsx:30` e `Graduates.tsx:29`. Trocar por `slice(2, 11)`
   ou `crypto.randomUUID()`.
4. Filtro de Graduates em 320/360 px: a caixa media 384 px e era a **única** fonte de overflow
   horizontal restante (home, 320 e 360 px). Segundo o coordenador, já foi corrigido no
   branch do Legal (label + sem overflow). Os selects sem rótulo são a outra falha que resta
   no Lighthouse/axe da home deste branch.
5. Banner de cookies: enquanto estiver visível, definir
   `document.documentElement.style.setProperty('--cookie-banner-altura', altura + 'px')` e
   removê-la ao fechar. O WhatsApp flutuante sobe essa altura e não cobre o banner nem é
   coberto por ele. Sugiro também `bottom` com `env(safe-area-inset-bottom)` no banner.
6. Rodapé: mexi só fora dos links legais. Mudanças: imports, handler,
   `<footer className=… pb-28 md:pb-10>`, h3→h2 e h4→h3, links rápidos como `<a>`, redes
   sociais e a linha do copyright (`text-gray-500`→`text-gray-400` e o ano). Se os links legais
   entraram na mesma `div` do copyright, o conflito é só de classe.

**Assets** (atributos de `<img>`, `public/`, fontes):

1. `Navbar.tsx:179` e `Footer.tsx:40`: `alt="Futuristas de la Radio Logo"`. No Navbar, o link
   já tem `aria-label`, então o alt pode ser vazio. No Footer, o h2 ao lado repete o nome.
   `CourseModal.tsx:106`: o alt repete o título do diálogo.
2. LCP/CLS: o h1 do hero é o LCP. A maior mudança de layout restante (0,0085) vem do bloco do
   hero no carregamento das fontes, que é tema de `font-display`/métricas de fallback.

**Dono** (decisão de cor/conteúdo, fora das regras):

1. **Contraste do CTA "Inscríbete ahora" do hero**: branco sobre `#E63946` = **4,16:1**, abaixo
   dos 4,5:1 para texto de 18 px em negrito. Não há tom existente que resolva sem mudar a cor
   da marca no botão: o `red-700` do hover mudaria o vermelho, e aumentar a fonte para 19 px
   mudaria a tipografia. É a única falha de contraste restante no Lighthouse da home. Com ela
   corrigida e os selects do Legal, a nota estimada é 100.
2. Botões verdes de WhatsApp (curso e post) agora com texto escuro `#121316`, porque branco
   sobre `#25D366` dá 1,98:1. Se o dono preferir branco, a alternativa é um verde mais escuro,
   que não existe hoje no site.
3. "En línea ahora" (Director) é fixo e sempre diz que há alguém online.
4. Versículo em About: "unigenito" → "unigénito", "creé" → "cree".
5. Telefone e e-mail do rodapé são texto. Poderiam ser `tel:`/`mailto:`, mas
   `form-action`/CSP não impedem.
6. O restante do hero (antetítulo, parágrafo e botões) continua entrando com fade. Não é
   o LCP; mantido pelo desenho.

## 5. Pendências e limites

- Abas do curso em 360–1024 px: a barra rola na horizontal e a última aba fica parcialmente
  fora (padrão de abas roláveis). Com teclado, a aba focada entra na tela. Mantido para não
  mudar o desenho.
- Os links do rodapé ficaram com 28 px de altura (passa no 2.5.8 AA, que pede ≥ 24 px, mas
  não chega a 44 px sem sobrepor os vizinhos ou mudar o espaçamento).
- Com reduced-motion, os fades de opacidade continuam (é a semântica do `reducedMotion="user"`).
- No celular, o texto "VER DETALLES DEL CURSO" dos cards quebra em duas linhas por causa do
  `tracking-[0.2em]`. É uma quebra e não um corte; não mexi para não mudar a tipografia.
- Código morto, só reportado: `types-comments.ts` (tipo `Comment` duplicado e divergente),
  `get_color.py`, `get_color_pil.py`, `netlify.toml` (herança) e `CourseModal.tsx` (sem uso).
- Especificação do dono fora desta área ou dependente dele:
  - banner de cookies e sua convivência com o WhatsApp (Legal, item 5);
  - restauração de rolagem no voltar (SEO);
  - contraste do CTA do hero (dono);
  - selects sem rótulo (Legal);
  - CSP sem dicebear (infra).
- Não fiz push, merge nem deploy. O `dist/` de produção não foi tocado.
