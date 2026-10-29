// Valida o build pré-renderizado: cada rota do sitemap tem HTML real com head
// completo, JSON-LD válido e sem dados inventados, arquivos para robôs
// corretos e nenhum HTML que a CSP de produção bloquearia.
//
//   SECURITY_DIST=/caminho/do/build npm run test:seo

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const dist = path.resolve(process.env.SECURITY_DIST || path.join(__dirname, '../dist'));
const SITE = 'https://futuristasdelaradio.com';
const SITE_NAME = 'Futuristas de la Radio';
const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-Web', 'PerplexityBot',
  'Google-Extended', 'Applebot-Extended', 'Bingbot',
];

const file = (rel) => path.join(dist, rel);
const read = (rel) => fs.readFileSync(file(rel), 'utf8');
const exists = (rel) => fs.existsSync(file(rel));

const decode = (s) => s
  .replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/\s([^\s=/>]+)(?:="([^"]*)")?/g)].map(([, k, v]) => [k.toLowerCase(), decode(v ?? '')]));
// <!-- --> é o separador de textos adjacentes do React; não vira espaço.
const stripTags = (html) => decode(html.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const withoutScripts = (html) => html.replace(/<script\b[\s\S]*?<\/script>/gi, '');

const pathOf = (loc) => new URL(loc).pathname;
const fileForPath = (p) => (p === '/' ? 'index.html' : `${p.replace(/^\//, '')}/index.html`);

const parsePage = (html) => {
  const [head, rest = ''] = html.split(/<\/head>/i);
  const body = rest.split(/<body\b/i)[1] || '';
  const metas = [...head.matchAll(/<meta\b[^>]*>/gi)].map(([t]) => attrs(t));
  const meta = (key, value) => metas.filter((m) => m[key] === value).map((m) => m.content);
  const jsonLd = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(([, a]) => /application\/ld\+json/i.test(a)).map(([, , b]) => b);
  const root = /<div id="root"([^>]*)>/.exec(body);
  return {
    titles: [...head.matchAll(/<title>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1]).trim()),
    description: meta('name', 'description'),
    robots: meta('name', 'robots'),
    og: (p) => meta('property', p),
    tw: (n) => meta('name', n),
    canonicals: [...head.matchAll(/<link\b[^>]*rel="canonical"[^>]*>/gi)].map(([t]) => attrs(t).href),
    h1: [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1])),
    jsonLd,
    route: root ? attrs(root[0])['data-route'] : undefined,
    body,
    text: stripTags(withoutScripts(body)),
  };
};

const sitemap = exists('sitemap.xml') ? read('sitemap.xml') : '';
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
const pages = Object.fromEntries(locs.map((loc) => [loc, exists(fileForPath(pathOf(loc))) ? parsePage(read(fileForPath(pathOf(loc)))) : null]));
const graphOf = (page) => JSON.parse(page.jsonLd[0])['@graph'];

const allHtmlFiles = () => fs.readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));

test('robots.txt permite tudo, cita os robôs de IA e aponta o sitemap', () => {
  const robots = read('robots.txt');
  const lines = robots.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  // Diretivas que o Lighthouse aceita sem erro (o arquivo inteiro precisa ser válido).
  for (const line of lines) assert.match(line, /^(user-agent|allow|disallow|sitemap):\s*\S/i, `diretiva inválida: ${line}`);
  assert.ok(!/^disallow:\s*\/\s*$/im.test(robots), 'nenhum robô bloqueado');
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m);
  for (const ua of AI_CRAWLERS) assert.match(robots, new RegExp(`^User-agent: ${ua}\\nAllow: /$`, 'm'), `${ua} explicitamente liberado`);
  assert.match(robots, new RegExp(`^Sitemap: ${SITE}/sitemap\\.xml$`, 'm'));
});

