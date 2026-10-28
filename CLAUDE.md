# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Site institucional da academia de locução **Futuristas de la Radio** (futuristasdelaradio.com). SPA estática em Vite 6 + React 19 + TypeScript, criada no Google AI Studio. O conteúdo do site é em **espanhol**; documentação e commits do projeto são em **português**. As regras de Git da pasta-mãe (`/root/apexvilla/CLAUDE.md`) também valem aqui.

## `dist/` é a produção

`dist/` desta pasta é montado diretamente (somente leitura) como docroot do container `futuristas-radio-web` (Nginx). **Rodar `npm run build` aqui publica na hora.** Como o Vite esvazia o `outDir`, o site fica quebrado durante o build. Publicar exige autorização explícita do dono.

Para preparar uma publicação:

1. Gere o build fora daqui: `npx --no-install vite build --outDir <dir> --emptyOutDir`.
2. Teste esse diretório: `SECURITY_DIST=<dir> npm run test:build`.
3. Compare com `diff -rq dist <dir>`.

Depois que o dono autorizar, troque em fases, sem parada:

1. Faça backup em `dist.bkp-<data>/`, que o `.gitignore` já ignora.
2. Copie os assets novos para `dist/assets/`.
3. Troque o `index.html` por rename atômico (`mv` de um temporário em `dist/`).
4. Depois de uma carência (cerca de 60 s), remova os assets e arquivos antigos.

## Comandos

Requer Node.js 22.12 ou mais recente. Não há linter nem test runner de componentes; a verificação é feita por `tsc` e por dois testes `node:test`.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run dev                      # 127.0.0.1:3000 (loopback de propósito; remoto via túnel SSH)
npx --no-install tsc --noEmit    # checagem de tipos
npm run test:security            # tests/vite-config.test.cjs: vite.config não injeta chaves privadas
npm run test:build               # tests/build-output.test.cjs: valida o dist (ou $SECURITY_DIST)
node --test --test-name-pattern="loopback" tests/vite-config.test.cjs   # um teste só
```

## Arquitetura

- **Router próprio** em `components/Router.tsx`, sem react-router. `RouterProvider` usa `history.pushState` e `popstate`. `Routes` devolve o primeiro `Route` cujo padrão casa (`:param` casa qualquer segmento). `useParams` recebe o padrão por argumento: `useParams('/cursos/:slug')`. As rotas ficam em `App.tsx`: `/`, `/cursos/:slug`, `/blog` e `/blog/:slug`. Qualquer caminho desconhecido renderiza a `Homepage`. Os links de seção (`/#courses`) passam por `navigate('/')` + `scrollIntoView` em `Navbar` e `Footer`. O fallback SPA depende do `try_files … /index.html` do vhost.
- **Todo o conteúdo fica em `data.ts`**: `courses`, `initialGraduates` e `blogPosts`, tipados em `types.ts`. O `slug` do curso define a URL `/cursos/:slug`. Graduados apontam para o curso por `courseId` (= `course.id`). As imagens são caminhos absolutos para arquivos em `public/`. `initialGraduates` alimenta tanto `Testimonials` quanto `Graduates`.
- **SEO no cliente**: `components/SEO.tsx` reescreve título, metas, OG e canonical num `useEffect` de cada página. Ele também injeta JSON-LD (`application/ld+json` via `textContent`), com a organização sempre presente e `buildCourseSchema`/`buildFAQSchema` por página.
- **Formulários são demonstrações**: comentários e "adicionar graduado" vivem só em `useState`. Não há backend, `fetch`, banco nem chave de API, e nada é enviado. O antigo Supabase foi removido por não ter uso. `test:security` falha se `vite.config.ts` voltar a usar `loadEnv` ou `define` com `process.env.*`.
- **Estilo**: Tailwind 3.4.19 compilado pelo PostCSS (sem CDN). O `content` do `tailwind.config.cjs` só varre `index.html`, `./*.tsx`, `components/**/*.tsx` e `pages/**/*.tsx`. Classes escritas em arquivos `.ts` ou em pastas novas não geram CSS. O tema define `vinotinto` e `red.brand` e as fontes Montserrat/Playfair Display (Google Fonts). Os componentes também usam muitos hex arbitrários, como `#D4AF37` (dourado) e `#121316` (fundo).
- O `overrides` de `postcss-selector-parser` 7.1.6 no `package.json` corrige o GHSA-rj75-hqrm-r3gf herdado do Tailwind 3. Só retire quando o Tailwind aceitar a versão corrigida diretamente.

## Runtime e borda (fora deste repo)

- Compose e vhost: `/root/apexvilla/deploy/futuristas-radio/` (`docker-compose.yml` e `nginx/default.conf`), com Nginx 1.30.6 fixado por digest. O vhost cuida do cache, do bloqueio de dotfiles e do fallback SPA.
- O TLS, o roteamento e a **CSP estrita** ficam no Traefik: `/root/apex-erp/deploy/traefik/dynamic/futuristas-radio.yml`. A política aceita `script-src 'self'`, estilos e fontes só de Google Fonts e `img-src 'self' https://api.dicebear.com` (o fallback de avatar em `Testimonials`). Não há `'unsafe-inline'`. Script inline, imagem remota, iframe (YouTube, mapa), analytics ou `fetch` externo serão bloqueados até essa política ser ajustada.
- A produção não passa pelo Netlify; o `netlify.toml` é herança.
- `docs/security-audit-2026-10-24.md` e `docs/runtime-upgrade.md` guardam o histórico de cada publicação, as evidências e os scripts de rollback. Os commits citam as tarefas do ERP Apex (PRJ-xxxxxx, projeto PRO-000019).
