// Pré-renderização: transforma o build do cliente em um HTML completo por
// rota (head com title/description/canonical/OG/Twitter/JSON-LD e o conteúdo
// da página no #root) e gera os arquivos para robôs. Chamado por build.mjs.

import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT_EMPTY = '<div id="root"></div>';

/* ───────────── estilos de elemento → folha externa (CSP sem 'unsafe-inline') ───────────── */

const decodeEntities = (s) =>
  s.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|lt|gt|apos);/gi, (m, e) => {
    const k = e.toLowerCase();
    if (k === 'amp') return '&';
    if (k === 'quot') return '"';
    if (k === 'lt') return '<';
    if (k === 'gt') return '>';
    if (k === 'apos') return "'";
    if (k.startsWith('#x')) return String.fromCodePoint(parseInt(k.slice(2), 16));
    return String.fromCodePoint(parseInt(k.slice(1), 10));
  });

/** Divide "a:b;c:url(x;y)" em declarações, respeitando parênteses e aspas. */
export const splitDeclarations = (css) => {
  const out = [];
  let depth = 0, quote = '', cur = '';
  for (const ch of css) {
    if (quote) { cur += ch; if (ch === quote) quote = ''; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ';' && depth === 0) { if (cur.trim()) out.push(cur.trim()); cur = ''; continue; }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.map((d) => {
    const i = d.indexOf(':');
    return [d.slice(0, i).trim().toLowerCase(), d.slice(i + 1).trim()];
  }).filter(([p, v]) => p && v);
};

const cssString = (s) => `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\a ')}"`;

/**
 * Troca style="…" por data-ss="…" nas tags de abertura do HTML do React e
 * registra cada valor. O React escapa ">" e aspas dentro de atributos, então
 * uma tag nunca contém ">" antes do fim.
 */
export const extractStyles = (html, registry, attr) =>
  html.replace(/<[a-zA-Z][^>]*>/g, (tag) => {
    if (!/\sstyle="/.test(tag)) return tag;
    return tag.replace(/\sstyle="([^"]*)"/, (_m, raw) => {
      registry.add(decodeEntities(raw));
      return ` ${attr}="${raw}"`;
    });
  });

export const buildStyleSheets = (registry, attr) => {
  const main = [];
  const noscript = [];
  for (const value of [...registry].sort()) {
    const decls = splitDeclarations(value);
    if (!decls.length) continue;
    const selector = `[${attr}=${cssString(value)}]`;
    main.push(`${selector}{${decls.map(([p, v]) => `${p}:${v.replace(/\s*!important\s*$/i, '')}!important`).join(';')}}`);
    // Sem JavaScript as animações não rodam: revela o que nasce invisível
    // (opacity 0) ou deslocado só por translate (barra de navegação).
    const props = Object.fromEntries(decls);
    const hidden = props.opacity === '0';
    const onlyTranslate = decls.length === 1 && props.transform && /^translate[XY]?\([^)]*\)$/.test(props.transform);
    if (hidden) noscript.push(`${selector}{opacity:1!important;transform:none!important;filter:none!important}`);
    else if (onlyTranslate) noscript.push(`${selector}{transform:none!important}`);
  }
  const header = '/* Gerado pela pré-renderização (scripts/prerender.mjs). Não editar. */\n';
  return { main: header + main.join('\n') + '\n', noscript: header + noscript.join('\n') + '\n' };
};

/* ───────────────────────────── utilitários ───────────────────────────── */

const hash8 = (s) => createHash('sha256').update(s).digest('hex').slice(0, 8);

const xmlEscape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const today = (now) => now.toISOString().slice(0, 10);

/** Data (AAAA-MM-DD) do último commit que tocou os arquivos; null sem git. */
const gitDate = (root, sources) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...sources], {
      cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
};

const imagesIn = (html) =>
  [...html.matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map((m) => decodeEntities(m[1])).filter((src) => src.startsWith('/'));

const textOf = (html) => decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

/* ───────────────────────────── arquivos para robôs ───────────────────────────── */

export const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-Web', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot', 'Applebot-Extended',
  'Bingbot', 'Googlebot',
];

