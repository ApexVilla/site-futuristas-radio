# Auditoria defensiva local — Futuristas de la Radio

Data: 24/10/2026. Empresa: Infinity Labs. Projeto: **PRO-000019**.
Tarefa: **PRJ-000322**, responsável Giovanni Augusto; execução autenticada pela
conexão de Flávio. Coordenação documental: PRJ-000236/PRJ-000319.

**Resultado: correções locais verificadas e candidato de runtime preparado.
Nenhuma publicação.** A produção continua com o build anterior e Nginx 1.27.5.
A auditoria não demonstra ausência de vulnerabilidades nem proteção implantada.

## Fonte e limites

- Origin confirmado: `https://github.com/ApexVilla/site-futuristas-radio.git`.
- Fonte viva: `/root/apexvilla/sites/futuristas-radio`, main `9653efd`.
- Trabalho próprio: `/root/worktrees/auditoria-futuristas-322-20261024`, branch
  `security/auditoria-futuristas-322-20261024`, baseada em `9b933a5` da PRJ-000328.
  A worktree anterior dessa correção foi preservada.
- Runtime: `/root/apexvilla/deploy/futuristas-radio/docker-compose.yml` e
  `nginx/default.conf`; cópias de router em
  `/root/apex-erp/deploy/{edge,traefik}/dynamic/futuristas-radio.yml`.
- Domínio confirmado: `https://futuristasdelaradio.com/`. GET normal em
  24/10/2026 04:14 UTC: 200. Sem varredura de URLs sensíveis.
- As provas adversariais recusadas anteriormente não foram repetidas,
  reformuladas ou delegadas. Sem carga, exploração, envio de formulários a
  terceiros, escrita em dados reais, push, merge, reload ou deploy.
- Dependências foram obtidas em diretórios próprios de evidência, com scripts
  de instalação e auditoria automática de upload desativados. Nenhum `.env`
  real foi aberto; nenhum `node_modules` compartilhado foi alterado.

## Achados e correções

| ID | Evidência e alcance | Correção local | Estado |
| --- | --- | --- | --- |
| F01 | Configuração original lia envs e oferecia substituição de chave privada em referências de código. Não foi comprovado vazamento de chave no bundle servido. | Correção `9b933a5` da PRJ-000328 incorporada como base: sem `loadEnv`/defines privados; regressão com valor fictício. | Local; PRJ-000328 continua Bloqueada pelo push anterior recusado. Nenhum novo push tentado. |
| F02 | Lock anterior: 26 correspondências com avisos revisados, em 10 pacotes; 14 altas, 10 médias, 2 baixas. Vite 6.4.1 e host `0.0.0.0` configurado no desenvolvimento. Isso não são 26 vetores remotos demonstrados. | Vite 6.4.5 e transitivas atualizadas dentro das majors existentes; dev/preview em loopback. Supabase e sua cadeia `ws`, sem imports/uso na aplicação, removidos. | Build/testes aprovados. Zero correspondências no banco revisado consultado para o lock candidato. |
| F03 | HTML executava Tailwind de CDN sem versão fixa/integridade. O import map também referenciava versões remotas abertas, embora o build já empacotasse os módulos. Não foi demonstrado comprometimento de provedor. | Tailwind 3.4.19 e tema compilados pelo PostCSS; scripts CDN/import map retirados. JavaScript do HTML final vem apenas dos assets locais. | Verificado no artefato e navegador. |
| F04 | Runtime observado: imagem `nginx:1.27-alpine`, Nginx 1.27.5; versão antiga abrangida por avisos condicionais oficiais. Não foi provado caminho explorável no vhost estático. | Patch mínimo para imagem oficial Nginx 1.30.6-alpine fixada por digest, validada em container separado. | PRJ-000448 Pré-concluída; patch não aplicado. Ver [runtime/rollback](runtime-upgrade.md). |

