# Auditoria completa e reforma do site — Futuristas de la Radio (28/10/2026)

O trabalho foi feito por quatro agentes em paralelo, cada um num worktree próprio, com integração e verificação independentes pelo coordenador.

**Regras do dono:** não mudar cores nem layout, não inventar fatos, captar interessados só via WhatsApp por enquanto e mostrar fotos de graduados sem nomes até haver depoimentos reais autorizados.

**Relatórios por área (achados, evidências, decisões e pendências):**

| Área | Relatório |
| --- | --- |
| SEO, busca por IA, pré-renderização, dados estruturados, vhost | [seo-ia.md](seo-ia.md) |
| Privacidade, cookies, termos e formulários | [privacidade-cookies.md](privacidade-cookies.md) |
| Imagens, fontes, ícones e peso da página | [desempenho-ativos.md](desempenho-ativos.md) |
| PC e celular, animações, acessibilidade e bugs | [ui-responsivo-a11y.md](ui-responsivo-a11y.md) |
| Patch candidato do Nginx (publicar junto com o dist) | [vhost-prerender.candidate.patch](vhost-prerender.candidate.patch) |

Evidências (screenshots, Lighthouse, axe, e2e): `/root/audit-artifacts/futuristas-auditoria-20261028/`.

## Antes × depois

Linha de base em produção, informada pelo dono:
- **Search Console (~26/07–27/10):** 10 cliques, 890 impressões, CTR 1,1% e posição média 19,9.
- **PageSpeed mobile:** LCP 8,6 s, payload de 6152 KiB, SEO 92 e "Navegación agéntica" 1/4.

| Medida (home, salvo indicação) | Antes | Depois | Fonte |
| --- | --- | --- | --- |
| Lighthouse mobile — desempenho / acessibilidade / boas práticas / SEO | 39 / 89 / 100 / 100 | 84 / 97 / 100 / 100 | local, nginx com gzip ([ui](ui-responsivo-a11y.md)) |
| Lighthouse desktop — desempenho / acessibilidade | 76 / 89 | 100 / 97 | idem |
| LCP mobile simulado / desktop | 30 s / 4,5 s | 3,5 s / 0,7 s | idem |
| Peso da home | 6971 KiB | 438 KiB | [desempenho](desempenho-ativos.md) |
| Requisições a terceiros (Google Fonts, dicebear) | sim | nenhuma | idem |
| Texto que um robô sem JavaScript lê numa página de curso | 11 palavras, título genérico | 641 palavras, título e descrição próprios | [seo-ia](seo-ia.md) |
| Páginas com título, descrição, canonical e JSON-LD próprios no HTML | 0 | 16 páginas + 404 | idem |
| robots.txt, sitemap.xml, llms.txt e security.txt | HTML do SPA (inválido) | arquivos reais | idem |
| Rota inexistente | 200 com a home (soft 404) | 404 real com `noindex` | idem |
| Problemas de contraste (axe) | 231 | 1 (CTA vermelho do hero) | [ui](ui-responsivo-a11y.md) |
| Formulários | simulavam envio; texto digitado branco sobre branco | orientação via WhatsApp com validação | [privacidade](privacidade-cookies.md) |
| Páginas legais e consentimento de cookies | inexistentes | privacidade, cookies, termos e aviso | idem |

As medições "depois" são locais. O PageSpeed real só vale após a publicação, a ser repetido pelo dono e comparado com a linha de base.

**Verificação do coordenador no branch integrado:**
- `tsc`, `test:security` 6/6 e `test:build` 19/19 num build independente.
- e2e sob a CSP de produção, servido por nginx 1.30.6 com o vhost candidato: 19/19 rotas hidratadas, 0 violação, 0 erro de console e 9/9 fluxos, em desktop e mobile.
- Comparação visual com a produção em 1365 e 390 px: mesmo layout e mesmas cores.

## Decisões registradas

- **Edgardo Cordero:** removido por completo (foto, nome, depoimento), a pedido do dono.
- **Depoimentos:** fotos reais de entrega de certificado com nomes, cargos e frases inventados, que não batiam com as pessoas. Viraram galeria sem nomes; `testimonials` fica vazio e a seção some até haver depoimento real com autorização. A legenda com nome gravada numa das fotos foi recortada.
- **Formulários:** "comentários" e "registrar graduado" eram fictícios. O primeiro virou orientação via WhatsApp, que abre a conversa oficial com nome, curso e modalidade, sem guardar nada. O segundo saiu.
- **Visual:** cores e layout mantidos.
- **Fases seguintes:** painel administrativo (CMS), analytics e área do aluno ficam para depois da publicação deste site.

## O que depende do dono