test('sitemap.xml: URLs canônicas, lastmod, imagens e um HTML real por URL', () => {
  assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9" xmlns:image="http:\/\/www\.google\.com\/schemas\/sitemap-image\/1\.1">/);
  assert.ok(locs.length >= 13, `rotas no sitemap: ${locs.length}`);
  assert.equal(new Set(locs).size, locs.length, 'URLs únicas');
  for (const loc of locs) {
    assert.ok(loc.startsWith(`${SITE}/`), `${loc} é absoluta no domínio`);
    assert.ok(loc === `${SITE}/` || !loc.endsWith('/'), `${loc} sem barra final`);
    assert.ok(pages[loc], `${loc} tem HTML pré-renderizado em ${fileForPath(pathOf(loc))}`);
  }
  for (const [, block] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    assert.match(block, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);
    for (const [, img] of block.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)) {
      assert.ok(img.startsWith(`${SITE}/`), `imagem absoluta: ${img}`);
      assert.ok(exists(decodeURIComponent(pathOf(decode(img)))), `imagem existe no build: ${img}`);
    }
  }
  assert.ok(/<image:loc>[^<]*course-/.test(sitemap), 'imagens dos cursos no sitemap');
  assert.ok(!/<image:loc>[^<]*graduad/i.test(sitemap), 'fotos de graduados fora do sitemap de imagens');
  for (const legal of ['/politica-de-privacidad', '/politica-de-cookies', '/terminos-y-condiciones']) {
    assert.ok(locs.includes(`${SITE}${legal}`), `página legal no sitemap: ${legal}`);
  }
  // O inverso: toda página pré-renderizada indexável está no sitemap.
  const prerendered = allHtmlFiles().filter((f) => /(^|\/)index\.html$/.test(f));
  assert.equal(prerendered.length, locs.length, 'cada index.html do build corresponde a uma URL do sitemap');
});

test('cada rota do sitemap tem head completo e conteúdo no body', () => {
  for (const loc of locs) {
    const p = pages[loc];
    assert.equal(p.titles.length, 1, `${loc}: um <title>`);
    assert.ok(p.titles[0].length >= 20 && p.titles[0].length <= 60, `${loc}: título com ${p.titles[0].length} caracteres`);
    assert.equal(p.description.length, 1, `${loc}: uma meta description`);
    assert.ok(p.description[0].length >= 70 && p.description[0].length <= 155, `${loc}: description com ${p.description[0].length} caracteres`);
    assert.deepEqual(p.canonicals, [loc], `${loc}: canonical absoluta igual à URL`);
    assert.match(p.robots[0] || '', /^index, follow/, `${loc}: indexável`);
    assert.deepEqual(p.og('og:url'), [loc]);
    assert.deepEqual(p.og('og:title'), p.titles);
    assert.deepEqual(p.og('og:description'), p.description);
    assert.deepEqual(p.og('og:locale'), ['es_VE']);
    assert.deepEqual(p.og('og:site_name'), [SITE_NAME]);
    assert.equal(p.og('og:type').length, 1);
    assert.match(p.og('og:image')[0] || '', /^https:\/\/futuristasdelaradio\.com\/\S+$/);
    assert.deepEqual(p.tw('twitter:card'), ['summary_large_image']);
    assert.deepEqual(p.tw('twitter:title'), p.titles);
    assert.equal(p.tw('twitter:image').length, 1);
    assert.equal(p.h1.length, 1, `${loc}: exatamente um H1 (achados: ${p.h1.join(' | ')})`);
    assert.ok(p.h1[0].length > 5, `${loc}: H1 com texto`);
    assert.equal(p.route, pathOf(loc), `${loc}: #root marcado com a rota`);
    assert.ok(p.text.split(' ').length > 150, `${loc}: conteúdo indexável no HTML (${p.text.split(' ').length} palavras)`);
  }
});

test('títulos, descrições, canônicas e H1 não se repetem entre páginas', () => {
  for (const pick of [(p) => p.titles[0], (p) => p.description[0], (p) => p.canonicals[0], (p) => p.h1[0]]) {
    const values = locs.map((loc) => pick(pages[loc]));
    const dup = values.filter((v, i) => values.indexOf(v) !== i);
    assert.deepEqual(dup, [], `valores repetidos: ${dup.join(' | ')}`);
  }
});

