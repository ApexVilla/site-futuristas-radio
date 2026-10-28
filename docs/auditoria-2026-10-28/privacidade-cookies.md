# Privacidade, cookies e honestidade dos formulários — auditoria de 28/10/2026

Escopo: conformidade legal (privacidade, cookies e termos) e honestidade dos formulários do site
futuristasdelaradio.com. Este trabalho foi feito em paralelo aos agentes de SEO, Assets e UI.

Evidências em `/root/audit-artifacts/futuristas-auditoria-20261028/legal/`:

| Arquivo | Conteúdo |
|---|---|
| `producao-linha-de-base.json` | Cookies, storage, `Set-Cookie` e origens de terceiros na produção, após navegar por 4 páginas |
| `validacao-navegador.json` | 75 checagens no navegador (desktop 1440, mobile 390/360 e reduced-motion), console, erros e violações de CSP |
| `storage-desktop.json` | Cookies e storage após o fluxo completo no build novo |
| `ssr-smoke.json` | `renderToString` das 4 rotas sem `window`, `document` ou `localStorage` |
| `screenshots/` | Banner, painel, formulário, rodapé e páginas legais, em 1440, 390 e 360 px |
| `scripts/` | Servidor HTTPS com a CSP de produção e os scripts de validação, para reproduzir |
| `dist/` | Build desta branch, gerado fora do `dist/` de produção |

## 1. Mapa de dados

### 1.1 Produção atual (antes desta entrega)

Medido no navegador em 28/10/2026, nas páginas `/`, `/cursos/locucion-profesional`, `/blog` e um artigo:

- **Cookies:** nenhum. Também não houve nenhum cabeçalho `Set-Cookie`, nem da origem nem do Cloudflare.
- **localStorage / sessionStorage:** vazios. O código não usa `localStorage`, `sessionStorage`, `document.cookie`, `fetch`, `XMLHttpRequest`, `sendBeacon` nem IndexedDB.
- **Terceiros carregados automaticamente:** somente o Google Fonts. São o CSS de `fonts.googleapis.com` e as fontes de `fonts.gstatic.com`, e cada visita envia ao Google o IP, o user agent e o referer.
- **Terceiro sob condição:** `api.dicebear.com`. Ele só é chamado quando a foto de um depoimento falha (`onError` em `Testimonials.tsx`), e a URL leva o nome do egresso.
- **Links de saída** (dados só fluem se a pessoa clicar):
  - `wa.me` (WhatsApp/Meta) em Navbar (2), Hero, FloatingWhatsApp, Director, CourseDetail, CourseModal, BlogPost e agora no formulário;
  - `instagram.com` e `facebook.com` em Hero, Footer e Director.
- **Cabeçalhos de borda:** `Referrer-Policy: strict-origin-when-cross-origin`, ou seja, um clique de saída leva só a origem. A `Permissions-Policy` bloqueia câmera, microfone e geolocalização.

### 1.2 Borda e servidor (logs técnicos)

| Camada | O que registra | Fonte |
|---|---|---|
| **Cloudflare** (CDN/proxy) | Vê toda requisição: IP real do visitante, URL, user agent, referer. Envia `NEL`/`Report-To` para `a.nel.cloudflare.com` com `success_fraction: 0.0`: o navegador só reporta **falhas** de rede ao Cloudflare. Pode criar cookies técnicos (`__cf_bm`, `cf_clearance`) se houver Bot Fight Mode ou desafio; nenhum foi observado. | Cabeçalhos `server: cloudflare`, `cf-ray`, `nel`, `report-to` |
| **Traefik** (`apex-traefik`) | **Sem access log**: não há `--accesslog` em `/root/apex-erp/deploy/edge/docker-compose.edge.yml`, só `--log.level=INFO`. | Configuração |
| **Nginx** (`futuristas-radio-web`) | O `access_log` padrão da imagem oficial (formato `main`: `$remote_addr`, data, requisição, status, referer, user agent e `$http_x_forwarded_for`) vai para o stdout, ou seja, para os `docker logs`. O vhost desliga o log em `/assets/` e em imagens, então só HTML e rotas SPA são registrados. Como o Traefik não confia em `X-Forwarded-For` externo, o IP registrado deve ser o da borda do Cloudflare, e não o do visitante. **Não confirmado** (ver abaixo). | `/root/apexvilla/deploy/futuristas-radio/nginx/default.conf` |

