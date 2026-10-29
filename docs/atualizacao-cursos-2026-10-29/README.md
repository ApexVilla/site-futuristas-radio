# Atualização do catálogo de cursos (29/10/2026)

O dono enviou hoje o catálogo oficial e o pensum do Nivel 1, e decidiu:

- o site mostra **exatamente os 5 cursos oficiais**;
- os cursos sem pensum enviado não ganham conteúdo inventado;
- as aulas são comunicadas como **100% online**;
- **nenhum número** que ele não confirmou é publicado.

Sobre o "100% online": a modalidade informada é a do Nivel 1, mas o dono quer que o site diga "100% online" para todos, por simplicidade. O texto fala disso de forma positiva, sem negações do tipo "no tenemos sedes".

Nada foi publicado. O build validado está em `/root/audit-artifacts/futuristas-cursos-20261029/dist`, e o vhost fica pelo patch desta pasta.

## Mapeamento das URLs

| URL | Antes | Agora |
| --- | --- | --- |
| `/cursos/locucion-profesional` | Locución Profesional | **Nivel 1**: Curso de Locución, Dicción, Producción para Radio y Periodismo, com o pensum oficial completo |
| `/cursos/produccion-radial` | Producción Radial y Periodismo | **Nivel 2**: Curso de Producción para Radio, Dicción, Propuesta y Venta de Publicidad y Spot Publicitario para TV y Redes Sociales |
| `/cursos/oratoria` | Oratoria y Comunicación Efectiva | Curso de Oratoria y Conferencia, com Certificación Profesional e Internacional (texto oficial) |
| `/cursos/redaccion-y-periodismo` | não existia | Curso de Redacción y Periodismo (**nova**; imagem `/img/course-journalism*`) |
| `/cursos/podcast` | Podcast y Producción Audiovisual | Curso de Podcast para Redes Sociales |
| `/cursos/comunicacion-digital` | Comunicación y Contenido Digital | **saiu**: 301 para `/cursos/podcast` pelo vhost ([patch](vhost-301-comunicacion-digital.candidate.patch)); a forma com barra final também vai direto |

O Nivel 2 passou a usar a foto `/img/about-2.webp` (estudante gravando na cabine), porque a imagem de jornalismo ficou com o curso novo. Ordem na home e no sitemap: a da academia (Nivel 1, Nivel 2, Oratoria, Redacción y Periodismo, Podcast).

## O que mudou

**Nivel 1** (`data.ts`):
- descrição, os 18 itens de "Aprenderás", as 3 observações, "dictado por materias", modalidade 100% online e projeto final de 2 asignaciones;
- "¿Qué vas a lograr?" só reescreve a finalidade declarada no texto oficial.

Na transcrição foram corrigidas só a ortografia e a capitalização:
- Onlaine → Online; Identificaciónes; Diapositivas; trabajará; Ámbito; "frente al público";
- concordância: "Se le enviarán audios" e "con la finalidad de que";
- a frase solta "Para mejorar la comunicación…" foi unida à anterior.

Sem emojis.

**Os outros 4 cursos:**
- o texto sai só dos componentes do nome oficial, numa lista "Áreas del curso" e em prosa curta;
- a aba do pensum mostra o bloco "El pensum completo te lo enviamos por WhatsApp" com o botão "Pedir el pensum por WhatsApp";
- a grade de dados da página tem "Pensum: Pídelo por WhatsApp";
- o pensum, os benefícios, os resultados e as certificações que existiam antes eram inventados e saíram;
- a aba "¿Qué vas a lograr?" só aparece no Nivel 1.

**100% online.** Saíram:
- aulas presenciais, sedes (Caracas, Valencia, Maracay, Barquisimeto, Maracaibo), "Sede Central La Campiña", "cabinas equipadas presenciales" e "prácticas en cabina" como serviço;
- isso valeu para cartões, página de curso, Benefícios ("Clases 100% Online" e "Práctica con Corrección del Profesor"), rodapé ("Contacto": Venezuela e "Clases 100% online para Venezuela y toda Latinoamérica"), FAQ, artigos do blog, barra lateral do blog, `alt` de fotos, política de privacidade, termos, JSON-LD e llms.txt;
- no formulário de orientação, o campo "Modalidad" saiu e o select de cursos mostra "Nivel 1: …".

**Sem números não confirmados.** Saíram:
- preço em USD, `isPromo`, "Oferta Única de Temporada", "¡Descuento de Temporada!", cuotas, duração, horas, número de alunos, notas e estrelas, e o selo "Más Solicitado";
- isso valeu para dados, cartões, página de curso, JSON-LD (sem `offers`), FAQ, llms.txt e termos.

