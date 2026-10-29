// Catálogo oficial de 29/10/2026 no build: exatamente os 5 cursos, todos 100%
// online, sem preço, sem aula presencial, sem sede e sem o curso removido
// (comunicacion-digital), no HTML, no JSON-LD, no sitemap e nos llms*.txt.
//
//   SECURITY_DIST=/caminho/do/build node --test tests/cursos-output.test.cjs
//
// Falso positivo em texto genérico do blog: nos artigos, "presencial" e
// "sede" só contam na mesma frase que fala de aulas, cursos ou da academia
// ("la sede de la emisora" num artigo não é afirmação sobre a academia). No
// resto do site (home, cursos, páginas legais, head e JSON-LD) não podem
// aparecer de jeito nenhum.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const dist = path.resolve(process.env.SECURITY_DIST || path.join(__dirname, '../dist'));
const SITE = 'https://futuristasdelaradio.com';
const COURSES = ['locucion-profesional', 'produccion-radial', 'oratoria', 'redaccion-y-periodismo', 'podcast'];
const REMOVED_SLUG = 'comunicacion-digital';
const REMOVED_NAME = /Comunicaci[oó]n y Contenido Digital/i;

const read = (rel) => fs.readFileSync(path.join(dist, rel), 'utf8');
const files = fs.readdirSync(dist, { recursive: true }).map(String);
const htmlFiles = files.filter((f) => f.endsWith('.html') && !f.startsWith('google'));