test('JSON-LD válido, coerente com a página e sem dados inventados', () => {
  for (const loc of locs) {
    const p = pages[loc];
    assert.equal(p.jsonLd.length, 1, `${loc}: um bloco JSON-LD`);
    const doc = JSON.parse(p.jsonLd[0]);
    assert.equal(doc['@context'], 'https://schema.org');
    const graph = doc['@graph'];
    const byType = (t) => graph.filter((n) => [].concat(n['@type']).includes(t));
    assert.equal(byType('EducationalOrganization').length, 1, `${loc}: organização`);
    assert.equal(byType('WebSite').length, 1, `${loc}: WebSite`);
    assert.equal(byType('WebPage')[0]?.url, loc, `${loc}: WebPage.url`);
    const raw = p.jsonLd[0];
    for (const forbidden of ['aggregateRating', 'ratingValue', '"review"', '"Review"', 'reviewCount', '"geo"', 'postalCode', 'foundingDate', 'numberOfStudents', 'alumni', '"offers"', '"price"', 'priceCurrency', 'streetAddress', 'Onsite']) {
      assert.ok(!raw.includes(forbidden), `${loc}: JSON-LD sem ${forbidden} (dado não confirmado)`);
    }
    const ids = graph.map((n) => n['@id']).filter(Boolean);
    assert.equal(new Set(ids).size, ids.length, `${loc}: @id únicos`);

    if (pathOf(loc) !== '/') {
      const crumbs = byType('BreadcrumbList')[0];
      assert.ok(crumbs, `${loc}: BreadcrumbList`);
      const items = crumbs.itemListElement;
      items.forEach((it, i) => assert.equal(it.position, i + 1));
      assert.equal(items[0].item, `${SITE}/`);
      assert.equal(items[items.length - 1].item, loc);
      const nav = /<nav aria-label="Ruta de navegación"[^>]*>([\s\S]*?)<\/nav>/.exec(p.body);
      assert.ok(nav, `${loc}: breadcrumb visível`);
      const visible = [...nav[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map((m) => stripTags(m[1]));
      assert.deepEqual(visible, items.map((it) => it.name), `${loc}: breadcrumb visível = BreadcrumbList`);
    }
    for (const course of byType('Course')) {
      assert.equal(course.provider['@id'], `${SITE}/#organization`);
      // Preço não publicado (decisão do dono, 29/10/2026): sem Offer.
      assert.ok(!course.offers, `${loc}: Course sem offers`);
      assert.ok(course.hasCourseInstance.length >= 1);
      assert.ok(course.hasCourseInstance.every((i) => i.courseMode === 'online'), `${loc}: curso 100% online`);
      assert.equal(course.name.replace(/ \(Nivel \d\)$/, ''), p.h1[0], `${loc}: nome do Course = H1`);
    }
    for (const post of byType('BlogPosting')) {
      assert.equal(post.headline, p.h1[0], `${loc}: headline = H1`);
      assert.ok(p.body.includes(`<time dateTime="${post.datePublished}"`) || p.body.includes(`<time datetime="${post.datePublished}"`), `${loc}: data de publicação visível`);
      assert.ok(p.text.includes(post.author.name), `${loc}: autor visível`);
    }
    for (const faq of byType('FAQPage')) {
      for (const q of faq.mainEntity) {
        assert.ok(p.text.includes(q.name), `${loc}: pergunta visível: ${q.name}`);
        assert.ok(p.text.includes(q.acceptedAnswer.text), `${loc}: resposta visível: ${q.name}`);
      }
    }
  }
  const home = graphOf(pages[`${SITE}/`]);
  assert.ok(home.some((n) => n['@type'] === 'FAQPage'), 'FAQ visível e marcado na home');
  assert.equal(locs.filter((loc) => graphOf(pages[loc]).some((n) => n['@type'] === 'Course')).length, locs.filter((l) => pathOf(l).startsWith('/cursos/')).length, 'Course em cada página de curso');
});

test('nenhum HTML servido tem script inline executável, style= nem handler inline', () => {
  for (const rel of allHtmlFiles()) {
    const html = read(rel);
    for (const [, a, b] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (/type="application\/ld\+json"/i.test(a)) {
        assert.doesNotThrow(() => JSON.parse(b), `${rel}: JSON-LD válido`);
        continue;
      }
      const src = attrs(`<s${a}>`).src;
      assert.ok(src && src.startsWith('/assets/') && exists(src), `${rel}: script só de /assets/ (${src})`);
      assert.equal(b.trim(), '', `${rel}: script sem corpo inline`);
    }
    const markup = withoutScripts(html);
    assert.ok(!/<style\b/i.test(markup), `${rel}: sem <style>`);
    assert.ok(!/<[a-z][^>]*\sstyle\s*=/i.test(markup), `${rel}: sem atributo style= (bloqueado pela CSP)`);
    assert.ok(!/<[a-z][^>]*\son[a-z]+\s*=/i.test(markup), `${rel}: sem handler on*= inline`);
  }
});

test('folha de estilos da pré-renderização cobre cada data-ss', () => {
  const html = read('index.html');
  const href = /<link rel="stylesheet" href="(\/assets\/prerender-[^"]+\.css)">/.exec(html)?.[1];
  assert.ok(href && exists(href), 'folha prerender-*.css referenciada e presente');
  const css = read(href);
  const used = new Set();
  for (const loc of [...locs, null]) {
    const body = loc ? pages[loc].body : read('404.html');
    for (const [, v] of body.matchAll(/\sdata-ss="([^"]*)"/g)) used.add(decode(v));
  }
  assert.ok(used.size > 0, 'há estilos de elemento convertidos');
  for (const v of used) {
    const selector = `[data-ss="${v.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"]`;
    assert.ok(css.includes(selector), `regra para ${v}`);
  }
});

