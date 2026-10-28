# Auditoria SEO, descoberta por IA e pré-renderização — Futuristas de la Radio

Data: 28/10/2026. Escopo: SEO técnico e de conteúdo, descoberta por buscadores
e assistentes de IA, pré-renderização estática das rotas, arquivos para robôs,
dados estruturados e vhost candidato. Branch `worktree-agent-aa69bc165888beb52`,
integrado com `integracao/site-profissional-20261028` (Legal + Desempenho, 4144af9).

**Resultado:** cada rota pública agora é servida com HTML completo (head de SEO
e conteúdo no body), há 404 real, sitemap, robots, llms.txt e security.txt, e o
JSON-LD só usa dados publicados. Tudo validado no navegador com a CSP de
produção: 19 rotas × 2 viewports, zero violação, zero erro de console, toda rota
hidratada. **Nada foi publicado**: sem push, deploy, dist vivo nem
`/root/apexvilla/deploy`. Evidências em
`/root/audit-artifacts/futuristas-auditoria-20261028/seo/`.

## 1. Linha de base

| Fonte | Valor (antes) |
| --- | --- |
| Search Console, 26/07–27/10/2026 | 10 cliques, 890 impressões, CTR 1,1 %, posição média 19,9 (página 2); máx. ~45 impressões e 3 cliques/dia |
| PageSpeed (home, mobile) | SEO 92 ("robots.txt no es válido — 19 errores"); Navegación agéntica 1/4 (llms.txt, ai-catalog.json, árvore de acessibilidade) |
| `curl` em toda rota (GET normal) | o mesmo HTML de 882 bytes com `<div id="root"></div>` vazio, título genérico, sem description, canonical, OG nem JSON-LD |

Captura completa: `seo/antes/` (corpo e headers de cada caminho).

## 2. Achados com evidência

