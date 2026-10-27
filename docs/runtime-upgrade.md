# Candidato de runtime — PRJ-000448

Recorte local da PRJ-000322, no projeto PRO-000019, responsável Giovanni Augusto.
O patch **não foi aplicado** ao compose vivo. Nenhum container de produção foi
recriado ou recarregado.

O runtime observado é Nginx 1.27.5, imagem `nginx:1.27-alpine`, com digest local
`sha256:65645c7bb6a0661892a8b03b89d0743208a18dd2f3f17a54ef4b76fb8e2f2a10`.
A [lista oficial de avisos](https://nginx.org/en/security_advisories.html) inclui
versões dessa linha em avisos condicionados a módulos e configuração. Isso
comprova dívida de atualização; não comprova exploração remota deste servidor.
Aqui ele serve arquivos estáticos em HTTP/80 e o TLS termina na borda. Não há
SSL, HTTP/2, HTTP/3, proxy/grpc, DAV, MP4, SSI, AIO, alias ou rewrite no vhost
revisado. A configuração `charset utf-8` continua presente: a aplicabilidade dos
avisos de conversão de charset não foi provada por exploração.

[O patch mínimo](runtime-compose.candidate.patch) altera apenas a imagem para
`nginx:1.30.6-alpine@sha256:47928bf67eb62a1863cb08d9ecb52d3e704304ba614eaee17884204677702951`.
O digest foi conferido no pull da imagem oficial. Portas, volumes, rede,
healthcheck, router e vhost continuam iguais no candidato. A atualização não é
uma afirmação de ausência de CVEs nos pacotes Alpine: não houve scanner/SBOM da
imagem nesta etapa.

Validação em container descartável, com o build candidato e cópia somente
leitura do vhost atual, publicado apenas em `127.0.0.1`:

- Nginx reportou versão 1.30.6; `nginx -t` passou.
- `docker compose config --quiet` passou para a cópia candidata.
- O patch passou em `git apply --check`, foi aplicado e comparado com o YAML
  esperado apenas em uma cópia de teste fora da configuração viva.
- A suíte de navegação está registrada no relatório da auditoria e em
  `/root/audit-artifacts/futuristas-322-20261024/nginx-candidate-smoke/`.

## Comparação 1.27.5 × 1.30.6 (27/10/2026)

Dois containers descartáveis, um com o digest vivo `65645c7b…` e outro com o
candidato `47928bf6…`, serviram o **mesmo dist e o mesmo vhost vivos**
(read-only, só em `127.0.0.1`). Assim, a única variável é a imagem. Evidência em
`/root/audit-artifacts/futuristas-322-20261024/nginx-compare-20261027/`.

- **Configuração efetiva:** `nginx -T` idêntico byte a byte. Isso inclui
  `nginx.conf`, `mime.types` e o vhost.
- **Build:** `nginx -V` difere só na versão, no GCC (14.2 → 15.2) e no OpenSSL
  (3.3.3 → 3.5.8/3.5.9). O conjunto de módulos compilados é o mesmo.
- **HTTP:** 49 casos de navegação normal, com GET/HEAD, gzip, `Range`,
  `If-None-Match`/`If-Modified-Since` e as regras de deny do vhost.
  - 41 casos têm status, headers (menos `Date`) e corpo idênticos.
  - Os outros 8 são as páginas de erro embutidas (404/403/301). Elas diferem só
    no texto `nginx/<versão>`; com a versão normalizada, o corpo é igual.
  - O header `Server` muda de `nginx/1.27.5` para `nginx/1.30.6`.
- **Navegação:** o mesmo smoke Playwright, desktop e mobile, deu resultado
  idêntico nos dois runtimes depois de normalizar a porta: 30/30 rotas 200 e
  10/10 fluxos.
  - Os erros `tailwind is not defined` e o overflow aparecem nos dois.
  - A causa é o dist vivo (9653efd) carregar o Tailwind por CDN, e o smoke
    bloqueia script externo. Não depende da imagem; o build desta branch já
    compila o CSS localmente.
- **Patch:** `git apply --check`, aplicação e reverso refeitos sobre uma cópia
  do compose vivo (sha256 `134da4f9…`, igual ao snapshot). A cópia volta byte a
  byte ao original.
- **Upstream:** em 27/10, `nginx:1.30-alpine` e `nginx:1.30.6-alpine` apontam
  para o mesmo `47928bf6…`, então o digest fixado é o build mais novo da
  linha 1.30. É o mesmo digest que roda healthy desde 26/10 em
  `carlyle-executive-web`, `elsangelamelo-web`, `elsangela-estetica-lp-web` e
  `apexvilla-web`.

Dois resíduos de vhost são iguais nas duas versões e ficam fora desta troca de
imagem:

- sem `server_tokens off`, a versão aparece no `Server` e nas páginas de erro;
- sem `absolute_redirect off`, `/assets` responde 301 para `http://<host>/assets/`.

Os sites irmãos corrigiram os dois em 26/10. Aqui, isso exige recorte próprio,
porque mexe no vhost vivo. Esse recorte foi publicado em 27/10 pela PRJ-000463:
ver a última seção.

## Publicação futura e rollback

Esta etapa termina na entrega do patch local. Para publicar, coordenar primeiro
acesso ao origin, revisão do resultado e autorização operacional do dono. Não
misturar essa aprovação com o aceite da auditoria local.

Antes da aplicação futura, comparar o hash atual do compose com o snapshot
`runtime-compose.candidate.json`; qualquer mudança exige revisão do patch.
Guardar o compose anterior e a imagem anterior pelo digest acima. Validar
continuidade e, se a recriação de uma instância causar parada, preparar uma
segunda instância e comutação pela borda. A recriação do único container atual
não é autorizada por este documento.

Aplicar somente o patch revisado à configuração correta, executar validação do
compose e publicar pela operação coordenada. Fazer GET normal de `/`, uma rota
de curso, `/blog`, um artigo, JS, CSS e imagem, conferir headers e healthcheck
antes de encerrar a mudança.

Rollback do runtime: restaurar o compose guardado fixando a imagem anterior em
`nginx@sha256:65645c7bb6a0661892a8b03b89d0743208a18dd2f3f17a54ef4b76fb8e2f2a10`
e repetir a comutação coordenada. O patch reverso deve ser verificado antes de
qualquer aplicação. A reversão não envolve banco, dados de clientes ou schema.
Nenhuma dessas ações de publicação/rollback foi executada nesta sessão.

## Publicado em 27/10/2026, 18:55 CET

O dono autorizou a publicação na sessão («pode publicar a 448 no Futuristas»).
Ela rodou por `/root/apex-erp/build/seguranca-futuristas-448-20261027/publicar-448.sh`,
que tem três modos: sem argumento só confere as guardas, `APLICAR=1` publica e
`ROLLBACK=1` volta.

**Guardas, todas por conteúdo:**
- patch `830db0b6…`;
- compose vivo `134da4f9…`;
- container na `65645c7b…`, healthy e criado por este compose;
- imagem nova presente no host;
- `nginx:1.27-alpine` local ainda na `65645c7b…`, para o rollback;
- smoke pela origem local.

**Aplicação:**
- backup em `compose-backup-20261027-185516.yml`;
- `git apply` deste patch, conferido pelo hash `f19d30b9…`;
- `compose config` e `compose up -d futuristas-radio-web`, sem `--remove-orphans`.

**Parada:** o único container foi recriado, com aval explícito do dono e sem
segunda instância na borda. A medição foi de 7 de 54 GETs com 502, em 0,87 s.

**Depois da troca:**
- container `8d9827e0` healthy em 1.30.6, `nginx -t` ok;
- 7 rotas 200 com `server: nginx/1.30.6`, HSTS da borda e `/.git/config` 403;
- vhost, router e dist (31 arquivos) com os mesmos hashes de antes;
- pelo Cloudflare, 200 nas rotas;
- smoke Playwright no domínio real idêntico antes × depois: 30/30 rotas e
  10/10 fluxos, sem método não GET.

**Rollback:** `ROLLBACK=1 bash …/publicar-448.sh`. Ele confere se o compose
ainda está no estado publicado, aplica o patch reverso e recria o container.

## Vhost: server_tokens e absolute_redirect (PRJ-000463), publicado em 27/10/2026, 19:05 CET

O [patch do vhost](runtime-vhost.candidate.patch) acrescenta só `server_tokens off`
e `absolute_redirect off` ao `default.conf` vivo. Ele leva o sha256 `f3ae0dfe…` a
`025d7a2e…`, e o reverso volta byte a byte.

A prova foi feita em dois containers isolados na imagem 1.30.6, com o mesmo dist
vivo, um com o vhost vivo e outro com o candidato. Evidência em
`/root/apex-erp/build/seguranca-futuristas-463-20261027/prova/`.

- `nginx -T` difere só nas duas diretivas.
- Dos 49 casos HTTP, 41 são idênticos. Os 8 restantes são páginas de erro e o
  redirect de diretório, e mudam só no que se pretendia:
  - sem versão no `Server` e no corpo (7 bytes a menos);
  - `Location: /assets/` relativo.
- Nenhum status mudou, e a navegação Playwright é idêntica.

O dono autorizou a publicação na sessão. Ela rodou por
`/root/apex-erp/build/seguranca-futuristas-463-20261027/publicar-463.sh`, com
`nginx -t` e reload gracioso, sem recriar o container e sem parada medida
(0 de 16 GETs sem 200).

Depois da troca:

- pela origem local, as rotas dão 200 com `server: nginx`, HSTS da borda e
  `/.git/config` 403;
- `/assets` responde 301 para `/assets/` também pelo Cloudflare;
- a página de erro não mostra versão;
- a UI no domínio real ficou idêntica à de antes.

Rollback: `ROLLBACK=1 bash …/publicar-463.sh`, que volta o vhost `f3ae0dfe…`
com reload.

## Vhost: bloqueio amplo de dotfiles (PRJ-000464), publicado em 27/10/2026, 19:14 CET

O [patch](runtime-vhost-dotfiles.candidate.patch) põe
`location ~ /\.(?!well-known/) { deny all; }` como **primeira** regex e retira a
lista `.htaccess|.htpasswd|.git`, que ficava por último. O sha256 do vhost vai
de `025d7a2e…` a `c5a6bb85…`, e o reverso volta byte a byte.

Antes, como o nginx usa a primeira regex que casa:

- um dotfile terminado em `.png`/`.html` caía nas regras de cache;
- qualquer outro dotfile caía no fallback do SPA.

Controle positivo, num docroot descartável com dotfiles fictícios: o vhost
antigo servia `/.segredo.png`, `/.env` e `/sub/.config.html` com 200 e
conteúdo; o candidato devolve 403. O dist vivo não tem dotfiles, então não
havia exposição real.

Prova em containers isolados na 1.30.6, com o mesmo dist vivo. Evidência em
`/root/apex-erp/build/seguranca-futuristas-464-20261027/prova/`.

- `nginx -T` difere só na regra.
- Dos 57 casos HTTP, 51 são idênticos. Os 6 restantes são caminhos ocultos
  que passam a 403:
  - `/.env` e `/blog/.oculto` (antes 200 do SPA);
  - `/.oculto.png`, `/.oculto.html`, `/assets/.oculto.js` e `/.oculto/logo.png`
    (antes 404).
- `/.well-known/` segue igual e a navegação é idêntica.

O dono autorizou a publicação na sessão. Ela rodou por
`/root/apex-erp/build/seguranca-futuristas-464-20261027/publicar-464.sh`, com
`nginx -t` e reload gracioso, sem recriar o container e sem parada medida
(0 de 16 GETs sem 200).

Depois da troca:

- pelo Cloudflare, `/.env` e `/.git/config` dão 403 e `/.well-known/…` dá 200;
- as rotas dão 200;
- a UI no domínio real ficou idêntica à de antes.

Rollback: `ROLLBACK=1 bash …/publicar-464.sh`, que volta o vhost `025d7a2e…`
com reload.

## Dist da auditoria (PRJ-000465), publicado em 27/10/2026, 19:40 CET

O dist servido passou a ser o build do commit `10201ad`, com Tailwind 3.4.19
compilado, sem `cdn.tailwindcss.com` e sem o import map do `esm.sh`. Ele
substituiu o build de `9653efd`.

**Procedência.** Um build limpo (`git archive 10201ad` + o lock do commit)
reproduz os 31 arquivos byte a byte. Entre os dois dists:

- o JS é idêntico (`859dd33b…`), só muda o nome;
- as 28 imagens/PDF são idênticas;
- mudam apenas o CSS (406 B com `@tailwind` cru → 55 KB compilado) e o
  `index.html`.

**Paridade com o CDN.** O CDN não foi acessado: dá 403 a esta máquina, e
não se contorna. A prova foi por cobertura.

- O DOM é o mesmo nos dois sites, porque o JS é o mesmo.
- O Play CDN gera CSS para as classes que observa no DOM.
- Foram coletadas as 630 classes que o DOM usou nas 15 rotas, em desktop e
  mobile, com rolagem, menu, abas, filtros e formulários locais.
- O mesmo motor e a mesma config, com essas classes como `content`, geram 686
  regras. Depois do mesmo minificador do Vite (esbuild, alvo `modules`), as 686
  estão todas no CSS do candidato.
- Nenhuma classe com CSS ficou de fora. As 43 classes sem CSS não geram regra em
  nenhum dos dois: marcadores `lucide-*`, `prose*` (o vivo não carregava o
  plugin typography) e `duration-400`.
- As regras próprias do `index.css` não conflitam com utilitários.

**Navegação.** O smoke Playwright passa limpo no candidato e, depois da troca,
em produção (resultado idêntico):

- 30/30 rotas e 10 fluxos;
- 0 erro de JS, 0 script externo, 0 overflow.

O vivo antigo falhava por depender do CDN.

**Troca.** Pelo
`/root/apex-erp/build/seguranca-futuristas-465-20261027/publicar-465.sh`, com
aval do dono. O compose monta o diretório, então a troca foi por conteúdo e em
fases:

1. assets novos;
2. `index.html` por rename atômico;
3. 60 s de carência;
4. remoção dos assets antigos.

A troca foi ensaiada antes numa cópia montada da mesma forma. Não houve parada:
0 de 440 GETs sem 200.

**Rollback:** `ROLLBACK=1 bash …/publicar-465.sh`. Ele faz a mesma troca em
fases a partir de `dist-vivo-backup/`, que tem os 31 arquivos de `9653efd`.

**Não verificado:** a versão exata do Tailwind servida pelo CDN. O vivo usava
o v3 «latest» do Play CDN, e a prova usa 3.4.19.

## CSP na borda (PRJ-000466), publicada em 27/10/2026, 20:16 CET

A política fica no middleware `futuristas-radio-security-headers` do Traefik,
em `deploy/traefik/dynamic/futuristas-radio.yml` do apex-erp, com guarda em
`deploy/edge/test_central_ingress_contract.py`. Foi publicada pelo merge
`cc139879a` na `main`, depois que o dono autorizou na sessão.

```
default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https://api.dicebear.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests
```

Ela não leva `'unsafe-inline'` nem `'unsafe-eval'`:

- nada injeta `<style>`, porque o React e o framer-motion usam CSSOM;
- o JSON-LD do SEO é `application/ld+json`, que não é executado;
- `api.dicebear.com` é a reserva do `onError` dos depoimentos.

**Prova antes de publicar,** em Traefik v3.7.15 + nginx 1.30.6 isolados
(`--network none`). Evidência em
`/root/apex-erp/build/seguranca-futuristas-466-20261027/`.

- Só o header novo muda, em 9 respostas (200/301/403/404), sem erro do Traefik.
- O e2e em chromium, firefox e webkit, desktop e mobile, percorreu as 15 rotas
  e os fluxos locais com zero violação.
  - No WebKit, o `page.screenshot()` do Playwright injeta um `<style>` que a
    CSP barra; sem screenshot, zero.
- O controle com política mais estrita gera violação real nos 3 motores.
- O contrato tem as mesmas 8 falhas pré-existentes, e a guarda nova passa.

**Depois do merge:**

- o Traefik recarregou em cerca de 5 s;
- a CSP saiu exata em `/`, `/blog`, no JS e no 403;
- pelo Cloudflare chega um header só;
- o e2e no domínio real, com o Google Fonts verdadeiro, deu zero violação nos
  3 motores.

Rollback: `ROLLBACK=1 bash /root/apex-erp/build/seguranca-futuristas-466-20261027/publicar-466.sh`,
que faz o `git revert -m 1` do merge.