O sistema de permissões recusou a inspeção do driver de log e dos logs do container. Por isso, a retenção dos logs (rotação do `json-file`) e o IP de fato registrado **não foram verificados**. A política fala de forma genérica em "registros técnicos que podem incluir o IP, por tempo limitado", o que vale em qualquer caso.

### 1.3 Depois desta entrega (build `legal/dist`)

- **Armazenamento:** uma única chave em `localStorage`, `futuristas-cookie-consent`, com `{version, date, choices:{necessary, analytics, marketing}}`. Ela só é gravada quando a pessoa escolhe. sessionStorage continua vazio e não há cookies. Evidência: `storage-desktop.json`.
- **Formulário:** não grava nem envia nada pelo site. Ele monta a URL `wa.me/584121110878?text=…` e só a abre no clique.
- **Terceiros:** no build desta branch continuam apenas as Google Fonts, porque o `index.html` é do agente de Assets. Depois das entregas de Assets (fontes locais) e UI (fim do dicebear), **nenhum terceiro será carregado automaticamente**. É esse estado final que as políticas descrevem.

## 2. Achados

| # | Severidade | Achado | Tratamento |
|---|---|---|---|
| A1 | Alta | **Formulário de comentários enganoso.** O texto prometia "Déjanos tu mensaje en tiempo real y te responderemos al instante". O "Enviar" só incluía o comentário numa lista em memória (`useState`): o visitante achava que tinha enviado, nada chegava à academia e tudo sumia ao recarregar. | Corrigido: o formulário abre o WhatsApp oficial (seção 3.1) |
| A2 | Alta | **Comentários fictícios exibidos como reais.** "Comentarios Recientes (2)" mostrava dois nomes inventados, com a data sempre igual ao dia da visita. | Corrigido: viraram perguntas frequentes da academia (seção 3.2) |
| A3 | Média | **Função de admin exposta.** O botão público "Registrar Graduado" abria um formulário de demonstração ("Funcionalidad limitada en demo", upload desativado) que também só gravava em memória. | Removido (seção 3.3) |
| A4 | Média | Não havia política de privacidade, de cookies nem termos, nem canal para exercer direitos sobre dados. | 3 páginas criadas (seção 3.4) |
| A5 | Média | **Texto digitado invisível.** Os campos herdavam `text-white` do wrapper do `App` sobre fundo branco: o visitante não via o que digitava. Medido na produção: `color` e `background` em `rgb(255,255,255)` (`screenshots/producao-form-texto-branco.png`). | Corrigido com `text-gray-900` nos campos |
| A6 | Média | Os `<label>` do formulário não estavam associados aos campos, e o filtro de graduados era um `<select>` sem label (apontado pelo Lighthouse). | Corrigido com `htmlFor`/`id` em todos os campos |
| A7 | Média | **Rolagem horizontal em 360 px na home**, causada pelo filtro de graduados (372 px). O viewport de layout ia a 373 px e a página toda encolhia. | Corrigido: `min-w-0`/`max-w-full`. Agora `innerWidth = scrollWidth = 360` |
| A8 | Baixa | `col-span-2` sem prefixo no grid de 1 coluna do formulário quebrava o layout no celular. | Trocado por `md:col-span-2` |
| A9 | Info | Google Fonts e o fallback do dicebear mandam dados a terceiros sem aviso. | Com os agentes de Assets e UI |
| A10 | Info | O link do Instagram do diretor (`Director.tsx`) carrega o parâmetro de rastreamento `?igsh=…` do Instagram. | Sugestão ao agente de UI: remover o parâmetro |
| A11 | Info | O texto do CTA do `CourseDetail` sai como "Estoy interesado en **el** Oratoria y Comunicación Efectiva" (gramática). Pela decisão do dono os CTAs ficaram iguais. Todos os CTAs de curso (CourseDetail e CourseModal) levam o nome do curso, conferido no navegador. | Mantido; registrado aqui |
| A12 | Info | `types-comments.ts` é um arquivo órfão sem uso. A interface `Comment` de `types.ts` também ficou sem uso. | Não removidos: `types.ts` é compartilhado |
| A13 | Info | O site não tem como confirmar se os depoimentos, fotos e nomes de egressos em `data.ts` têm autorização de uso de imagem (Constituição, art. 60, "propia imagen"). Também afirma notas "5.0", contagem de alunos, "validez curricular internacional", "Resultados Académicos Garantizados" e "Garantía de aprendizaje real". | Para o dono confirmar (seção 6) |

