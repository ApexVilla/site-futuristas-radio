# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Site institucional da academia de locução **Futuristas de la Radio** (futuristasdelaradio.com). É uma SPA em Vite 6 + React 19 + TypeScript, criada no Google AI Studio, e cada rota é **pré-renderizada no build** em HTML estático, que o cliente hidrata. O conteúdo do site é em **espanhol**; documentação e commits do projeto são em **português**. As regras de Git da pasta-mãe (`/root/apexvilla/CLAUDE.md`) também valem aqui.

## `dist/` é a produção

`dist/` desta pasta é montado diretamente (somente leitura) como docroot do container `futuristas-radio-web` (Nginx). Escrever nele publica na hora, e publicar exige autorização explícita do dono. Por isso, `npm run build` (`scripts/build.mjs`) **recusa** gravar em `dist/` sem `ALLOW_LIVE_DIST=1`. Gere sempre o build fora daqui:

1. `npm run build -- --outDir <dir>` (ou `BUILD_OUT_DIR=<dir>`).
2. `SECURITY_DIST=<dir> npm run test:build`.
3. `diff -rq dist <dir>`.

Depois que o dono autorizar, troque em fases, sem parada:

1. Faça backup em `dist.bkp-<data>/`, que o `.gitignore` já ignora.
2. Copie os assets e páginas novos.
3. Troque os `index.html` por rename atômico (`mv` de um temporário no mesmo diretório).
4. Depois de uma carência (cerca de 60 s), remova os arquivos antigos.

As páginas pré-renderizadas ficam em `dist/<rota>/index.html`. O vhost precisa de `try_files $uri $uri/index.html …` para servi-las sem 301 para a versão com barra, e de 404 real para arquivos inexistentes. Esse vhost (`docs/auditoria-2026-10-28/vhost-prerender.candidate.patch`) está publicado desde 28/10/2026; a publicação e o rollback estão descritos em `docs/auditoria-2026-10-28/README.md`.

## Comandos