const decode = (s) => s
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const withoutScripts = (html) => html.replace(/<script\b[\s\S]*?<\/script>/gi, '');
const visibleText = (html) => decode(withoutScripts(html).replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
// Texto que também chega a leitores e robôs fora do corpo: alt, title, aria-label e meta content.
const attributeText = (html) => [...withoutScripts(html).matchAll(/\s(?:alt|title|aria-label|content)="([^"]*)"/gi)].map((m) => decode(m[1])).join(' \n ');
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');
const routeOf = (rel) => (rel === 'index.html' ? '/' : `/${rel.replace(/\/?index\.html$/, '')}`);
const isArticle = (rel) => /^blog\/[^/]+\/index\.html$/.test(rel);

// Preço: "$95", "95 USD", "USD 95", "95 dólares". Não pega "miles de dólares" nem "3000 x 3000".
const PRICE = /\$\s*\d|\d[\d.,]*\s*(?:USD|US\$|d[oó]lares)\b|\bUSD\b/i;
const PRESENCIAL = /presencial/i;
// "sede"/"sedes" como palavra (não "sedentario"); \b do JS não entende acentos.
const SEDE = /(^|[^\p{L}])sedes?(?=$|[^\p{L}])/iu;
const PROMO = /M[aá]s Solicitado|Oferta [UÚ]nica|Descuento de Temporada|cuotas semanales/i;
const CITIES = /Valencia|Maracay|Barquisimeto|Maracaibo|Campiña/i;
// Frase que fala de aulas, cursos ou da academia (para o texto dos artigos).
const CLASS_CONTEXT = /\b(clases?|cursos?|talleres?|programas?|modalidad(es)?|academia|escuela|futuristas|nuestr[oa]s?|estudi\w*|inscri\w*|alumn[oa]s?|cabinas? equipadas)\b/i;
const sentences = (text) => text.split(/(?<=[.!?])\s+/);

const findings = (label, text, rules) => {
  const out = [];
  for (const [name, re] of rules) {
    const m = re.exec(text);
    if (m) out.push(`${label}: ${name} → «${text.slice(Math.max(0, m.index - 50), m.index + 60)}»`);
  }
  return out;
};

const STRICT = [['preço', PRICE], ['presencial', PRESENCIAL], ['sede', SEDE], ['promoção/selo', PROMO], ['cidade de sede', CITIES], ['curso removido', REMOVED_NAME]];

test('sitemap e build têm exatamente os 5 cursos oficiais', () => {
  const sitemap = read('sitemap.xml');
  const cursos = [...sitemap.matchAll(/<loc>https:\/\/futuristasdelaradio\.com\/cursos\/([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.deepEqual([...cursos].sort(), [...COURSES].sort(), 'cursos no sitemap');
  for (const slug of COURSES) assert.ok(fs.existsSync(path.join(dist, 'cursos', slug, 'index.html')), `/cursos/${slug} pré-renderizado`);
  assert.ok(!fs.existsSync(path.join(dist, 'cursos', REMOVED_SLUG)), 'sem página do curso removido');
});

test('o curso removido não aparece em nenhum arquivo do build', () => {
  const text = files.filter((f) => /\.(html|js|css|txt|xml|json|webmanifest)$/.test(f));
  for (const rel of text) {
    const body = read(rel);
    assert.ok(!body.includes(REMOVED_SLUG), `${rel} cita /cursos/${REMOVED_SLUG}`);
    assert.ok(!REMOVED_NAME.test(body), `${rel} cita o curso removido`);
  }
});

test('nenhuma página publica preço, aula presencial, sede, selo de promoção ou cidade de sede', () => {
  const problems = [];
  for (const rel of htmlFiles) {
    const html = read(rel);
    const route = routeOf(rel);
    problems.push(...findings(`${route} (head/atributos)`, attributeText(html), STRICT));
    problems.push(...findings(`${route} (JSON-LD)`, jsonLd(html), STRICT));
    const text = visibleText(html);
    if (!isArticle(rel)) {
      problems.push(...findings(`${route} (texto)`, text, STRICT));
      continue;
    }
    // Artigo: preço, promoção e curso removido valem sempre; presencial/sede/cidades só em frase sobre aulas ou a academia.
    problems.push(...findings(`${route} (texto)`, text, [['preço', PRICE], ['promoção/selo', PROMO], ['curso removido', REMOVED_NAME]]));
    for (const s of sentences(text).filter((x) => CLASS_CONTEXT.test(x))) {
      problems.push(...findings(`${route} (frase sobre aulas)`, s, [['presencial', PRESENCIAL], ['sede', SEDE], ['cidade de sede', CITIES]]));
    }
  }
  assert.deepEqual(problems, []);
});

test('llms.txt e llms-full.txt sem preço, presencial, sede nem promoção', () => {
  assert.deepEqual(findings('llms.txt', read('llms.txt'), STRICT), []);
  const full = read('llms-full.txt');
  const blogStart = full.indexOf('\n## Blog\n');
  assert.ok(blogStart > 0, 'llms-full.txt tem a seção Blog');
  assert.deepEqual(findings('llms-full.txt (cursos e FAQ)', full.slice(0, blogStart), STRICT), []);
  const blog = full.slice(blogStart);
  const problems = findings('llms-full.txt (blog)', blog, [['preço', PRICE], ['promoção/selo', PROMO], ['curso removido', REMOVED_NAME]]);
  for (const s of sentences(blog.replace(/\s+/g, ' ')).filter((x) => CLASS_CONTEXT.test(x))) {
    problems.push(...findings('llms-full.txt (blog, frase sobre aulas)', s, [['presencial', PRESENCIAL], ['sede', SEDE], ['cidade de sede', CITIES]]));
  }
  assert.deepEqual(problems, []);
});

test('JSON-LD: cursos 100% online, sem Offer, sem local físico e organização sem endereço de rua', () => {
  for (const slug of COURSES) {
    const html = read(`cursos/${slug}/index.html`);
    const graph = JSON.parse(jsonLd(html))['@graph'];
    const course = graph.find((n) => n['@type'] === 'Course');
    assert.ok(course, `${slug}: Course`);
    assert.equal(course.url, `${SITE}/cursos/${slug}`);
    assert.ok(!('offers' in course), `${slug}: sem offers (preço não publicado)`);
    assert.ok(!('timeRequired' in course), `${slug}: sem duração`);
    assert.ok(course.hasCourseInstance.length >= 1, `${slug}: CourseInstance`);
    for (const inst of course.hasCourseInstance) {
      assert.equal(inst.courseMode, 'online', `${slug}: courseMode online`);
      assert.ok(!('location' in inst), `${slug}: sem local físico`);
      assert.ok(!('courseWorkload' in inst), `${slug}: sem horas`);
    }
    const org = graph.find((n) => n['@type'] === 'EducationalOrganization');
    assert.deepEqual(Object.keys(org.address).sort(), ['@type', 'addressCountry'], `${slug}: endereço só com o país`);
    assert.equal(org.address.addressCountry, 'VE');
  }
});

test('página de curso: CTA de preço e datas no WhatsApp oficial com o nome do curso', () => {
  for (const slug of COURSES) {
    const html = read(`cursos/${slug}/index.html`);
    const links = [...html.matchAll(/<a\b[^>]*href="(https:\/\/wa\.me\/584121110878\?text=[^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .map(([, href, inner]) => ({ text: decodeURIComponent(decode(href).split('?text=')[1]), label: visibleText(inner) }));
    const price = links.find((l) => l.label === 'Consulta precio y próximas fechas');
    assert.ok(price, `${slug}: CTA «Consulta precio y próximas fechas»`);
    assert.match(price.text, /precio/i, `${slug}: mensagem pede o preço`);
    const h1 = visibleText(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html)[1]);
    assert.ok(price.text.includes(h1), `${slug}: mensagem cita o curso (${h1})`);
    assert.match(visibleText(html), /100% online/i, `${slug}: modalidade 100% online visível`);
  }
});

test('cursos sem pensum oficial oferecem o pensum pelo WhatsApp; o Nivel 1 publica o pensum oficial', () => {
  for (const slug of COURSES) {
    const text = visibleText(read(`cursos/${slug}/index.html`));
    if (slug === 'locucion-profesional') {
      assert.ok(text.includes('Aprenderás'), 'Nivel 1: lista «Aprenderás»');
      assert.ok(text.includes('Legislación de la radio en Venezuela'), 'Nivel 1: pensum oficial');
      assert.ok(text.includes('2 asignaciones'), 'Nivel 1: proyecto final');
      assert.ok(text.includes('Dictado por materias'), 'Nivel 1: dictado por materias');
      assert.ok(!text.includes('El pensum completo te lo enviamos por WhatsApp'), 'Nivel 1 não pede o pensum');
    } else {
      assert.ok(text.includes('El pensum completo te lo enviamos por WhatsApp'), `${slug}: bloco do pensum por WhatsApp`);
      assert.ok(!text.includes('Aprenderás'), `${slug}: sem pensum inventado`);
    }
  }
});