O que entrou no lugar:
- **No cartão**, a mesma linha que tinha nota e alunos mostra o nível (quando há) e "100% online".
- **Na página do curso**, o preço deu lugar ao botão "Consulta precio y próximas fechas", que abre `wa.me/584121110878` com o nome do curso na mensagem. As formas de pagamento continuam.

**SEO**, todos os títulos com até 60 caracteres e as descrições com até 155. O teste agora exige esses limites, e `MAX_TITLE_LENGTH` passou para 60.

| Página | `<title>` |
| --- | --- |
| Home | Academia de Locución Online en Venezuela |
| Nivel 1 | Curso de Locución Online: Nivel 1 \| Futuristas de la Radio |
| Nivel 2 | Curso Online de Producción para Radio y Publicidad |
| Oratoria | Curso de Oratoria Online con Certificación |
| Redacción | Curso de Redacción y Periodismo Online |
| Podcast | Curso de Podcast Online para Redes Sociales |

Dois artigos ganharam `seoTitle` curto, e um deles também uma `seoDescription` curta. Nenhum título nem descrição cita Caracas.

**JSON-LD:**
- `Course` sem `offers`, `timeRequired` nem `courseWorkload`;
- uma `CourseInstance` com `courseMode: "online"` e sem local físico;
- `educationalLevel` nos níveis, `educationalCredentialAwarded` só na oratória e `syllabusSections` só no Nivel 1;
- a organização tem endereço só com o país (VE), `areaServed` Venezuela e Latinoamérica, e descrição nova.

Sem `offers`, os cursos deixam de ser elegíveis ao resultado rico "Course info" do Google, que exige preço. É consequência direta de não publicar preço.

**Outros:**
- links e textos dos artigos que citavam cursos com o nome antigo;
- `lib/courses.ts`, fonte única de nomes e links de WhatsApp por curso;
- remoção de `components/CourseModal.tsx`, que não era usado e tinha preço e nota;
- remoção de `leadingNumber`, que ficou sem uso;
- data das páginas legais: 29/10/2026.

**Testes:**
- novo `tests/cursos-output.test.cjs`, que entra no `test:build`. Ele garante:
  - os 5 cursos e o slug removido ausente de todo o build, inclusive JS e llms;
  - nenhum preço, "presencial", "sede"/"sedes", selo de promoção ou cidade de sede no HTML, JSON-LD e llms;
  - JSON-LD online, sem `offers` e sem endereço de rua;
  - o CTA de preço com o nome do curso;
  - o bloco de pensum nos 4 cursos.
- Para não pegar texto genérico do blog, nos artigos "presencial", "sede" e cidades só contam numa frase que fala de aulas, cursos ou da academia. No resto do site não podem aparecer.
- `tests/seo-output.test.cjs`: limites de 60 e 155, `Course` sem `offers`, `courseMode` online e nome do `Course` igual ao H1.
- e2e:
  - aba "Información del Curso";
  - checagem, direto na origem, de `/cursos/comunicacion-digital` e `/cursos/comunicacion-digital/` → 301 → `/cursos/podcast` → 200.

## Validação (build `/root/audit-artifacts/futuristas-cursos-20261029/dist`)

Build do commit `ddf6270`: 106 arquivos e 16 páginas mais o 404. Evidências em `/root/audit-artifacts/futuristas-cursos-20261029/`:
- `e2e/`;
- `screenshots/`, com antes e depois em 1365 e 390 px e o `relatorio.json`;
- `curl-301.txt`;
- `vhost/`, com o vivo em `a/` e o candidato em `b/`.

- `tsc --noEmit` sem erro, `npm run test:security` 6/6 e `SECURITY_DIST=… npm run test:build` 26/26.
- **e2e** sob a CSP de produção do teste, servido por `nginx@sha256:47928bf6…` com o vhost vivo e o patch, numa cópia:
  - 19/19 rotas hidratadas em 1365 e em 390 px, 0 violação de CSP, 0 erro ou aviso de console e 9/9 fluxos;
  - o mesmo com Trusted Types;
  - os dois 301 conferem.
- **Vhost:** o patch aplica limpo sobre o vivo (`43115875…` → `f10093eb…`), e `nginx -t` passa na imagem fixada.
- **Screenshots:**
  - mesmo layout e mesmas cores;
  - a linha de nota e alunos virou nível e "100% online";
  - o bloco do preço virou o botão;
  - sem buracos;
  - o título longo do Nivel 2 deixa a primeira linha de cartões mais alta, com espaço sobrando nos cartões 1 e 3, como já acontecia antes com "Locución Profesional".