O [aviso primário do Vite](https://github.com/vitejs/vite/security/advisories/GHSA-p9ff-h696-f583)
condiciona o problema ao servidor de desenvolvimento exposto. O site publicado
serve arquivos estáticos por Nginx, sem processo Vite/SSR. Avisos de build foram
corrigidos sem executar suas provas de exploração.

A [documentação do Tailwind](https://tailwindcss.com/docs/installation/play-cdn)
reserva o Play CDN para desenvolvimento. O tema original foi movido para
`tailwind.config.cjs`. Cores, famílias de fonte e conteúdo foram preservados na
fonte; a aparência com Google Fonts carregado permanece fora do ensaio offline.

A lista de [avisos do Nginx](https://nginx.org/en/security_advisories.html) foi
consultada para classificar versão e condições. O patch de runtime reduz dívida
de atualização; não representa teste de exploração ou scan completo do Alpine.

## Dependências

Consulta somente por GET à API pública de advisories revisados do GitHub,
seguindo sua [documentação](https://docs.github.com/en/rest/security-advisories/global-advisories#list-global-security-advisories).
As listas de nomes são públicas; a correlação por versão foi feita localmente
com semver, ignorando avisos retirados. O lock anterior tem 129 entradas; o
candidato tem 186, incluindo dependências do compilador CSS e variantes de
plataforma opcionais. Não foram enviados segredos, código ou dados de clientes.

| Pacote | Antes | Candidato |
| --- | --- | --- |
| vite | 6.4.1 | 6.4.5 |
| @babel/core | 7.28.5 | 7.29.7 |
| rollup | 4.54.0 | 4.65.0 |
| postcss | 8.5.6 | 8.5.31 |
| nanoid | 3.3.11 | 3.3.20 |
| browserslist | 4.28.1 | 4.29.4 |
| baseline-browser-mapping | 2.9.11 | 2.11.32 |
| picomatch | 4.0.3 | 4.0.7 |
| source-map-js | 1.2.1 | 1.2.2 |
| tailwindcss | CDN | 3.4.19, compilado |
| postcss-selector-parser | ausente no lock inicial | 7.1.6, override |
| @supabase/supabase-js / ws | 2.91.0 / 8.19.0, sem uso | removidos |

React 19.2.3, React DOM 19.2.3, Framer Motion 12.23.26 e Lucide 0.562.0 não
mudaram. A remoção do Supabase não remove integração funcional: não há cliente
criado, URL, chave ou import desse SDK na aplicação revisada.

O Tailwind 3 introduziu inicialmente o parser 6.1.5, afetado pelo
[GHSA-rj75-hqrm-r3gf](https://github.com/advisories/GHSA-rj75-hqrm-r3gf).
O override 7.1.6 corrige esse match. O CSS gerado antes/depois do override foi
**byte idêntico**, SHA256
`8f344fba1bf495df52aa58a526ccbf6f310e6d9290560073ec2717849c7285b7`.
A compatibilidade foi verificada por build e fluxos no navegador. Reavaliar o
override quando o Tailwind aceitar diretamente o parser corrigido.

Zero matches no banco consultado não significa ausência global de CVEs,
malware ou problemas de aplicação. O escopo dessa consulta é npm/GitHub-reviewed;
pacotes do sistema operacional, fontes remotas e borda compartilhada não recebem
essa conclusão.

## Código e configuração

A revisão dirigida cobriu entrada React, router, extração de slugs, metadados,
JSON-LD, renderização de artigos, os dois formulários e destinos externos.
Busca estática/inventário da fonte acompanhou a leitura dos caminhos relevantes.
Comentários e graduados são demos em `useState`: seus valores não persistem
após reload. Upload está desabilitado. Os textos são interpolados como texto
React; o JSON-LD usa `textContent`, sem renderização de HTML fornecido pelo
visitante. Não foi encontrado `fetch`, armazenamento persistente, API própria,
banco, autenticação ou SDK Supabase em uso. Não houve teste adversarial de XSS.

O Nginx monta `dist` e configuração somente leitura e não publica porta do
container no host. A borda termina o TLS. O vhost mantém fallback SPA e cache
separado para HTML/assets/imagens. O build final exclui arquivos fonte,
configurações e sourcemaps; isso foi verificado por inspeção do diretório.

No GET público observado estavam presentes HSTS, `nosniff`, SAMEORIGIN,
`strict-origin-when-cross-origin` e Permissions-Policy. CSP não estava presente;
sua ausência isolada não prova vulnerabilidade. Um rollout de CSP depende de
compatibilidade com estilos dinâmicos, fontes e futuras integrações e não foi
ativado nesta etapa.

## Testes e evidência

Pasta preservada: `/root/audit-artifacts/futuristas-322-20261024/`.

| Verificação | Resultado/evidência |
| --- | --- |
| Baseline | `baseline-security.tap`: 6 PASS; `baseline-tsc.log` sem erros; `baseline-build.log` build Vite 6.4.1 PASS. |
| Configuração candidata | `candidate-security.tap`: 6 PASS, sem skips; chave apenas sintética. |
| Artefato | `candidate-artifact.tap`: 3 PASS; contraprova no build anterior em `baseline-artifact.tap`: 2 falhas esperadas e 1 controle PASS. |
| TypeScript/build/árvore instalada | `candidate-tsc.log`, `candidate-build.log`, `candidate-npm-ls.log`: PASS. `UNMET OPTIONAL DEPENDENCY` de peers opcionais não é erro de instalação. |
| Dependências | `baseline-advisory-database.json`, `candidate-advisory-database.json`, `baseline-matches.json` (26), `candidate-matches.json` (0), `dependency-changes.json`; scripts de consulta/correlação ao lado. |
| Navegação em Nginx 1.27.5 isolado | `browser-smoke.json`: 30 aberturas/10 fluxos PASS, viewports 1365×900 e 390×844. |
| Navegação em Nginx 1.30.6 isolado | `nginx-candidate-smoke/browser-smoke.json`: mesmos 30/10 PASS. Repetição justificada pela mudança de runtime. |
| GET local normal em ambos | `local-normal-get-comparison.json`: 16 PASS, incluindo rotas, JS, CSS, imagem e PDF existente. MIME/cache registrados. |
| Continuidade | `served-dist-{before,after}.json`: os mesmos 31 arquivos, hashes idênticos; compose/router/vhost vivos preservados. |
| Inspeção visual | Oito screenshots por runtime, quatro tipos de página em desktop/mobile; amostras revisadas visualmente. |

`npm ls --all` foi validado com `--prefix` apontando para a instalação real em
`candidate-deps`, com saída 0. A invocação pela worktree, cujo `node_modules` é
um link externo, retornou 1 por interpretar os pacotes como links/extraneous e
avaliar dependências de desenvolvimento desses pacotes. Esse resultado está
preservado em `candidate-npm-ls-worktree-symlink.log`; não foi tratado como PASS.

Por runtime, as 30 aberturas cobrem home, blog, cinco cursos, seis artigos e duas
rotas comuns de conteúdo inexistente, em cada viewport. Os dez fluxos cobrem
comentário local, graduado/filtro local, desaparecimento das demos no reload,
abas do curso e filtro do blog/navegação SPA/back/menu.

Em ambos os ensaios: zero erros JavaScript, zero tentativa de método diferente
de GET, zero script externo e zero overflow horizontal do documento. Requisições
à folha de fontes foram interceptadas e respondidas localmente com CSS vazio;
nenhuma navegação para WhatsApp/redes sociais foi feita. Os dados de formulário
eram sintéticos e permaneceram no contexto descartável do navegador.

Limites visuais: Google Fonts não foi carregado e o CDN antigo retornou 403 em
GET normal, sem tentativa de contorno. Não há alegação de comparação pixel a
pixel com o site anterior. O botão mobile existente mede 28×28 px; atingir 44 px
é melhoria de acessibilidade residual. O contraste geral não recebeu uma
auditoria WCAG completa. Componentes visuais/conteúdo não foram alterados.

Jev não constava no catálogo da sessão: **0 chamadas**, sem decisão inventada.
Revisão direta do diff, contraprovas e testes reais substituíram seus gates nesta
execução, conforme a regra de falha aberta.

## Publicação futura e rollback

**Nada a reverter em produção nesta etapa.** O novo build está somente na
worktree. Os containers descartáveis de teste foram removidos, com logs salvos.
Imagens/dependências/evidências locais foram preservadas para revisão.

Antes de publicar: revisar o resultado e o conteúdo desta branch, resolver o
acesso autorizado ao origin que bloqueou a PRJ-000328 e coordenar os gates
operacionais com o dono. Não tentar contornar o 403 anterior. Validar fontes,
headers e continuidade no ambiente de homologação autorizado.

Guardar um snapshot completo dos 31 arquivos do `dist` servido, seus hashes e a
configuração anterior antes do corte. Ensaiar o build em diretório novo e
instância separada; comutar somente pela operação coordenada. Não sobrescrever
arquivos de um build enquanto usuários recebem HTML que ainda referencia seus
assets antigos. Preservar os assets anteriores durante a transição de caches.
Depois da comutação, conferir home, cursos, blog, artigo, assets e headers.

Rollback do frontend: apontar a entrega para o snapshot anterior e verificar os
mesmos GETs/headers. Rollback do código: reverter os commits novos desta branch
na ordem inversa e reconstruir com o lock restaurado. O commit anterior
`9b933a5` pertence à PRJ-000328; não reintroduzir sua configuração privada sem
uma decisão explícita. Rollback do runtime: [procedimento por digest](runtime-upgrade.md).
Sem migrations, banco ou dados de clientes envolvidos.

## Gestão e cobertura residual

A previsão original da PRJ-000322 é 2h/c3; a complexidade real é c3, por conciliar
cadeia de build, CSS compilado, artefato estático, runtime e provas normais em
navegador. O tempo aferido é o retornado pelo MCP na entrega; os recibos finais
ficam na pasta de evidência. Não se converteu a permanência histórica na coluna
Em andamento em horas trabalhadas.

A PRJ-000448 é recorte interno da previsão, estimado em 0,5h/c2, entregue local
em Pré-concluída com 155s aferidos e c2 real. O tempo da PRJ-000322 foi pausado
durante esse recorte, sem dupla contagem. A diferença para a previsão decorre de
patch pequeno, ferramentas disponíveis e exclusão de publicação/cutover.
PRJ-000328 continua Bloqueada, sem ampliar a autorização desta etapa para push.

Pendências posteriores: publicação e validação operacional do dono; aparência
com fontes remotas; CSP compatível; SBOM/scan do Alpine e avaliação dos avisos
condicionais do Nginx; acessibilidade de alvos/contraste. A borda compartilhada
segue sua coordenação própria, incluindo PRJ-000372. O aceite **Concluída**
pertence ao dono; a entrega local usa **Pré-concluída**.