## 3. Decisões e o que foi feito

### 3.1 Formulário → WhatsApp (decisão do dono: captação via WhatsApp, sem backend)

`components/CommentForm.tsx` agora serve para dúvida, comentário, sugestão e **pedido de orientação**. O layout da seção é o mesmo, com uma linha extra no mesmo grid.

- **Campos:**
  - Nome (obrigatório);
  - Tipo (Duda / Pregunta, Comentario, Sugerencia; padrão "Duda");
  - Curso de interés (obrigatório): os 5 cursos de `data.ts` mais "Otro / no estoy seguro";
  - Modalidad (opcional): só as modalidades que `data.ts` publica (Presencial, Online, Semipresencial). A lista se restringe às do curso escolhido e a escolha é limpa se o curso mudar;
  - Mensaje: opcional em "Duda", porque um pedido de orientação só com o curso já basta. É obrigatório em comentário e sugestão.
- **Validação no navegador:** `noValidate` com validação própria. A mensagem de erro aparece **em texto** com ícone, junto de `aria-invalid` e `aria-describedby`, e o foco vai ao primeiro campo inválido. Todos os campos têm `<label for>` (conferido no navegador).
- **Envio:** `window.open(wa.me…, '_blank', 'noopener,noreferrer')`, feito no clique. Não existe `<form action>` porque a CSP `form-action 'self'` bloquearia o envio para o `wa.me`. Um link "pulsa aquí para continuar en WhatsApp" com a mesma URL cobre bloqueadores de pop-up.
- **Duplo clique:** uma trava por `ref` mais o botão desativado por 2,5 s com o texto "Abriendo WhatsApp…". No teste, dois cliques síncronos abriram o WhatsApp uma única vez.
- **Mensagem pronta para a equipe:**
  ```
  Hola, soy María Pérez. Me interesa el curso de Locución Profesional (modalidad online).
  Duda / Pregunta: ¿Cuándo empieza el próximo grupo?

  Enviado desde futuristasdelaradio.com
  ```
  Com "Otro": "Aún no sé qué curso elegir y me gustaría recibir orientación."
- **Transparência:** um texto ao lado do botão avisa que o envio abre o WhatsApp oficial (+58 412-111-08-78), que o site não guarda nem publica nada, e leva à Política de Privacidade. A frase "en tiempo real… al instante" em `pages/Homepage.tsx` virou "Escríbenos desde este formulario y te responderemos por WhatsApp."

### 3.2 Comentários fictícios → perguntas frequentes reais

O site não publica mensagens de visitantes, então uma lista de "comentários recentes" seria sempre falsa. `CommentList.tsx` manteve os mesmos cards, o grid de 2 colunas e o selo colorido, mas agora mostra 4 perguntas respondidas **só com fatos que o site já publica**:

- inscrições: datas e vagas são confirmadas por WhatsApp;
- sedes: as do rodapé;
- formas de pagamento: as do `CourseDetail`;
- "¿Se publica lo que escribo? No".

O título passou a ser "Preguntas Frecuentes (4)". Nenhum nome de pessoa é exibido.

### 3.3 "Registrar Graduado"

O botão e o formulário saíram do site público. A lista e o filtro continuam, e o filtro ganhou label e deixou de estourar a largura em 360 px. Para publicar um egresso, edita-se `initialGraduates` em `data.ts`. A entrada removida a pedido do dono não foi tocada.

### 3.4 Páginas legais