- `grep -ri "presencial\|valencia\|maracay\|barquisimeto\|maracaibo\|campiña\|USD\|comunicacion-digital"` no dist: 0 ocorrências em texto (só bytes aleatórios em PNG/WebP antigos). "sede"/"sedes" como palavra: 0.

## Publicação (só com autorização do dono)

1. Seguir as fases do `CLAUDE.md`.
2. Publicar o **patch do vhost junto com o dist, ou antes dele**. Com o dist novo e o vhost antigo, `/cursos/comunicacion-digital` vira 404. Com o vhost novo, o 301 vale antes do `try_files`, então o `cursos/comunicacion-digital/index.html` antigo do dist vivo pode ser removido na fase de limpeza.
3. Depois:
   - pedir indexação de `/cursos/redaccion-y-periodismo` e das 4 páginas de curso alteradas no Search Console;
   - reenviar o `sitemap.xml`.

## O que o dono ainda precisa enviar ou confirmar

1. **Pensum** do Nivel 2, de Oratoria y Conferencia, de Redacción y Periodismo e de Podcast para Redes Sociales, no mesmo formato do Nivel 1.
2. **Opcional:** preço, duração ou carga horária e próximas datas, se quiser que apareçam no site.
3. **Certificação:** qual certificado cada curso entrega. Hoje o site só afirma a "Certificación Profesional e Internacional" da oratória.
4. **Imagens:** se quiser, fotos próprias para o Nivel 2 (hoje `about-2.webp`) e para Redacción y Periodismo (hoje a imagem genérica de telejornal).
5. **Afirmações ainda pendentes, não decididas hoje** (ficaram como estavam):
   - "Más de 21 años", "21+" e "dos décadas": `components/About.tsx`, `components/Footer.tsx` e o artigo 1;
   - "1000+ Egresados Exitosos": `components/About.tsx`;
   - docentes e diretor UCV/LUZ, México e Ecuador: `components/Benefits.tsx`, `components/Director.tsx` e os artigos 1 e 3;
   - "más de 20 años", "de por vida", "Bolsa de Empleo y Castings" e "validez curricular internacional": `components/Benefits.tsx`;
   - "La Academia de Comunicación Más Prestigiosa": `components/Benefits.tsx`;
   - "Resultados Académicos Garantizados", "diplomado formativo", "Garantía de aprendizaje real", "Clases 100% prácticas" e "Atención al instante": `pages/CourseDetail.tsx`;
   - "excelencia certificada": `components/Courses.tsx`;
   - credenciais do diretor e "En línea ahora": `components/Director.tsx`;
   - página do Facebook.

## Publicado em 29/10/2026, 02:00 CET

O dono autorizou na sessão. A publicação rodou por `/root/audit-artifacts/futuristas-cursos-20261029/publicar/publicar.sh`, o mesmo modelo da publicação de 28/10.

- **Ensaio antes:** numa cópia do dist e do vhost vivos, servida por um nginx descartável, publicação e rollback rodaram com 0 GET sem 200/301. O rollback voltou os dois byte a byte.
- **Guardas:**
  - dist vivo = os 106 arquivos da publicação de 28/10;
  - candidato = build do main `0466a68`, com `test:build` 26/26;
  - vhost `43115875…` → `f10093eb…` (o patch desta pasta), validado com `nginx -t`.
- **Correção no script:** as checagens liam a página por pipe para `grep -q`. Com `pipefail`, o `curl` interrompido por SIGPIPE pode dar falha falsa em páginas grandes e disparar rollback sem motivo. Agora o corpo inteiro é lido antes do `grep`.
- **Parada:** 0 de 402 GETs sem 200/301.
- **Depois, pelo Cloudflare:**
  - os 5 cursos dão 200, com os títulos novos;
  - `/cursos/comunicacion-digital` dá 301 para `/cursos/podcast`;
  - o sitemap não traz mais o slug removido;
  - as páginas de curso não têm preço em USD, "presencial" nem sedes.
- **Navegador no domínio real** (1365 e 390 px; home e os 5 cursos): 0 erro de console, 0 violação de CSP, 0 terceiros, sem overflow.

**Rollback:** `ROLLBACK=1 bash /root/audit-artifacts/futuristas-cursos-20261029/publicar/publicar.sh` volta o vhost `43115875…` e o dist de 28/10 a partir de `publicar/dist-vivo-backup/`.