const robotsTxt = (siteUrl) => [
  '# robots.txt — Futuristas de la Radio',
  '# Todo o site é público. Buscadores e assistentes de IA podem rastrear todas as páginas.',
  '',
  'User-agent: *',
  'Allow: /',
  '',
  ...AI_CRAWLERS.flatMap((ua) => [`User-agent: ${ua}`, 'Allow: /', '']),
  `Sitemap: ${siteUrl}/sitemap.xml`,
  '',
].join('\n');

const sitemapXml = (entries) => [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries.map((e) => [
    '  <url>',
    `    <loc>${xmlEscape(e.loc)}</loc>`,
    `    <lastmod>${e.lastmod}</lastmod>`,
    ...e.images.map((img) => `    <image:image><image:loc>${xmlEscape(img)}</image:loc></image:image>`),
    '  </url>',
  ].join('\n')),
  '</urlset>',
  '',
].join('\n');

const oneLine = (s) => s.replace(/\s+/g, ' ').trim();

const llmsHeader = (ssr) => {
  const { site } = ssr;
  return [
    `# ${site.SITE_NAME}`,
    '',
    `> ${site.ORGANIZATION_DESCRIPTION} Dirección académica: ${site.DIRECTOR.displayName}.`,
    '',
    `Datos tomados del sitio oficial ${site.SITE_URL}/. Los precios, las fechas de inicio y los horarios no se publican en el sitio: se consultan por WhatsApp.`,
    '',
    `- Modalidad: cursos ${site.COURSE_MODALITY}, para estudiantes de Venezuela y Latinoamérica.`,
    `- Inscripciones e información: WhatsApp ${site.CONTACT.whatsappDisplay} (${site.CONTACT.whatsappUrl}) y correo ${site.CONTACT.email}.`,
    `- Instagram: ${site.CONTACT.instagramUrl}`,
    '',
  ];
};

// Só o que a academia informou: nível, modalidade, forma de dictado, projeto
// final e certificação. Preço, duração e horas não são publicados.
const courseName = (c) => `Curso de ${c.title}${c.level ? ` (${c.level})` : ''}`;
const courseFacts = (c, modality) => {
  const facts = [
    c.level,
    `modalidad ${modality}`,
    c.format && c.format.toLowerCase(),
    c.finalProject && `proyecto final: ${c.finalProject}`,
    c.certification,
  ].filter(Boolean).join(', ');
  const pensum = c.pensum?.length ? '' : ' Pensum, precio y fechas por WhatsApp.';
  return `${facts.charAt(0).toUpperCase()}${facts.slice(1)}.${pensum}`;
};