Requer Node.js 22.12 ou mais recente. Não há linter nem test runner de componentes. A verificação é feita por `tsc`, por testes `node:test` sobre o build e por um e2e com Playwright.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run dev                      # 127.0.0.1:3000, sem pré-render (loopback de propósito; remoto via túnel SSH)
npx --no-install tsc --noEmit    # checagem de tipos
npm run test:security            # vite.config não injeta chaves privadas
npm run build -- --outDir <dir>  # cliente + SSR + pré-render + arquivos para robôs
SECURITY_DIST=<dir> npm run test:build   # todos os tests/*-output.test.cjs (HTML, SEO, ativos) sobre <dir>
SECURITY_DIST=<dir> npm run test:seo     # só o de SEO
E2E_ORIGIN=http://127.0.0.1:<porta> npm run test:e2e   # rotas e fluxos sob a CSP de produção (servidor local servindo <dir>)
node --test --test-name-pattern="loopback" tests/vite-config.test.cjs   # um teste só
```

Se o dev server mostrar página em branco com "504 Outdated Optimize Dep", reinicie-o com `npm run dev -- --force`.

## Arquitetura

- **Rotas:** `lib/routes.ts` é o registro único, usado pelo pré-render, pelo `sitemap.xml`, pelo `llms.txt` e pelo cliente. Página nova = `<Route>` em `App.tsx` + entrada em `lib/routes.ts`; rota não opcional que renderize a 404 derruba o build. O router é próprio (`components/Router.tsx`, sem react-router): `RouterProvider` recebe o caminho inicial (no servidor não há `window`), `Routes` pega o primeiro padrão que casa (`:param` casa um segmento), `useParams('/cursos/:slug')` recebe o padrão, e caminho desconhecido renderiza `pages/NotFound.tsx` com `noindex`.
- **Pré-render:**
  - `scripts/build.mjs` faz o build do cliente e depois o SSR de `entry-server.tsx` em `node_modules/.cache`.
  - `scripts/prerender.mjs` grava um HTML por rota e o `404.html`.
  - A CSP não tem `'unsafe-inline'`, então os atributos `style=""` emitidos no SSR (framer-motion) viram regras numa folha `assets/prerender-*.css`, e `lib/prerender-styles.ts` os devolve via CSSOM antes de `hydrateRoot` em `index.tsx`.
  - Componentes não podem tocar `window`, `document` ou `localStorage` durante o render. UI só do cliente, como `CookieConsent`, renderiza `null` até montar.
- **Head e dados estruturados:** `lib/head.ts` monta title, description, canonical, OG/Twitter e um JSON-LD por página a partir das props do `<SEO>`. A mesma função roda no pré-render e na navegação SPA. Constantes da organização ficam em `lib/site.ts`. A FAQ tem fonte única, `lib/faq.ts`, exibida em `CommentsSection` e no `FAQPage`; o schema precisa bater com o conteúdo visível.
- **Conteúdo:** `data.ts`, tipado em `types.ts`, reúne `courses` (o `slug` vira `/cursos/:slug`), `blogPosts`, `graduatePhotos` e `testimonials`. `graduatePhotos` são fotos reais de entrega de certificado, sem nomes. `testimonials` fica vazio até a academia enviar depoimento real com autorização; com ele vazio, a seção não aparece. Não invente fatos (números, credenciais, sedes, preços, depoimentos). As afirmações ainda pendentes de confirmação do dono estão listadas em `docs/auditoria-2026-10-28/seo-ia.md` e `docs/atualizacao-cursos-2026-10-29/README.md`.
- **Cursos:** são os 5 do catálogo oficial de 29/10/2026. Só o Nivel 1 tem pensum publicado; os demais oferecem o pensum pelo WhatsApp até o dono enviá-lo. Todos são comunicados como "100% online" (`COURSE_MODALITY` em `lib/site.ts`), sem sede nem endereço de rua. O site não publica preço, duração, horas, alunos nem notas: o preço vai pelo botão "Consulta precio y próximas fechas" (`lib/courses.ts`). O `tests/cursos-output.test.cjs` barra preço, "presencial", "sede" e o curso removido no build. `/cursos/comunicacion-digital` saiu e tem 301 para `/cursos/podcast` no vhost (`docs/atualizacao-cursos-2026-10-29/vhost-301-comunicacion-digital.candidate.patch`, a publicar junto com o dist).
- **Imagens:** o site usa os WebP de `public/img/`, gerados por `scripts/optimize-images.py`, que também gera o manifesto `images.ts` (não edite à mão). Use `imageProps(...)` nos `<img>` para obter `width`/`height`/`srcset`. Os originais continuam em `public/` porque links externos podem apontar para eles.
- **Fontes:** Montserrat e Playfair Display são auto-hospedadas via `@fontsource` (`fonts.css`). Não há Google Fonts nem outro terceiro carregado pela página.
- **Privacidade e contato:** não há backend, `fetch`, banco nem chave de API.
  - O formulário de orientação abre o WhatsApp oficial com a mensagem montada (`window.open`, porque a CSP tem `form-action 'self'`).
  - O consentimento de cookies fica em `components/consent.ts` (`hasConsent`, `openCookieSettings`) e `CookieConsent.tsx`, e as páginas legais em `pages/*Policy.tsx`/`TermsConditions.tsx`.
  - Qualquer analytics futuro precisa esperar `hasConsent('analytics')` e exige atualizar a CSP e as políticas.
  - `test:security` falha se `vite.config.ts` voltar a usar `loadEnv` ou `define` com `process.env.*`.
- **Animações:** framer-motion é usado via `m.*` sob o `MotionProvider` único do `App.tsx` (`LazyMotion` + `reducedMotion="user"`). Usar `motion.*` traz o motor completo de volta ao bundle. O H1 do hero é o elemento LCP e não pode entrar com fade de opacidade. Evite animar `filter`/`box-shadow` (animação não composta).
- **Estilo:** Tailwind 3.4.19 compilado pelo PostCSS. O `content` do `tailwind.config.cjs` só varre `index.html`, `./*.tsx`, `components/**/*.tsx` e `pages/**/*.tsx`; classes escritas em arquivos `.ts` ou em pastas novas não geram CSS. O dono pediu para **não mudar cores nem layout**: fundos `#121316`/`#1C1D21`, dourado `#D4AF37`, `vinotinto`.
- O `overrides` de `postcss-selector-parser` 7.1.6 no `package.json` corrige o GHSA-rj75-hqrm-r3gf herdado do Tailwind 3. Só retire quando o Tailwind aceitar a versão corrigida diretamente.

## Runtime e borda (fora deste repo)

- **Compose e vhost:** `/root/apexvilla/deploy/futuristas-radio/` (`docker-compose.yml` e `nginx/default.conf`), com Nginx 1.30.6 fixado por digest.
- **Traefik:** TLS, roteamento e a **CSP estrita** ficam em `/root/apex-erp/deploy/traefik/dynamic/futuristas-radio.yml` (`script-src 'self'`, sem `'unsafe-inline'`). Script inline, imagem remota, iframe (YouTube, mapa), analytics ou `fetch` externo são bloqueados até essa política ser ajustada. `www` ainda não redireciona para o domínio principal.
- **Cloudflare:** fica na frente da origem, e o "robots.txt gerenciado" dele se sobrepõe ao `robots.txt` do build, bloqueando crawlers de IA (GPTBot, ClaudeBot, Google-Extended…). Desligá-lo é configuração do dono no painel.
- **Netlify:** a produção não passa por ele; o `netlify.toml` é herança.
- **Histórico:** `docs/security-audit-2026-10-24.md`, `docs/runtime-upgrade.md` e `docs/auditoria-2026-10-28/` guardam o histórico de cada publicação, as evidências e os rollbacks. Os commits citam as tarefas do ERP Apex (PRJ-xxxxxx, projeto PRO-000019).