Rotas `/politica-de-privacidad`, `/politica-de-cookies` e `/terminos-y-condiciones`, todas com "Última actualización: 28 de octubre de 2026". Cada uma tem `<SEO title description canonicalUrl>` e um único H1. O layout comum fica em `components/LegalLayout.tsx` e reaproveita os padrões de `BlogPost`/`CourseDetail`:

- fundo `#121316` com brilhos vinotinto e dourado, selo "Información Legal", H1 e linha de data;
- tipografia dos artigos do blog;
- barra lateral com índice, links entre os documentos e um card de contato (e-mail e WhatsApp).

Conteúdo e cuidados:

- **Privacidad:**
  - responsável é a Academia «Futuristas de la Radio», sede central em La Campiña, Caracas (dado do rodapé), com e-mail e WhatsApp;
  - resumo;
  - dados tratados: logs técnicos, o formulário de orientação (nada é guardado; os dados só vão ao WhatsApp por ação do usuário), e-mail, inscrição e pagamento fora do site, a escolha de cookies e os egressos que aparecem no site;
  - bases do tratamento;
  - destinatários: VPS sem nome, Cloudflare, WhatsApp/Meta, Google/Gmail e autoridades;
  - transferências internacionais;
  - links externos e fontes locais;
  - conservação;
  - direitos;
  - menores ("sin límite de edad" aparece no site);
  - segurança;
  - alterações.
- **Base legal venezuelana:** cita só a **Constituição, arts. 28 e 60**, em paráfrase fiel (habeas data e proteção da honra, vida privada, intimidade, própria imagem, confidencialidade e reputação). Nenhuma lei especial de dados pessoais é citada, porque não há uma lei geral vigente.
- **Direitos para qualquer visitante:** acesso, retificação/atualização, eliminação, oposição e revogação do consentimento. O **RGPD** aparece com cautela: "puede reconocerte además" limitação, portabilidade e reclamação à autoridade do seu país.
- **Analytics futuro:** um aviso explícito diz que, se houver analytics, ele só carregará com consentimento.
- **Cookies:**
  - o que são;
  - o que o site usa: só `futuristas-cookie-consent`, num card com tipo, finalidade, duração e titular, e nenhuma cookie própria;
  - cookies técnicas do Cloudflare (`__cf_bm`, `cf_clearance`), possíveis em situações pontuais e não observadas em 28/10;
  - categorias e estado atual;
  - plataformas enlaçadas;
  - como gerenciar, com um botão "Configurar cookies" que abre o painel;
  - versionamento.
- **Términos:**
  - objeto;
  - cursos e preços orientativos (em USD, de referência), **a confirmar por WhatsApp**, sem oferta vinculante;
  - uso permitido;
  - propriedade intelectual;
  - blog educativo, que não substitui orientação profissional;
  - links externos;
  - disponibilidade e responsabilidade, com isenções "na medida em que a lei permitir" e ressalva dos direitos do consumidor;
  - remissão às políticas;
  - alterações;
  - lei venezuelana sem foro específico, com ressalva das normas imperativas do país de residência;
  - contato.

Nada foi inventado. Não há RIF, razão social, endereço completo, nome de responsável nem valores que o site já não mostre. O provedor da VPS não é nomeado.

### 3.5 Banner e painel de consentimento

O banner é `components/CookieConsent.tsx`. A lógica e a API ficam em `components/consent.ts`.

- **Necessidade legal:** hoje o banner **não é exigido por lei**, porque o único armazenamento é estritamente necessário. Ele foi feito a pedido do dono, por transparência e para deixar a base pronta. O texto diz isso com honestidade: "Este sitio no usa cookies de análisis ni de publicidad…".
- **Botões:** "Rechazar" e "Aceptar" têm o mesmo tamanho e a mesma visibilidade, sem padrão enganoso. "Configurar" abre um painel modal com:
  - **Necesarias:** sempre ativas, switch bloqueado;
  - **Analíticas** e **Marketing:** desligadas por padrão, com o selo "No se usan actualmente" e o texto "si la incorporamos, te volveremos a pedir permiso";
  - os botões "Rechazar todas", "Guardar selección" e "Aceptar todas".
