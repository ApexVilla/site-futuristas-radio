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