const llmsTxt = (ssr, legalPages) => {
  const url = (p) => `${ssr.site.SITE_URL}${p}`;
  return [
    ...llmsHeader(ssr),
    '## Cursos',
    '',
    ...ssr.courses.map((c) => `- [${courseName(c)}](${url(`/cursos/${c.slug}`)}): ${oneLine(c.description)} ${courseFacts(c, ssr.site.COURSE_MODALITY)}`),
    '',
    '## Blog',
    '',
    ...ssr.blogPosts.map((p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${oneLine(p.seoDescription || p.description)}`),
    '',
    '## Páginas principales',
    '',
    `- [Inicio](${url('/')}): presentación de la academia, cursos, dirección académica, graduados y preguntas frecuentes.`,
    `- [Blog](${url('/blog')}): artículos sobre locución, oratoria, voz, podcast y radio.`,
    '',
    '## Optional',
    '',
    `- [Contenido completo](${url('/llms-full.txt')}): descripción de cada curso, pensum publicado, preguntas frecuentes y el texto completo de los artículos.`,
    `- [Mapa del sitio](${url('/sitemap.xml')}): todas las páginas indexables.`,
    ...legalPages.map((l) => `- [${l.title}](${url(l.path)})`),
    '',
  ].join('\n');
};

const llmsFullTxt = (ssr) => {
  const url = (p) => `${ssr.site.SITE_URL}${p}`;
  const lines = [...llmsHeader(ssr), '## Cursos', ''];
  for (const c of ssr.courses) {
    lines.push(`### ${courseName(c)}`, '', `URL: ${url(`/cursos/${c.slug}`)}`, '', oneLine(c.description), '', ...c.about.map(oneLine).flatMap((x) => [x, '']), courseFacts(c, ssr.site.COURSE_MODALITY), '');
    if (c.areas?.length) lines.push('Áreas del curso:', '', ...c.areas.map((x) => `- ${x}`), '');
    if (c.pensum?.length) lines.push('Pensum oficial (Aprenderás):', '', ...c.pensum.map((x, i) => `${i + 1}. ${x.title}${x.detail ? ` (${x.detail})` : ''}`), '');
    if (c.learningOutcomes?.length) lines.push('Lo que vas a lograr:', '', ...c.learningOutcomes.map((x) => `- ${x}`), '');
    if (c.observations?.length) lines.push('Observaciones:', '', ...c.observations.map((x) => `- ${x}`), '');
  }
  lines.push('## Preguntas frecuentes', '');
  for (const f of ssr.homeFaqs) lines.push(`### ${f.question}`, '', f.answer, '');
  lines.push('## Blog', '');
  for (const p of ssr.blogPosts) {
    lines.push(`### ${p.title}`, '', `URL: ${url(`/blog/${p.slug}`)}`, `Autor: ${p.author}. Publicado: ${p.date}.`, '', oneLine(p.description), '');
    // Os artigos já estão em Markdown; títulos internos descem dois níveis.
    lines.push(p.content.replace(/^## /gm, '#### ').replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_m, t, href) => `[${t}](${url(href)})`), '');
  }
  return lines.join('\n');
};

const securityTxt = (siteUrl, email, now) => {
  const expires = new Date(now.getTime() + 365 * 24 * 3600 * 1000);
  expires.setUTCHours(0, 0, 0, 0);
  return [
    `Contact: mailto:${email}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: es, en',
    `Canonical: ${siteUrl}/.well-known/security.txt`,
    '',
  ].join('\n');
};

/* ───────────────────────────── pré-renderização ───────────────────────────── */

export const prerender = async ({ ssr, outDir, root, now = new Date() }) => {
  const { site } = ssr;
  const attr = ssr.PRERENDER_STYLE_ATTR;
  const templatePath = path.join(outDir, 'index.html');
  const template = await fs.readFile(templatePath, 'utf8');
  if (!template.includes(ROOT_EMPTY) || !/<title>[\s\S]*?<\/title>/.test(template)) {
    throw new Error('index.html do build não tem <title> e <div id="root"></div> para a pré-renderização');
  }

  const expectedCanonical = (p) => (p === '/' ? `${site.SITE_URL}/` : `${site.SITE_URL}${p}`);
  const registry = new Set();
  const pages = [];
  const skipped = [];

  // O React 19 abre o HTML com <link rel="preload" as="image"> para cada <img>
  // sem loading="lazy" (9 imagens, ~6 MB na home na época do PNG). Dentro do
  // #root isso não é head e baixaria tudo antes da hora. Só as imagens marcadas
  // fetchPriority="high" (a do herói, a capa do artigo) sobem para o <head>;
  // as demais seguem a prioridade dos atributos de cada <img>.
  const PRELOAD_RE = /<link rel="preload" as="image"[^>]*\/?>/g;
  const renderRoute = (p) => {
    const r = ssr.render(p);
    const preloads = (r.html.match(PRELOAD_RE) || [])
      .filter((tag) => /\sfetchpriority="high"/i.test(tag))
      .map((tag) => tag.replace(/\s*\/>$/, '>'));
    return { ...r, html: r.html.replace(PRELOAD_RE, ''), preloads };
  };

  for (const route of ssr.getSiteRoutes()) {
    const { html, head, headHtml, preloads } = renderRoute(route.path);
    if (!head || head.noindex) {
      if (route.optional) { skipped.push(route.path); continue; }
      throw new Error(`A rota ${route.path} do registro renderizou a página 404`);
    }
    if (head.canonical !== expectedCanonical(route.path)) {
      throw new Error(`Canonical de ${route.path} é ${head.canonical}; esperado ${expectedCanonical(route.path)}`);
    }
    if (/<link\b|<script\b|<style\b/i.test(html)) {
      throw new Error(`O corpo de ${route.path} trouxe <link>/<script>/<style>; o head é montado só pelo <SEO>`);
    }
    pages.push({ route, key: route.path, file: ssr.routeOutputFile(route.path), head, headHtml, preloads, body: extractStyles(html, registry, attr), rawBody: html });
  }

  const nf = renderRoute('/404');
  if (!nf.head?.noindex) throw new Error('A página 404 precisa de noindex');
  pages.push({ route: null, key: ssr.NOT_FOUND_ROUTE, file: '404.html', head: nf.head, headHtml: nf.headHtml, preloads: nf.preloads, body: extractStyles(nf.html, registry, attr), rawBody: nf.html });

  const sheets = buildStyleSheets(registry, attr);
  const cssFile = `assets/prerender-${hash8(sheets.main)}.css`;
  const noscriptFile = `assets/prerender-noscript-${hash8(sheets.noscript)}.css`;
  await fs.mkdir(path.join(outDir, 'assets'), { recursive: true });
  await fs.writeFile(path.join(outDir, cssFile), sheets.main);
  await fs.writeFile(path.join(outDir, noscriptFile), sheets.noscript);

  const styleLinks =
    `  <link rel="stylesheet" href="/${cssFile}">\n` +
    `  <noscript><link rel="stylesheet" href="/${noscriptFile}"></noscript>\n`;

  for (const page of pages) {
    const out = template
      .replace(/<title>[\s\S]*?<\/title>/, () => page.headHtml)
      .replace('</head>', () => `${styleLinks}${page.preloads.map((t) => `  ${t}\n`).join('')}</head>`)
      .replace(ROOT_EMPTY, () => `<div id="root" data-route="${page.key}">${page.body}</div>`);
    if (/\sstyle\s*=/i.test(out.replace(/<script\b[\s\S]*?<\/script>/gi, ''))) {
      throw new Error(`${page.file} ainda tem atributo style= (seria bloqueado pela CSP)`);
    }
    const target = path.join(outDir, page.file);
    await fs.mkdir(path.dirname(target), { recursive: true });
    await fs.writeFile(target, out);
  }

  // Sitemap: só páginas indexáveis; imagens = <img> locais da própria página,
  // sem o logo repetido em todas e sem fotos de pessoas (graduados).
  const indexable = pages.filter((p) => p.route);
  const everywhere = indexable.map((p) => new Set(imagesIn(p.rawBody))).reduce((a, b) => new Set([...a].filter((x) => b.has(x))));
  // Fotos de graduados (pessoas reais) não entram no sitemap de imagens.
  const isPersonPhoto = (src) => /(^|\/)graduad/i.test(src.split('?')[0]);
  const entries = indexable.map((p) => ({
    loc: p.head.canonical,
    lastmod: p.route.lastmod || gitDate(root, p.route.sources) || today(now),
    images: [...new Set(imagesIn(p.rawBody))]
      .filter((src) => !isPersonPhoto(src) && (p.route.kind === 'home' || !everywhere.has(src)))
      .map((src) => `${site.SITE_URL}${src}`),
  }));
  await fs.writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml(entries));
  await fs.writeFile(path.join(outDir, 'robots.txt'), robotsTxt(site.SITE_URL));

  const legalPublished = ssr.LEGAL_ROUTES.filter((l) => indexable.some((p) => p.route.path === l.path));
  await fs.writeFile(path.join(outDir, 'llms.txt'), llmsTxt(ssr, legalPublished));
  await fs.writeFile(path.join(outDir, 'llms-full.txt'), llmsFullTxt(ssr));
  await fs.mkdir(path.join(outDir, '.well-known'), { recursive: true });
  await fs.writeFile(path.join(outDir, '.well-known', 'security.txt'), securityTxt(site.SITE_URL, site.CONTACT.email, now));

  return {
    pages: indexable.map((p) => ({ path: p.route.path, file: p.file, h1: (/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(p.rawBody)?.[1] || '').replace(/<[^>]+>/g, '').trim(), words: textOf(p.rawBody).split(' ').length })),
    skipped,
    styles: registry.size,
    stylesheet: cssFile,
    files: ['sitemap.xml', 'robots.txt', 'llms.txt', 'llms-full.txt', '.well-known/security.txt', '404.html'],
  };
};