- **Persistência:** `localStorage` com `version` (`CONSENT_VERSION = 1`), data ISO e as categorias. Se o registro for de outra versão, vier corrompido ou o storage estiver bloqueado, conta como "sem escolha" e o banner volta.
- **Reabrir:** pelo link "Configurar cookies" do rodapé e pelo botão da Política de Cookies (`openCookieSettings()`).
- **API para scripts futuros:** `hasConsent('analytics' | 'marketing' | 'necessary')`, `onConsentChange(cb)`, `readConsent()` e `openCookieSettings()`. Para incluir analytics no futuro:
  1. descrever a ferramenta nas políticas;
  2. subir `CONSENT_VERSION`, o que obriga a pedir o consentimento de novo;
  3. carregar a ferramenta só se `hasConsent('analytics')`;
  4. liberar a origem na CSP do Traefik.

  O procedimento está documentado no topo de `consent.ts`.
- **Acessibilidade:**
  - o banner é o primeiro elemento do DOM (o primeiro Tab chega nele), com `role="region"` e `aria-labelledby`/`aria-describedby`;
  - a ordem de foco é igual à ordem visual;
  - o painel tem `role="dialog"` e `aria-modal`, foco inicial no título, foco preso com Tab e Shift+Tab, **Esc** fecha e o foco volta a quem abriu;
  - os switches usam `role="switch"` e `aria-checked`;
  - um `aria-live` anuncia "Preferencias guardadas";
  - **Esc no banner** o esconde só nesta visita, **sem gravar escolha**: nenhuma decisão é registrada pelo usuário sem que ele a tome.
- **SSR e hidratação:** o componente renderiza `null` no servidor e no primeiro render do cliente, e só aparece depois do `useEffect`. O `ssr-smoke.json` mostra as 4 rotas renderizando sem `window`, `document` ou `localStorage`, e sem o banner no HTML.
- **Responsivo:**
  - no desktop, um card de 28rem fica no canto inferior esquerdo e não encosta no WhatsApp flutuante;
  - no celular, ocupa a largura com 12 px de margem e **cobre o botão do WhatsApp por inteiro**, sem sobreposição parcial (testado em 390 e 360). Some depois da escolha;
  - os alvos de toque têm pelo menos 42 px;
  - no painel, a barra de ações fica fixa no rodapé, sempre visível sem rolar no celular.
- **Movimento:** o banner entra com fade e um deslocamento de 24 px, na mesma curva do `Reveal`; o painel usa a mesma mola do `CourseModal`. Com `prefers-reduced-motion` só há fade curto, e o teste mediu `transform: none`.
- **Estilo:** só tokens que já existiam: `#1C1D21`/`#121316`, borda `#D4AF37/20`, `rounded-3xl`/`rounded-[2rem]`, botões `rounded-full` em maiúsculas com `tracking-wider`, selo vinotinto e dourado, Montserrat. Nenhuma cor, fonte ou layout existente foi mudado.

### 3.6 Footer

Na faixa inferior entraram "Política de Privacidad · Política de Cookies · Términos y Condiciones · Configurar cookies", em `text-xs text-gray-400` com hover dourado, como os demais links. Ficaram fora do `Reveal`, para estarem sempre visíveis, inclusive no HTML pré-renderizado.

## 4. Arquivos

| Arquivo | Situação |
|---|---|
| `components/consent.ts` | novo: API de consentimento |
| `components/CookieConsent.tsx` | novo: banner e painel |
| `components/legalInfo.ts` | novo: contatos, rotas legais e `buildWhatsAppUrl` |
| `components/LegalLayout.tsx` | novo: layout das páginas legais |
| `pages/PrivacyPolicy.tsx`, `pages/CookiePolicy.tsx`, `pages/TermsConditions.tsx` | novos |
| `components/CommentForm.tsx`, `CommentList.tsx`, `CommentsSection.tsx` | alterados (meus) |
| `components/Graduates.tsx` | alterado: formulário removido, label e largura do filtro |
| `components/Footer.tsx` | alterado: **só** a faixa de links legais (arquivo compartilhado) |
| `App.tsx` | alterado (**arquivo do agente de SEO**): 3 rotas e `<CookieConsent />` antes da `<Navbar />` |
| `pages/Homepage.tsx` | alterado (**compartilhado**): só a frase "en tiempo real… al instante" |

