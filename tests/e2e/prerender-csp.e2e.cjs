// e2e do build pré-renderizado com a CSP de produção.
//
// O navegador abre https://futuristasdelaradio.com/…, mas cada pedido a esse
// domínio é respondido pelo servidor local de ensaio (E2E_ORIGIN, ex.: o nginx
// com o vhost candidato) com os headers de segurança da borda. Assim a origem e a
// CSP são as reais e nada sai da máquina. Google Fonts e dicebear são stubs.
//
//   E2E_ORIGIN=http://127.0.0.1:3201 E2E_OUT=/tmp/saida npm run test:e2e
//   (PLAYWRIGHT_MODULE=/caminho/node_modules/playwright se não estiver instalado aqui)
//
// Mede por rota e viewport: status, erros de console, violações de CSP,
// hidratação (os nós do HTML pré-renderizado são reaproveitados), troca dos
// estilos pré-renderizados sem mudança visual, H1/título/canônica, overflow.
// Fluxos: navegação SPA, botão voltar, links /#seção vindos de outras páginas,
// abas do curso, FAQ, menu mobile, 404, barra final. Opcional: Trusted Types.
// Fora do navegador: 301 de /cursos/comunicacion-digital (curso removido em
// 29/10/2026) para /cursos/podcast, servido pelo vhost.

const fs = require('node:fs');
const path = require('node:path');

const loadPlaywright = () => {
  for (const id of [process.env.PLAYWRIGHT_MODULE, 'playwright', '/root/apex-erp/frontend/node_modules/playwright'].filter(Boolean)) {
    try { return require(id); } catch { /* tenta o próximo */ }
  }
  throw new Error('Playwright não encontrado: defina PLAYWRIGHT_MODULE');
};