1. **Cloudflare:** o "robots.txt gerenciado" e o bloqueio de bots de IA se sobrepõem ao robots.txt do site. Hoje bloqueiam GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, meta-externalagent e outros. Se o objetivo é ser citado e recomendado por IAs, desligue no painel do Cloudflare.
2. **Search Console:** depois da publicação, enviar `https://futuristasdelaradio.com/sitemap.xml`, pedir indexação da home, dos 5 cursos e do blog, e exportar as abas Consultas e Páginas para o ajuste fino. Comparar com a linha de base em 4 e 8 semanas.
3. **Google Business Profile** da academia, com o mesmo nome, telefone e endereço do site.
4. **Confirmar afirmações** antes de qualquer reforço em SEO: 21 años, números de alunos, notas 5.0/4.9, UCV/LUZ, sedes fora de Caracas, preços, "bolsa de trabajo y castings", "garantizados" e "la más prestigiosa". A lista com arquivo:linha está em [seo-ia.md §11](seo-ia.md).
5. **Depoimentos reais:** nome, texto, curso e autorização por escrito de cada egresso.
6. **Dados legais:** razão social e RIF, endereço completo, e-mail oficial e prazo de resposta, inscrição de menores e foro dos termos ([privacidade-cookies.md §6](privacidade-cookies.md)).
7. **Cor do CTA "Inscríbete ahora":** contraste de 4,16:1, a única falha de acessibilidade restante.
8. **Facebook:** confirmar a página oficial antes de incluí-la nos dados estruturados.

## Borda e infraestrutura (mudança separada, com autorização)

- **Traefik:**
  - 301 de `www.futuristasdelaradio.com` para o domínio principal (hoje dá 404);
  - `Cross-Origin-Opener-Policy: same-origin`;
  - retirar `fonts.googleapis.com`, `fonts.gstatic.com` e `api.dicebear.com` da CSP, que o site não usa mais;
  - avaliar Trusted Types (testado sem violação) e HSTS preload depois do www.
- **Publicação:** feita em 28/10 junto com o patch do vhost (ver a seção "Publicado" abaixo).
- **Recompilar em janeiro:** o rodapé imprime o ano do build.

## Próximas fases (planejamento)

| Módulo | Pré-requisitos | Observação |
| --- | --- | --- |
| Analytics | Ferramenta (GA4 com ID, ou auto-hospedada sem cookies), atualização da CSP e das políticas | O aviso de cookies já expõe `hasConsent('analytics')`. Eventos sugeridos: visualização de curso, clique no WhatsApp com o curso, envio do formulário de orientação. |
| Painel administrativo (CMS) | Servidor, banco, autenticação, backups | Tira cursos, preços, blog e depoimentos do `data.ts`; o pré-render passa a ler da API ou de um export no build. |
| Área do aluno | Antes, verificar se a academia já usa plataforma externa (Classroom, Moodle etc.) | Login, matrículas, materiais e certificados; projeto próprio, com proteção de dados pessoais e permissões. |
| Captação com backend | Decidir onde ficam os leads (CRM ou painel) | Hoje é só WhatsApp, por decisão do dono. |

## Publicado em 28/10/2026, 19:25 CET

O dono autorizou na sessão. A publicação rodou por
`/root/audit-artifacts/futuristas-auditoria-20261028/publicar/publicar.sh`, que
sem argumento só confere as guardas, com `APLICAR=1` publica e com `ROLLBACK=1`
volta. O script foi ensaiado antes numa cópia do dist e do vhost servida por um
nginx descartável igual ao de produção: publicação, rollback e republicação,
com 0 GET sem 200/301.

- **Guardas por conteúdo:** lista do dist vivo (`a4991f72…`, 32 arquivos);
  candidato = build do main `6df5be6` (`c031f5b5…`, 106 arquivos, `test:build`
  19/19); vhost vivo `c5a6bb85…` → novo `43115875…` (o patch desta pasta),
  `nginx -t` na imagem fixada; container healthy; smoke pela origem local.
- **Fases:**
  1. arquivos novos, menos o `index.html` da raiz;
  2. vhost por rename atômico, com `nginx -t` e reload gracioso;
  3. `index.html` da raiz por rename atômico;
  4. 60 s de carência e remoção dos arquivos antigos (JS/CSS de `10201ad` e
     `graduado-edgardo.png`).
- **Parada:** 0 de 341 GETs sem 200/301.
- **Depois, pelo Cloudflare:**
  - 200 em home, curso, blog, artigo e páginas legais, com título próprio no
    HTML (641 palavras na página de curso);
  - 301 de `/cursos/oratoria/` para a forma sem barra;
  - 404 real em rota inexistente;
  - `sitemap.xml`, `llms.txt` e `security.txt` com o tipo certo, e
    `site.webmanifest` como `application/manifest+json`;
  - `/.env` 403 e CSP presente.
- **Navegador no domínio real** (1365 e 390 px): 6 rotas, 0 erro de console,
  0 violação de CSP, 0 requisição a terceiros, sem overflow; aviso de cookies
  exibido.

**Rollback:** `ROLLBACK=1 bash /root/audit-artifacts/futuristas-auditoria-20261028/publicar/publicar.sh`.
Ele volta o vhost `c5a6bb85…` com reload e o dist de
`publicar/dist-vivo-backup/` (32 arquivos, conferidos por lista). Não envolve
banco nem dados de clientes.