A branch foi criada a partir de `9653efd`, enquanto o `main` estava em `8df4a36`, sem o Tailwind compilado nem os testes. Antes de qualquer mudança ela foi avançada em fast-forward para `main` (`git merge --ff-only main`), já que não tinha commits próprios.

## 5. Validação

- `npx --no-install tsc --noEmit`: ok.
- `npm run test:security`: 6/6.
- Build fora do `dist`: `npx --no-install vite build --outDir /root/audit-artifacts/futuristas-auditoria-20261028/legal/dist --emptyOutDir`.
- `SECURITY_DIST=…/legal/dist npm run test:build`: 3/3.
- Navegador (Playwright/Chromium), servindo o dist em HTTPS com o **cabeçalho CSP de produção**: **75/75**, com **0 erros de console, 0 page errors e 0 violações de CSP**. A cobertura inclui:
  - o banner aparece, some após a escolha, persiste após reload e reabre pelo rodapé e pela política;
  - foco, Esc e Aceptar/Rechazar/Guardar;
  - páginas legais por link do rodapé e por URL direta, com H1 único e canonical;
  - URL e texto do WhatsApp, duplo clique, erros e labels;
  - graduados;
  - 390 e 360 px sem rolagem horizontal;
  - `prefers-reduced-motion`.

  As únicas origens externas no build desta branch são as Google Fonts (do agente de Assets).

## 6. Pendências para o dono confirmar ou completar

1. **Identificação do responsável:** razão social e RIF, se a academia for pessoa jurídica ou firma pessoal, e o domicílio completo. Hoje a política diz "Academia «Futuristas de la Radio», sede central en La Campiña, Caracas".
2. **E-mail oficial** para pedidos de privacidade: hoje é `futuristasdelaradio@gmail.com`. Confirmar também o **prazo de resposta de 30 dias** prometido na política.
3. **Retenção:** quanto tempo guardar os logs técnicos (sugestão: 30 dias; configurar `max-size`/`max-file` no log do container) e as conversas de WhatsApp de quem não se inscreveu.
4. **Autorização dos egressos:** nome, foto e depoimento publicados em `data.ts`. Confirmar o consentimento de uso de imagem.
5. **Menores:** o site diz "Sin límite de edad". Confirmar que inscrições de menores passam pelo representante, como a política descreve.
6. **Analytics:** quando houver ferramenta e ID, seguir o roteiro de `consent.ts` (versão, políticas, `hasConsent`, CSP).
7. **Cloudflare:** dizer se o Bot Fight Mode ou desafios estão ativos (eles criam `__cf_bm`/`cf_clearance`), se o NEL deve continuar ativo e se o dono quer nomear o provedor e o país da VPS.
8. **Foro:** os termos citam só a lei venezuelana. Se quiser um foro (por exemplo, Caracas), informar.
9. **Afirmações comerciais** que o site faz e que o dono deve sustentar: nota "5.0", "+N graduados", "validez curricular internacional", "Resultados Académicos Garantizados", "Garantía de aprendizaje real" e o selo de promoção.

## 7. Dependências com os outros agentes

- **Publicar junto com Assets e UI.** A Política de Privacidade afirma que fontes, imagens e código vêm do próprio servidor e que nada de terceiros é carregado automaticamente. Se este branch for ao ar antes das fontes locais e do fim do dicebear, a seção "Enlaces y servicios de terceros" fica imprecisa.
- **CSP:** depois das entregas de Assets e UI, `fonts.googleapis.com`, `fonts.gstatic.com` e `api.dicebear.com` podem sair da CSP do Traefik (tarefa de infra, fora deste repositório).
- **SEO:** incluir as 3 rotas legais no pré-render e no sitemap. O `<CookieConsent />` está antes da `<Navbar />` em `App.tsx` de propósito, para a ordem de foco.