| ID | Achado | Evidência | Situação |
| --- | --- | --- | --- |
| S01 | Toda rota servia o mesmo shell vazio. Robôs que não executam JS (GPTBot, ClaudeBot, PerplexityBot) e prévias de WhatsApp/Facebook viam página em branco; título/meta/JSON-LD só existiam após o JS (`SEO.tsx` em `useEffect`). | `seo/antes/body_*.txt`: 882 bytes iguais para `/`, `/cursos/…`, `/blog/…` | Corrigido (pré-renderização) |
| S02 | `/sitemap.xml`, `/llms.txt`, `/.well-known/security.txt`, `/.well-known/ai-catalog.json` respondiam 200 com o HTML do SPA. É a causa de "ai-catalog.json no es válido" e de arquivos "inválidos" para robôs. | `seo/antes/` | Corrigido (arquivos reais + 404 real no vhost candidato) |
| S03 | `/robots.txt` hoje é o **robots gerenciado do Cloudflare**: `Content-Signal: search=yes,ai-train=no,use=reference` e `Disallow: /` para GPTBot, ClaudeBot, Claude-Web, anthropic-ai, Google-Extended, Applebot-Extended, CCBot, Amazonbot e outros. A origem não tinha robots.txt. `Content-Signal` não é diretiva aceita pelo Lighthouse. | `seo/antes/body__robots.txt.txt`, header `server: cloudflare` | Origem corrigida; **painel do Cloudflare depende do dono** (§9) |
| S04 | Soft 404: qualquer caminho renderizava a Homepage com 200. | `curl /pagina-que-no-existe` → 200 | Corrigido (404 no cliente e no vhost candidato) |
| S05 | `https://www.futuristasdelaradio.com/` → 404 `text/plain` do Traefik (sem router para www). | `curl -I` | Borda/dono (§9) |
| S06 | FAQPage no JSON-LD sem FAQ visível, com respostas que afirmavam docentes UCV/LUZ e sedes em 5 cidades. | `pages/Homepage.tsx` antigo | Corrigido (FAQ visível, fonte única, só fatos publicados) |
| S07 | JSON-LD com dados não confirmados ou errados: endereço "Urbanización La Campiña, cabina…", CEP 1050, coordenadas 10.4910/-66.8794, "más de 21 años", Course com preço padrão 85 e "8 Weeks"/"PT40H" fixos para todos os cursos, og:image `/logo-share.png` (404). | `components/SEO.tsx` antigo; `curl /logo-share.png` → 404 | Corrigido |
| S08 | Títulos "X \| Futuristas de la Radio - Academia Premium" (60–90 caracteres, truncados); meta keywords em excesso; descrições acima de 155 caracteres e citando cidades não confirmadas. | código antigo | Corrigido (§4) |
| S09 | H1 da home sem espaço no texto ("Locución\"Futuristas…") e títulos animados letra a letra sem espaço entre palavras ("NuestraOferta"). | HTML pré-renderizado inicial | Corrigido com espaço real invisível no layout (`Hero.tsx`, `TextReveal.tsx`) |
| S10 | Pensum e resultados do curso só existiam no DOM ao clicar na aba. | `CourseDetail.tsx` antigo | Corrigido (abas no HTML, inativas com `hidden`) |
| S11 | Links internos fracos: curso não linkava artigos; "Volver a Cursos" levava a `/`, não a `/#courses`. | código antigo | Corrigido (§5) |
| S12 | Router: `/#seccion` virava um caminho desconhecido e só funcionava porque o fallback era a Homepage (remontava a página); acesso a `window` no render. | `Router.tsx` antigo | Corrigido |
| S13 | No desktop, o logo da barra fixa cobria a primeira linha das páginas internas (o antigo "Volver a…" ficava embaixo do logo e não recebia clique). | screenshot do e2e; Playwright "element intercepts pointer events" | Corrigido (`md:pt-36` nas páginas internas e na `LegalLayout`) |
| S14 | Expectativa de "resultado rico": o Google **descontinuou o rich result Course Info** (jun/2025) e limita FAQ rich results a sites governamentais/saúde (2023). | [Google Search Central, 12/06/2025](https://developers.google.com/search/blog/2025/06/simplifying-search-results) | Markup mantido (entendimento por Google/Bing/IA, breadcrumbs, site name, logo); sem promessa de estrelas ou FAQ na SERP |

## 3. O que foi implementado

- **Pré-renderização** (`scripts/build.mjs`, `scripts/prerender.mjs`, `entry-server.tsx`): build do cliente, build SSR em `node_modules/.cache` e um HTML por rota do registro `lib/routes.ts` (home, 5 cursos, blog, 6 artigos, 3 páginas legais) + `404.html` (noindex). Rotas novas: `<Route>` no `App.tsx` + entrada em `lib/routes.ts`.
- **CSP sem `'unsafe-inline'`**: o React emite `style="…"` no SSR (framer-motion e estilos fixos). O pré-render troca cada um por `data-ss="…"` e gera `assets/prerender-<hash>.css` com `[data-ss="…"]{…!important}`. Antes de hidratar, `lib/prerender-styles.ts` devolve cada valor ao elemento via CSSOM (`el.style.cssText`, permitido) e remove o atributo. O e2e mede o estilo calculado de todos esses elementos imediatamente antes e depois da troca: **0 diferenças** em todas as rotas. Sem JS, uma folha em `<noscript>` revela o que nasce invisível.
- **Hidratação**: `index.tsx` hidrata quando `data-route` do HTML bate com a rota do caminho; senão renderiza do zero (cobre o vhost antigo devolvendo a home para caminhos desconhecidos). O e2e confirma que os nós pré-renderizados são reaproveitados (19/19 rotas).
- **Imagens**: o React 19 abre o HTML com `<link rel="preload" as="image">` para toda imagem não lazy (~6 MB na home na época dos PNG). O pré-render remove esses preloads e só sobe para o `<head>` os de `fetchPriority="high"` (herói, capa do artigo).
- **Router** (`components/Router.tsx`): prop `initialPath` (sem `window` no servidor), caminho normalizado (sem query/hash/barra final, com `replaceState`), rolagem para a âncora depois da navegação, Ctrl/Cmd+clique abre nova aba. 404 no cliente (`pages/NotFound.tsx`), usada também para slug inexistente.
- **Head** (`lib/head.ts` + `components/SEO.tsx`, API `<SEO title description canonicalUrl />` mantida): title com nome do site quando cabe em 65 caracteres, description, robots (`max-image-preview:large`), canonical absoluta sem barra final (raiz `https://futuristasdelaradio.com/`), OG com `og:locale es_VE` e `og:site_name`, `og:image /og-image.jpg` 1200×630, Twitter `summary_large_image`, `article:*` nos artigos e um único JSON-LD em `@graph`. O mesmo código gera o head no SSR e na navegação SPA.
- **Dados estruturados** (só dados publicados): EducationalOrganization (nome, logo `/icon-512.png`, e-mail, telefone, La Campiña/Caracas, Instagram), Person do diretor (nome, título e função exibidos), WebSite, WebPage, BreadcrumbList (igual ao breadcrumb visível), Course por curso (pensum, resultados, carga horária, modalidades, `offers` com o preço de `data.ts`), ItemList dos cursos, Blog e BlogPosting (autor e data visíveis; `dateModified` só com revisão real), FAQPage na home. Sem `aggregateRating`, `Review`, `geo`, CEP ou ano de fundação (o teste falha se voltarem).
- **FAQ com fonte única** (`lib/faq.ts`): 10 perguntas exibidas em "Preguntas Frecuentes" do `CommentsSection` (layout do Legal) e as mesmas no FAQPage. Respostas só com `data.ts`, rodapé, "¿Para quién?", texto de pagamento da página de curso e páginas legais.
- **Páginas**: breadcrumbs visíveis (curso, blog, artigo, legais); data em espanhol com `<time datetime>`; "Próximo inicio — Consultar próximas fechas" (WhatsApp com o curso na mensagem; sem vagas inventadas); "Artículos Relacionados del Blog" no curso; link do artigo para o curso relacionado no texto e no quadro final; textos de link únicos para leitores de tela ("Leer Más" + nome do artigo em `sr-only`); hierarquia h1→h2→h3 sem mudar o visual.
- **Arquivos para robôs** (gerados no build): `robots.txt` (permite tudo; grupos explícitos para GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Applebot-Extended, Bingbot, Googlebot; `Sitemap:`), `sitemap.xml` (16 URLs, `lastmod` pela data do artigo ou do último commit dos arquivos-fonte, `image:image` com imagens dos cursos/artigos, sem fotos de pessoas), `llms.txt` (formato llmstxt.org: H1, resumo em blockquote, seções H2 com `- [título](url): descrição`, seção `Optional`), `llms-full.txt` (pensum, FAQ e artigos completos) e `.well-known/security.txt` (RFC 9116, `Expires` = build + 1 ano). O llms.txt é **complemento**: nenhum buscador ou assistente garante que o lê.
- **ai-catalog.json: não publicado, de propósito.** O Lighthouse 13.5 valida o manifesto pelo ARD v0.91, que é "Proposal", mudou o caminho para `/.well-known/ard.json` em 26/08/2026 e diverge da especificação AI Catalog. O manifesto descreve recursos chamáveis por agentes (MCP, A2A, APIs), que este site não tem. Com 404 real em `/.well-known/` (vhost candidato) a auditoria fica "No aplicable" em vez de falhar. WebMCP aparece como "no aplicable" (sem formulários anotados): só registro.
- **Testes**: `tests/seo-output.test.cjs` (12 testes) e `npm run test:build` agora roda todos os `tests/*-output.test.cjs` (build, seo e assets do Desempenho). E2e em `tests/e2e/prerender-csp.e2e.cjs`.

## 4. Mapa de palavras-chave por página

Sem acesso a volumes (Keyword Planner) nem às consultas do Search Console; o
mapa parte da intenção de busca no mercado venezuelano (estudar locução,
certificado/número de locutor, oratória, podcast) e deve ser ajustado com a
exportação de Consultas/Páginas (§10). Uma palavra principal por página, sem
canibalização: a home disputa a **instituição**, os cursos o **produto**, o blog
as **perguntas**.

| Página | Principal | Secundárias | Title (caracteres) | Description |
| --- | --- | --- | --- | --- |
| `/` | academia de locución en Caracas | escuela de locución Venezuela, cursos de locución y oratoria, formación de locutores | Academia de Locución en Caracas \| Futuristas de la Radio (56) | 152 |
| `/cursos/locucion-profesional` | curso de locución profesional | curso de locución Caracas, locución comercial, voz comercial | Curso de Locución Profesional en Caracas \| … (65) | 150 |
| `/cursos/oratoria` | curso de oratoria | hablar en público, miedo escénico, comunicación efectiva | Curso de Oratoria y Hablar en Público \| … (62) | 149 |
| `/cursos/produccion-radial` | curso de producción radial | periodismo radial, guion de radio, cabina | Curso de Producción Radial y Periodismo \| … (64) | 157 |
| `/cursos/podcast` | curso de podcast | crear un podcast, edición de audio, Spotify | Curso de Podcast: Graba, Edita y Publica \| … (65) | 159 |
| `/cursos/comunicacion-digital` | curso de comunicación digital | hablar frente a la cámara, marca personal, contenido para redes | Curso de Comunicación Digital y Redes \| … (62) | 156 |
| `/blog` | blog de locución | consejos de locución, ejercicios de dicción | Blog de Locución, Oratoria y Podcast \| … (61) | 152 |
| `/blog/como-ser-locutor-profesional-en-venezuela` | cómo ser locutor en Venezuela | requisitos, certificado de locutor | Cómo Ser Locutor Profesional en Venezuela: Guía Completa (56) | 145 |
| `/blog/tecnicas-de-locucion-comercial-y-publicitaria` | técnicas de locución comercial | locución publicitaria, spots | (título do artigo, 64) | 157 |
| `/blog/como-mejorar-la-voz-y-la-diccion` | cómo mejorar la dicción | ejercicios de voz, vocalización | (título do artigo, 62) | 147 |
| `/blog/comunicacion-efectiva-y-hablar-en-publico` | cómo hablar en público | miedo escénico, lenguaje corporal | Cómo Hablar en Público con Elocuencia y Sin Miedo (49) | 139 |
| `/blog/como-crear-un-podcast-profesional-desde-cero` | cómo crear un podcast | equipos, edición, distribución | (título do artigo, 55) | 143 |
| `/blog/la-revolucion-de-la-radio-digital-y-streaming` | radio digital y streaming | radio por internet, locutor 360 | Radio Digital y Streaming en América Latina: Oportunidades (58) | 151 |
| legais (3) | — (institucional) | — | Política de Privacidad / de Cookies / Términos y Condiciones \| … | 149–153 |

Títulos e descrições dos cursos/artigos ficam em `data.ts` (`seoTitle`,
`seoDescription`); os H1 visíveis não mudaram, exceto o do blog ("El Blog de
Locución de los Futuristas de la Radio").

## 5. Antes e depois (o que um robô sem JavaScript recebe)

| Rota | Antes (produção) | Depois (build deste branch) |
| --- | --- | --- |
| `/` | 200, 882 B, title genérico, 0 palavras | 200, title/description/canonical/OG/JSON-LD próprios, H1 "Academia de Locución "Futuristas de la Radio"", 2091 palavras |
| `/cursos/locucion-profesional` | 200, o mesmo shell | 200 direto (sem 301 no vhost candidato), Course + BreadcrumbList, ~620 palavras com pensum e resultados |
| `/blog/como-ser-locutor-…` | 200, o mesmo shell | 200, BlogPosting com autor/data visíveis, ~850 palavras |
| `/pagina-que-no-existe` | 200 com a home | **404** com página "Página No Encontrada" `noindex` |
| `/sitemap.xml`, `/llms.txt` | 200 com HTML do SPA | 200 `text/xml` / `text/plain` reais |
| `/.well-known/ai-catalog.json`, `/nao-existe.json` | 200 com HTML do SPA | **404 simples** (sem o HTML do site) |

Tabela completa por página: `seo/depois-head-por-pagina.txt`. Sondas HTTP:
`seo/vhost/sonda-candidato.txt` e `seo/vhost/sonda-vhost-atual-com-dist-novo.txt`.

## 6. Validação

| Verificação | Resultado |
| --- | --- |
| `npx --no-install tsc --noEmit` | ok |
| `npm run test:security` | 6/6 |
| `node scripts/build.mjs --outDir …/seo/dist` | 16 páginas + 404, 30 regras de estilo |
| `SECURITY_DIST=…/seo/dist npm run test:build` (build + seo + assets) | 19/19 |
| e2e com CSP de produção (`seo/e2e/saida-csp.txt`) | desktop e mobile: 19/19 rotas 200/404 esperados, 19/19 hidratadas, troca de estilos sem diferença, 0 violação de CSP, 0 erro/aviso de console, 0 pageerror, 9/9 fluxos |
| e2e com CSP + `require-trusted-types-for 'script'; trusted-types futuristas-jsonld` (`seo/e2e/trusted-types/`) | idem, 0 violação |
| Vhost candidato em nginx 1.30.6 descartável | ver §7 |

Fluxos do e2e: aviso de cookies aparece só depois da hidratação e a escolha
persiste após recarregar; home → blog → artigo pela navegação SPA (title,
canonical e JSON-LD atualizam) e botão voltar; `/#courses` vindo de um artigo e
do breadcrumb; `/#community` direto na URL; abas do curso; FAQ visível igual ao
FAQPage; 404 → "Volver al Inicio" (robots volta a `index`); `/blog/` normalizado
para `/blog`. Screenshots antes do JS e depois da hidratação em `seo/e2e/`.

## 7. Vhost candidato (`docs/auditoria-2026-10-28/vhost-prerender.candidate.patch`)

Aplica com `patch -p1 -d /root/apexvilla/deploy/futuristas-radio < …` (testado
numa cópia do arquivo vivo). Mudanças:

- `try_files $uri $uri/index.html =404`: `/cursos/x` serve `cursos/x/index.html` com **200 direto**. O vhost atual faria 301 para `/cursos/x/`, cuja canonical aponta de volta para `/cursos/x` (sinais conflitantes).
- `Cache-Control: no-cache, must-revalidate` também para o HTML servido sem extensão e para robots/sitemap/llms.
- 404 real: `error_page 404 /404.html` para rotas sem extensão; para caminhos com extensão (`.txt`, `.json`, `.xml`, `.png`…) e `/.well-known/`, 404 simples do nginx (`map $request_uri`).
- URL com barra final → 301 para a forma canônica (relativo, `absolute_redirect off`).

Prova (container `nginx:1.30.6-alpine`, dist e conf somente leitura, porta em
127.0.0.1): todas as rotas 200 sem 301; `/cursos`, slugs inexistentes e
`/a/b/c` → 404 com a página do site; `/.well-known/ai-catalog.json`, `ard.json`,
`/nao-existe.{txt,json,xml,png}` e `/assets/nao-existe.js` → 404 simples;
dotfiles 403. Com o **vhost atual** e o dist novo, toda rota interna recebe 301
para a versão com barra: por isso **o dist e o vhost devem ir juntos**, primeiro
o dist e logo em seguida o vhost (`nginx -t` e reload). Os containers de ensaio
foram removidos ao fim.

## 8. Headers da borda (recomendação, nada aplicado)

No middleware `futuristas-radio-security-headers` do Traefik:

```yaml
stsSeconds: 63072000
stsIncludeSubdomains: true
stsPreload: true          # só depois de www e todos os subdomínios em HTTPS; preload é difícil de desfazer
customResponseHeaders:
  Cross-Origin-Opener-Policy: "same-origin"
contentSecurityPolicy: "<CSP atual>; require-trusted-types-for 'script'; trusted-types futuristas-jsonld"
```

- **COOP `same-origin`**: os links externos já usam `target="_blank" rel="noopener"`; nada depende de `window.opener`.
- **Trusted Types**: testado neste build sem violação. O único ponto que escreve texto em `<script>` é a atualização do JSON-LD na navegação SPA, que passa pela política `futuristas-jsonld` (`components/SEO.tsx`). Repetir o e2e com `E2E_TRUSTED_TYPES=1` depois de cada mudança que use `innerHTML`, `eval` ou scripts dinâmicos.

## 9. Pendências fora deste repositório

| Item | Quem | Ação sugerida |
| --- | --- | --- |
| Robots gerenciado e bloqueio de bots de IA no Cloudflare | Dono (painel Cloudflare) | Desligar "Manage your robots.txt"/"Block AI bots" se quiser aparecer em ChatGPT, Claude, Perplexity e Gemini. Com ele ligado, o Cloudflare prefixa `Disallow: /` para esses robôs e `Content-Signal`, que o Lighthouse marca como inválido. |
| `www` → apex | Borda (Traefik) | Router para `Host(\`www.futuristasdelaradio.com\`)` com middleware `redirectRegex` `^https?://www\.futuristasdelaradio\.com/(.*)` → `https://futuristasdelaradio.com/${1}`, `permanent: true` (DNS já responde). |
| Deploy do dist + vhost | Dono autoriza; quem publica | `node scripts/build.mjs --outDir <dir>`, `SECURITY_DIST=<dir> npm run test:build`, troca em fases do dist, depois o patch do vhost. O `CLAUDE.md`/README ainda citam `vite build`: atualizar no merge. |
| Search Console e Business Profile | Dono | §10 |
| Depoimentos reais com autorização | Dono | Ajudam SEO e conversão; hoje não há (os nomes e frases foram retirados). Com autorização por escrito, entram em `testimonials` e, se houver muitas avaliações reais em plataforma de terceiros, podem virar markup. |
| Imagens sociais por curso | Assets (opcional) | Hoje todas as páginas usam `/og-image.jpg`. |

## 10. Plano para melhorar as métricas do Search Console

Este deploy resolve o que mantém o site na página 2 por motivo técnico:
conteúdo indexável por rota, título e descrição escritos para CTR (palavra-chave
no início, benefício concreto, sem truncar), uma palavra principal por página,
links internos entre blog e cursos, dados estruturados coerentes e 404 real.

Depois da publicação, o dono:

1. **Sitemap**: em Search Console → Sitemaps, enviar `https://futuristasdelaradio.com/sitemap.xml`.
2. **Indexação**: Inspeção de URL → "Solicitar indexação" para `/`, os 5 cursos e `/blog` (o limite diário é baixo; os artigos podem esperar o sitemap).
3. **Google Business Profile** (busca local "academia de locución Caracas"): criar ou otimizar o perfil com nome exato, categoria "Escuela de locución"/"Centro de formación", área de atendimento Caracas, telefone/WhatsApp, link para o site, fotos reais da cabina e horários; pedir avaliações a alunos reais. Só publicar o endereço completo se o dono quiser receber visitas.
4. **Exportar** as abas Consultas e Páginas (últimos 3 meses) para ajustarmos títulos e textos aos termos reais.
5. **Acompanhar** (metas de trabalho, não promessa):

| Prazo | Meta |
| --- | --- |
| 4 semanas | 16 URLs "Página indexada"; impressões/mês ≥ 1,5× a média da linha de base (~300/mês); CTR ≥ 2 %; posição média ≤ 15 |
| 8 semanas | impressões/mês ≥ 2×; ≥ 15 cliques/mês (linha de base ~3); termos "academia/curso de locución Caracas" na página 1 |

Se a meta de 4 semanas não vier, revisar com a exportação de Consultas antes de mexer em conteúdo.

## 11. Afirmações que o dono precisa confirmar

Ficaram fora do JSON-LD, do llms.txt e das respostas do FAQ até confirmação.
Linhas do branch integrado (podem mudar com o agente de UI).

| Afirmação | Onde aparece |
| --- | --- |
| "Más de 21 años" / "21+" / "más de dos décadas" | `components/About.tsx:28,34,123`; `components/Footer.tsx:55`; `data.ts:338` (artigo) |
| "1000+ Egresados Exitosos" e alunos por curso (1540, 980, 620, 1250, 850 — somam 5240) | `components/About.tsx:140`; `data.ts:13,62,109,156,202`; `components/Courses.tsx:100`; `pages/CourseDetail.tsx:308` |
| Notas 5.0/4.9/4.8 dos cursos e "Más Solicitado" | `data.ts:12,61,108,155,201`; `components/Courses.tsx:72` |
| Docentes/certificação UCV e LUZ; diretor "egresado y certificado" por UCV, LUZ, México e Ecuador | `components/Benefits.tsx:9`; `components/Director.tsx:64`; `data.ts:26,313,318,338` |
| Credenciais do diretor (Magíster en Teología, Conferencista Internacional) | `components/Director.tsx:73,77` |
| "Más de 20 años de experiencia" dos docentes; micrófonos Shure e Røde | `components/Benefits.tsx:10,15` |
| Sedes em Valencia, Maracay, Barquisimeto e Maracaibo | `components/Benefits.tsx:30`; `components/Footer.tsx:79`; `data.ts:280,291,306,338,393,483,557` |
| Endereço completo e coordenadas (o schema antigo tinha "Urbanización La Campiña…", CEP 1050, 10.4910/-66.8794) | removidos; o site mostra só "La Campiña, Caracas" |
| Preços 95/75/80/85/70 USD ("referenciales" nas páginas legais) | `data.ts:14,63,110,157,203` |
| "Certificación Profesional Avalada" (avalada por quem?) e "validez curricular internacional" | `data.ts:19`; `components/Benefits.tsx:35` |
| "Bolsa de trabajo y castings" | `components/Benefits.tsx:24,25`; `data.ts:28,320` |
| Promoção "Descuento de Temporada" e "cuotas semanales sin intereses"; "Oferta Única de Temporada" | `data.ts:15`; `pages/CourseDetail.tsx:337-338`; `components/Courses.tsx:65` |
| "Garantía de aprendizaje real", "Resultados Académicos Garantizados" | `pages/CourseDetail.tsx:133,363` |
| "La Academia de Comunicación Más Prestigiosa de Venezuela" | `components/Benefits.tsx:57` |
| "En línea ahora" fixo na seção do diretor | `components/Director.tsx:136` |
| Depoimentos e fotos de graduados (nomes, frases, cargos, datas) — o dono já decidiu trocar por galeria sem nomes | `data.ts:241-297` (agente de UI) |
| Perfis sociais: Instagram `futuristasdelaradio` (confirmado); Facebook em três grafias, todas `FuturistasDeLaRadio` sem distinção de maiúsculas — confirmar que existe antes de entrar no `sameAs` | `components/Hero.tsx:95`; `components/Footer.tsx:119`; Instagram em `Hero.tsx:81` e `Footer.tsx:105` |

## 12. Checklist de site profissional

| Item | Estado | Quem resolve |
| --- | --- | --- |
| Sitemap XML (com imagens) | Pronto no build | Este repo; envio no GSC: dono |
| robots.txt | Pronto na origem; Cloudflare sobrepõe | Este repo / dono (Cloudflare) |
| llms.txt e llms-full.txt | Pronto | Este repo |
| security.txt (RFC 9116) | Pronto; o dono pode trocar o contato pelo da equipe técnica | Este repo |
| Favicon, ícones, manifest | Pronto | Agente Desempenho/Assets |
| Open Graph / Twitter (og:image 1200×630, es_VE) | Pronto | Este repo + Assets |
| Dados estruturados | Pronto, só dados publicados | Este repo |
| Página 404 real | Pronto no build; status 404 depende do vhost candidato | Este repo + borda |
| Páginas legais | Pronto | Agente Legal |
| Aviso de cookies | Pronto (aparece após a hidratação) | Agente Legal |
| HTTPS/HSTS | Ativo (1 ano, includeSubDomains); preload recomendado depois do www | Borda (Traefik) |
| CSP estrita | Ativa; build sem violação; Trusted Types testado | Borda (Traefik) |
| COOP | Recomendado (`same-origin`) | Borda (Traefik) |
| www → apex | Pendente (404 hoje) | Borda (Traefik) |
| Google Search Console | Verificado; falta enviar sitemap | Dono |
| Google Business Profile | Pendente | Dono |
| Desempenho | Imagens WebP, fontes locais; o pré-render põe o texto do H1 no HTML (elemento LCP) | Agente Desempenho + UI (tirar o fade do H1) |
| Acessibilidade | Breadcrumbs com `aria-current`, abas com roles, textos de link únicos; árvore de acessibilidade geral | Agente de UI |
| Depoimentos reais autorizados | Pendente | Dono |

## 13. Como rodar

```sh
npm ci --ignore-scripts --no-audit --no-fund
npx --no-install tsc --noEmit
npm run test:security
node scripts/build.mjs --outDir /caminho/fora/do/dist      # ou BUILD_OUT_DIR=…
SECURITY_DIST=/caminho/fora/do/dist npm run test:build     # build + seo + assets
# e2e (Playwright de /root/apex-erp/frontend; servidor local com o dist, ex. nginx com o vhost candidato):
E2E_ORIGIN=http://127.0.0.1:3201 E2E_OUT=/tmp/e2e E2E_FONT_STUB=<woff2> npm run test:e2e
E2E_TRUSTED_TYPES=1 … npm run test:e2e
```

`npm run build` sem `--outDir` recusa escrever no `dist/` vivo; só com
`ALLOW_LIVE_DIST=1` e autorização do dono. O `lastmod` do sitemap usa o último
commit dos arquivos-fonte: gere o build de um checkout commitado. O rodapé
imprime o ano do build: refazer o build após a virada do ano.

## 14. Notas para o merge

- O commit de merge `7d27740` deixou `components/CommentsSection.tsx` e `pages/Homepage.tsx` na versão anterior; `03f40a6` os completa exatamente como resultam da integração, sem reescrever histórico. O estado correto é a ponta do branch.
- `LegalLayout.tsx` (Legal) recebeu breadcrumbs e `md:pt-36`; `CommentsSection.tsx` (Legal) passou a importar `lib/faq.ts`; `Hero.tsx` e `TextReveal.tsx` (UI) receberam só um espaço de texto invisível no layout.
- Se o agente de UI substituir `initialGraduates`, nada aqui depende dele; o sitemap exclui fotos cujo arquivo começa com `graduad`.