const BASE = 'https://futuristasdelaradio.com';
const ORIGIN = (process.env.E2E_ORIGIN || 'http://127.0.0.1:3201').replace(/\/$/, '');
const OUT = process.env.E2E_OUT || path.join(process.cwd(), 'e2e-saida');
const FONT = process.env.E2E_FONT_STUB && fs.existsSync(process.env.E2E_FONT_STUB) ? fs.readFileSync(process.env.E2E_FONT_STUB) : null;
const CSP = "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https://api.dicebear.com; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; upgrade-insecure-requests";
const TRUSTED_TYPES = process.env.E2E_TRUSTED_TYPES === '1';
const EDGE_HEADERS = {
  // E2E_TRUSTED_TYPES=1 acrescenta a diretiva recomendada para a borda: só a
  // política do JSON-LD (components/SEO.tsx) pode ser criada.
  'content-security-policy': TRUSTED_TYPES ? `${CSP}; require-trusted-types-for 'script'; trusted-types futuristas-jsonld` : CSP,
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'SAMEORIGIN',
};
const FONT_CSS = "@font-face{font-family:'Montserrat';font-style:normal;font-weight:400;src:url(https://fonts.gstatic.com/s/stub/montserrat.woff2) format('woff2')}\n@font-face{font-family:'Playfair Display';font-style:normal;font-weight:700;src:url(https://fonts.gstatic.com/s/stub/playfair.woff2) format('woff2')}";
const VIEWPORTS = [
  { nome: 'desktop-1365', viewport: { width: 1365, height: 900 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1 },
  { nome: 'mobile-390', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 },
];

fs.mkdirSync(OUT, { recursive: true });

const fetchText = async (url) => {
  const r = await fetch(url);
  return r.text();
};

// Instrumentação no mundo da página, antes de qualquer script do site.
const INIT = () => {
  window.__csp = [];
  document.addEventListener('securitypolicyviolation', (e) => {
    window.__csp.push({ diretiva: e.effectiveDirective || e.violatedDirective, bloqueado: e.blockedURI, amostra: e.sample, origem: e.sourceFile, linha: e.lineNumber });
  });
  // Marca os nós do HTML pré-renderizado antes de o bundle rodar: depois da
  // hidratação o mesmo nó deve continuar lá (createRoot criaria nós novos).
  document.addEventListener('readystatechange', () => {
    if (document.readyState !== 'interactive') return;
    const root = document.getElementById('root');
    window.__ssr = { route: root && root.getAttribute('data-route'), dataSs: document.querySelectorAll('[data-ss]').length };
    const h1 = document.querySelector('#root h1');
    if (h1) h1.__ssrNode = true;
    if (root && root.firstElementChild) root.firstElementChild.__ssrNode = true;
  });
  // Compara o estilo calculado de cada elemento antes e logo depois da troca
  // data-ss → element.style (antes de qualquer animação): tem de ser idêntico.
  const props = ['opacity', 'transform', 'display', 'visibility', 'width', 'height', 'filter', 'background-color', 'color', 'padding-bottom'];
  const original = Element.prototype.removeAttribute;
  let armed = true;
  window.__swap = { ran: false, checked: 0, diffs: [] };
  Element.prototype.removeAttribute = function (name) {
    if (armed && name === 'data-ss') {
      armed = false;
      const els = [this, ...document.querySelectorAll('[data-ss]')];
      const before = els.map((el) => { const cs = getComputedStyle(el); return props.map((p) => cs.getPropertyValue(p)); });
      queueMicrotask(() => {
        els.forEach((el, i) => {
          const cs = getComputedStyle(el);
          props.forEach((p, j) => {
            const v = cs.getPropertyValue(p);
            if (v !== before[i][j]) window.__swap.diffs.push({ tag: el.tagName, prop: p, antes: before[i][j], depois: v });
          });
        });
        window.__swap.checked = els.length;
        window.__swap.ran = true;
      });
    }
    return original.call(this, name);
  };
};

const scrollThrough = async (page) => {
  for (let i = 0; i < 80; i++) {
    const end = await page.evaluate(() => {
      window.scrollBy(0, Math.round(window.innerHeight * 0.8));
      return window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    });
    await page.waitForTimeout(60);
    if (end) break;
  }
};

const collect = (page) => page.evaluate(() => (window.__csp || []).splice(0));

(async () => {
  const { chromium } = loadPlaywright();
  const sitemap = await fetchText(`${ORIGIN}/sitemap.xml`);
  const routes = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  const extra = ['/cursos/curso-inexistente', '/blog/articulo-inexistente', '/pagina-que-no-existe'];
  // Redirects de URLs antigas, direto na origem (o navegador do teste segue redirects
  // dentro da interceptação e não veria o 301).
  const redirects = [];
  for (const [de, para] of [['/cursos/comunicacion-digital', '/cursos/podcast'], ['/cursos/comunicacion-digital/', '/cursos/podcast']]) {
    const r = await fetch(ORIGIN + de, { redirect: 'manual' });
    const destino = r.headers.get('location');
    const final = destino ? await fetch(new URL(destino, ORIGIN + de), { redirect: 'manual' }) : null;
    redirects.push({ de, status: r.status, location: destino, statusFinal: final && final.status, ok: r.status === 301 && destino === para && final && final.status === 200 });
  }
  const browser = await chromium.launch({ chromiumSandbox: false });
  const result = { em: new Date().toISOString(), origem: ORIGIN, trustedTypes: TRUSTED_TYPES, versao: browser.version(), redirects, viewports: [] };

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({ viewport: vp.viewport, isMobile: vp.isMobile, hasTouch: vp.hasTouch, deviceScaleFactor: vp.deviceScaleFactor, locale: 'es-VE', serviceWorkers: 'block' });
    await context.addInitScript(INIT);
    const requests = { naoGet: [], abortados: [], fontes: 0, dicebear: 0 };
    let blockBundle = false;
    await context.route('**/*', async (route) => {
      const req = route.request();
      const u = new URL(req.url());
      if (req.method() !== 'GET' && req.method() !== 'HEAD') { requests.naoGet.push(`${req.method()} ${req.url()}`); return route.abort(); }
      if (u.origin === BASE) {
        if (blockBundle && /^\/assets\/index-.*\.js$/.test(u.pathname)) return route.abort();
        // Redirects são seguidos aqui dentro: um 301 entregue ao navegador faria o
        // pedido seguinte escapar da interceptação e ir à internet.
        const resp = await route.fetch({ url: ORIGIN + u.pathname + u.search });
        const headers = { ...resp.headers(), ...EDGE_HEADERS };
        return route.fulfill({ response: resp, headers });
      }
      if (u.hostname === 'fonts.googleapis.com') { requests.fontes++; return route.fulfill({ status: 200, contentType: 'text/css; charset=utf-8', body: FONT_CSS }); }
      if (u.hostname === 'fonts.gstatic.com') {
        requests.fontes++;
        return FONT ? route.fulfill({ status: 200, contentType: 'font/woff2', body: FONT }) : route.fulfill({ status: 404, body: '' });
      }
      if (u.hostname === 'api.dicebear.com') { requests.dicebear++; return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"/>' }); }
      requests.abortados.push(u.origin);
      return route.abort();
    });

    const page = await context.newPage();
    const consoleMsgs = [];
    const pageErrors = [];
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') consoleMsgs.push({ tipo: m.type(), texto: m.text().slice(0, 300), url: page.url() }); });
    page.on('pageerror', (e) => pageErrors.push({ erro: String(e).slice(0, 300), url: page.url() }));
    const r = { viewport: vp.nome, rotas: [], fluxos: [], violacoes: [] };

    // Aviso de cookies: não vem no HTML pré-renderizado, aparece depois da
    // hidratação, e a escolha persiste. Roda primeiro para o aviso não cobrir
    // botões nos fluxos seguintes.
    {
      let ok = true; let erro = null;
      try {
        if ((await fetchText(`${ORIGIN}/`)).includes('Tu privacidad')) throw new Error('aviso de cookies já estava no HTML pré-renderizado');
        await page.goto(BASE + '/', { waitUntil: 'load' });
        const banner = page.getByRole('region', { name: 'Tu privacidad' });
        await banner.waitFor({ state: 'visible', timeout: 10000 });
        await page.waitForTimeout(700);
        await page.screenshot({ path: path.join(OUT, `${vp.nome}-aviso-cookies.png`), caret: 'initial' });
        await banner.getByRole('button', { name: 'Rechazar' }).click();
        await banner.waitFor({ state: 'hidden', timeout: 5000 });
        const stored = await page.evaluate(() => Object.keys(localStorage).length);
        if (!stored) throw new Error('escolha não foi guardada');
        await page.reload({ waitUntil: 'load' });
        await page.waitForTimeout(800);
        if (await banner.isVisible()) throw new Error('aviso reapareceu depois da escolha');
      } catch (e) { ok = false; erro = String(e).slice(0, 300); }
      r.fluxos.push({ nome: 'aviso-de-cookies', ok, ...(erro ? { erro } : {}) });
      r.violacoes.push(...(await collect(page)).map((v) => ({ rota: 'fluxo aviso-de-cookies', ...v })));
    }

    for (const route of [...routes, ...extra]) {
      const resp = await page.goto(BASE + route, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__swap && (window.__swap.ran || !window.__ssr || !window.__ssr.dataSs), null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(150);
      const m = await page.evaluate(() => ({
        title: document.title,
        h1: [...document.querySelectorAll('h1')].map((h) => h.textContent.trim()),
        canonical: document.querySelector('link[rel=canonical]')?.href || null,
        robots: document.querySelector('meta[name=robots]')?.content || null,
        ssrRoute: window.__ssr?.route ?? null,
        hidratou: !!document.querySelector('#root h1')?.__ssrNode && !!document.getElementById('root').firstElementChild?.__ssrNode,
        dataSsRestante: document.querySelectorAll('[data-ss]').length,
        troca: window.__swap,
        overflowX: document.documentElement.scrollWidth > document.documentElement.clientWidth,
        jsonLd: document.querySelectorAll('script[type="application/ld+json"]').length,
      }));
      await scrollThrough(page);
      await page.waitForTimeout(250);
      const shot = { '/': 'home', '/cursos/locucion-profesional': 'curso', '/blog/como-ser-locutor-profesional-en-venezuela': 'artigo', '/pagina-que-no-existe': '404' }[route];
      if (shot) {
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
        await page.waitForTimeout(1800);
        await page.screenshot({ path: path.join(OUT, `${vp.nome}-${shot}.png`), caret: 'initial' });
      }
      r.rotas.push({ rota: route, status: resp.status(), ...m, trocaDiffs: m.troca?.diffs?.length ?? null, troca: undefined });
      r.violacoes.push(...(await collect(page)).map((v) => ({ rota: route, ...v })));
    }

    // ── Fluxos ──────────────────────────────────────────────────────────────
    const flow = async (nome, fn) => {
      try { await fn(); r.fluxos.push({ nome, ok: true }); } catch (e) { r.fluxos.push({ nome, ok: false, erro: String(e).slice(0, 300) }); }
      r.violacoes.push(...(await collect(page)).map((v) => ({ rota: `fluxo ${nome}`, ...v })));
    };
    const navLink = (href) => (vp.isMobile ? null : page.locator(`nav a[href="${href}"]`).first());

    await flow('spa-home-blog-artigo-voltar', async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      const entries0 = await page.evaluate(() => history.length);
      if (vp.isMobile) {
        await page.getByRole('button', { name: 'Menú principal' }).click();
        await page.locator('nav a[href="/blog"]').last().click();
      } else {
        await navLink('/blog').click();
      }
      await page.waitForURL(BASE + '/blog');
      await page.waitForFunction(() => document.title.startsWith('Blog de Locución'));
      const canon = await page.evaluate(() => document.querySelector('link[rel=canonical]').href);
      if (canon !== BASE + '/blog') throw new Error(`canonical após SPA: ${canon}`);
      await page.locator('a[href="/blog/como-mejorar-la-voz-y-la-diccion"]').first().click();
      await page.waitForURL(BASE + '/blog/como-mejorar-la-voz-y-la-diccion');
      await page.waitForFunction(() => document.querySelector('h1')?.textContent.includes('Cómo mejorar la voz'));
      const ld = await page.evaluate(() => JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'].some((n) => n['@type'] === 'BlogPosting'));
      if (!ld) throw new Error('JSON-LD do artigo não atualizou na navegação SPA');
      await page.goBack();
      await page.waitForURL(BASE + '/blog');
      await page.waitForFunction(() => document.querySelector('h1')?.textContent.includes('Blog de Locución'));
      const entries1 = await page.evaluate(() => history.length);
      if (entries1 <= entries0) throw new Error('histórico não cresceu');
    });

    await flow('secao-de-outra-pagina', async () => {
      await page.goto(BASE + '/blog/como-crear-un-podcast-profesional-desde-cero', { waitUntil: 'load' });
      if (vp.isMobile) {
        await page.getByRole('button', { name: 'Menú principal' }).click();
        await page.locator('nav a[href="/#courses"]').last().click();
      } else {
        await navLink('/#courses').click();
      }
      await page.waitForURL(BASE + '/#courses');
      await page.waitForTimeout(1500);
      const top = await page.evaluate(() => document.getElementById('courses').getBoundingClientRect().top);
      if (Math.abs(top) > 160) throw new Error(`#courses não está no topo (top=${Math.round(top)})`);
    });

    await flow('breadcrumb-cursos', async () => {
      await page.goto(BASE + '/cursos/oratoria', { waitUntil: 'load' });
      await page.locator('nav[aria-label="Ruta de navegación"] a[href="/#courses"]').click();
      await page.waitForURL(BASE + '/#courses');
      await page.waitForTimeout(1500);
      const top = await page.evaluate(() => document.getElementById('courses').getBoundingClientRect().top);
      if (Math.abs(top) > 160) throw new Error(`#courses não está no topo (top=${Math.round(top)})`);
    });

    await flow('link-direto-com-ancora', async () => {
      await page.goto(BASE + '/#community', { waitUntil: 'load' });
      // O navegador rola até a âncora depois do load, com scroll-behavior: smooth.
      await page.waitForTimeout(3000);
      const top = await page.evaluate(() => document.getElementById('community').getBoundingClientRect().top);
      if (Math.abs(top) > 160) throw new Error(`#community não está no topo (top=${Math.round(top)})`);
    });

    await flow('abas-do-curso', async () => {
      await page.goto(BASE + '/cursos/locucion-profesional', { waitUntil: 'load' });
      for (const [aba, painel] of [['Contenido Académico (Pensum)', 'panel-pensum'], ['¿Qué vas a Lograr?', 'panel-outcomes'], ['Información del Curso', 'panel-info']]) {
        await page.getByRole('tab', { name: aba }).click();
        await page.waitForTimeout(300);
        const vis = await page.evaluate((id) => !document.getElementById(id).hidden && document.getElementById(id).getBoundingClientRect().height > 0, painel);
        if (!vis) throw new Error(`painel ${painel} não apareceu`);
      }
    });

    await flow('faq-visivel-igual-ao-schema', async () => {
      await page.goto(BASE + '/', { waitUntil: 'load' });
      const res = await page.evaluate(() => {
        const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'];
        const faq = graph.find((n) => n['@type'] === 'FAQPage');
        const section = document.getElementById('community').textContent;
        return { total: faq.mainEntity.length, faltando: faq.mainEntity.filter((q) => !section.includes(q.name) || !section.includes(q.acceptedAnswer.text)).map((q) => q.name) };
      });
      if (!res.total || res.faltando.length) throw new Error(`FAQ do schema fora da seção visível: ${res.faltando.join(' | ')}`);
    });

    await flow('404-volta-ao-inicio', async () => {
      const resp = await page.goto(BASE + '/pagina-que-no-existe', { waitUntil: 'load' });
      if (resp.status() !== 404) throw new Error(`status ${resp.status()}`);
      await page.getByRole('link', { name: 'Volver al Inicio' }).click();
      await page.waitForURL(BASE + '/');
      await page.waitForFunction(() => document.title.startsWith('Academia de Locución'));
      const robots = await page.evaluate(() => document.querySelector('meta[name=robots]').content);
      if (!robots.startsWith('index')) throw new Error(`robots após sair da 404: ${robots}`);
    });

    // O 301 de /blog/ → /blog é do nginx (provado com curl). Aqui o conteúdo
    // chega na URL com barra e o Router troca a URL pela canônica sem recarregar.
    await flow('barra-final-normalizada', async () => {
      await page.goto(BASE + '/blog/', { waitUntil: 'load' });
      await page.waitForFunction(() => location.pathname === '/blog');
      const hid = await page.evaluate(() => !!document.querySelector('#root h1')?.__ssrNode);
      if (!hid) throw new Error('não hidratou na URL com barra final');
    });

    // Antes da hidratação (bundle bloqueado): o que aparece no primeiro desenho.
    blockBundle = true;
    for (const [route, nome] of [['/', 'home'], ['/cursos/locucion-profesional', 'curso']]) {
      await page.goto(BASE + route, { waitUntil: 'load' });
      await page.waitForTimeout(300);
      await page.screenshot({ path: path.join(OUT, `${vp.nome}-${nome}-antes-do-js.png`), caret: 'initial' });
    }
    blockBundle = false;
    await collect(page);
    // O bundle abortado gera um erro de rede esperado: fica fora da contagem.
    // Esperados: o erro de rede do bundle abortado e o aviso do Chrome para todo
    // documento servido com status 404 (as páginas inexistentes testadas).
    const expected404 = new Set([...extra, '/pagina-que-no-existe'].map((p) => BASE + p));
    r.consoleErros = consoleMsgs.filter((c) => !/net::ERR_FAILED/.test(c.texto)
      && !(expected404.has(c.url) && /status of 404/.test(c.texto)));
    r.pageErrors = pageErrors;
    r.pedidos = requests;
    result.viewports.push(r);
    await context.close();
  }
  await browser.close();

  fs.writeFileSync(path.join(OUT, `e2e-prerender${TRUSTED_TYPES ? '-trusted-types' : ''}.json`), JSON.stringify(result, null, 2));
  let falhas = 0;
  for (const r of redirects) {
    console.log(`redirect ${r.de} → ${r.status} ${r.location || '-'} → ${r.statusFinal ?? '-'} ${r.ok ? 'ok' : 'FALHOU'}`);
    if (!r.ok) falhas++;
  }
  for (const v of result.viewports) {
    const ruins = v.rotas.filter((x) => {
      const esperado404 = !routes.includes(x.rota);
      return x.status !== (esperado404 ? 404 : 200) || x.h1.length !== 1 || !x.hidratou || x.dataSsRestante > 0 || x.trocaDiffs > 0 || x.overflowX
        || (!esperado404 && x.canonical !== (x.rota === '/' ? BASE + '/' : BASE + x.rota));
    });
    const fluxosRuins = v.fluxos.filter((f) => !f.ok);
    falhas += ruins.length + fluxosRuins.length + v.violacoes.length + v.consoleErros.length + v.pageErrors.length + v.pedidos.naoGet.length;
    console.log(`${v.viewport}: rotas=${v.rotas.length} hidratadas=${v.rotas.filter((x) => x.hidratou).length} trocaSemDiferença=${v.rotas.filter((x) => x.trocaDiffs === 0).length} violacoesCSP=${v.violacoes.length} consoleErros/avisos=${v.consoleErros.length} pageErrors=${v.pageErrors.length} fluxos=${v.fluxos.filter((f) => f.ok).length}/${v.fluxos.length} rotasComProblema=${ruins.length} abortados=${[...new Set(v.pedidos.abortados)].join(',') || '-'}`);
    for (const x of ruins) console.log('  rota:', JSON.stringify(x));
    for (const f of fluxosRuins) console.log('  fluxo:', JSON.stringify(f));
    for (const c of [...v.violacoes, ...v.consoleErros, ...v.pageErrors].slice(0, 10)) console.log('  ', JSON.stringify(c));
  }
  console.log(falhas ? `FALHOU (${falhas})` : 'OK');
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