test('404.html: noindex, fora do sitemap, hidrata como página 404', () => {
  const p = parsePage(read('404.html'));
  assert.match(p.robots[0] || '', /noindex/);
  assert.deepEqual(p.canonicals, []);
  assert.equal(p.route, '404');
  assert.equal(p.h1.length, 1);
  assert.ok(!locs.some((l) => l.includes('404')));
});

test('llms.txt segue o formato llmstxt.org e cobre cursos e blog', () => {
  const llms = read('llms.txt');
  const lines = llms.split('\n');
  assert.match(lines[0], /^# \S/, 'H1 com o nome');
  const firstH2 = lines.findIndex((l) => l.startsWith('## '));
  assert.ok(lines.slice(1, firstH2).some((l) => /^> \S/.test(l)), 'blockquote com o resumo antes das seções');
  assert.ok(!lines.slice(1, firstH2).some((l) => /^#{1,6} /.test(l)), 'sem títulos entre o resumo e as seções');
  assert.ok(lines.includes('## Optional'), 'seção Optional');
  for (const [, section] of llms.matchAll(/^## .+\n\n((?:.+\n)+)/gm)) {
    for (const item of section.trim().split('\n')) assert.match(item, /^- \[[^\]]+\]\(https:\/\/futuristasdelaradio\.com\/[^)]*\)(: .+)?$/, `item de lista de links: ${item}`);
  }
  for (const loc of locs.filter((l) => /\/(cursos|blog)\//.test(l))) assert.ok(llms.includes(`](${loc})`), `llms.txt cita ${loc}`);
  assert.ok(!/Edgardo|Cordero/.test(llms), 'sem dados removidos a pedido do dono');
  const full = read('llms-full.txt');
  assert.match(full, /^# \S/);
  assert.ok(full.length > llms.length * 3, 'llms-full.txt traz o conteúdo completo');
});

test('.well-known/security.txt segue a RFC 9116', () => {
  const sec = read('.well-known/security.txt');
  const fields = Object.fromEntries(sec.trim().split('\n').map((l) => [l.split(':')[0], l.slice(l.indexOf(':') + 1).trim()]));
  assert.deepEqual(Object.keys(fields).sort(), ['Canonical', 'Contact', 'Expires', 'Preferred-Languages']);
  assert.equal(fields.Contact, 'mailto:futuristasdelaradio@gmail.com');
  assert.equal(fields.Canonical, `${SITE}/.well-known/security.txt`);
  assert.equal(fields['Preferred-Languages'], 'es, en');
  const expires = new Date(fields.Expires);
  assert.match(fields.Expires, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/);
  assert.ok(expires > new Date(), 'Expires no futuro');
  assert.ok(expires - Date.now() <= 366 * 24 * 3600 * 1000, 'Expires em até um ano');
});

test('links internos apontam para páginas ou arquivos que existem', () => {
  const home = read('index.html');
  const known = new Set(locs.map(pathOf));
  for (const rel of allHtmlFiles().filter((f) => !f.startsWith('google'))) {
    const html = withoutScripts(read(rel));
    for (const [tag] of html.matchAll(/<a\b[^>]*>/gi)) {
      const href = attrs(tag).href;
      if (!href || !href.startsWith('/') || href.startsWith('//')) continue;
      const u = new URL(href, SITE);
      const p = u.pathname.length > 1 ? u.pathname.replace(/\/$/, '') : '/';
      assert.ok(known.has(p) || (exists(p) && fs.statSync(file(p)).isFile()), `${rel}: link para ${href} existe`);
      if (u.hash && p === '/') assert.ok(home.includes(` id="${u.hash.slice(1)}"`), `${rel}: âncora ${href} existe na home`);
    }
  }
});

test('imagens citadas no head e no JSON-LD existem no build', () => {
  const urls = new Set();
  for (const loc of locs) {
    const p = pages[loc];
    p.og('og:image').forEach((u) => urls.add(u));
    for (const m of p.jsonLd[0].matchAll(/"(https:\/\/futuristasdelaradio\.com\/[^"]+\.(?:png|jpe?g|webp|avif|svg))"/g)) urls.add(m[1]);
  }
  assert.ok(urls.has(`${SITE}/og-image.jpg`), 'og:image padrão /og-image.jpg');
  assert.ok(urls.has(`${SITE}/icon-512.png`), 'logo do Organization /icon-512.png');
  const missing = [...urls].map((u) => decodeURIComponent(new URL(u).pathname)).filter((p) => !exists(p));
  assert.deepEqual(missing, [], 'imagens referenciadas presentes');
});
