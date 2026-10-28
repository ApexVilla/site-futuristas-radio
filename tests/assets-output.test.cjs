// Ativos do build: fontes locais, imagens WebP do manifesto, icones e imagem social.
// Uso: SECURITY_DIST=<dist> node --test tests/assets-output.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const root = path.resolve(__dirname, '..');
const dist = path.resolve(process.env.SECURITY_DIST || path.join(root, 'dist'));
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const exists = url => fs.existsSync(path.join(dist, decodeURIComponent(url.split('?')[0])));

test('fonts are self-hosted and preloaded from bundled assets', () => {
  assert.ok(!/fonts\.(googleapis|gstatic)\.com/.test(html), 'no Google Fonts request in the HTML');
  const preloads = [...html.matchAll(/<link\b[^>]*rel="preload"[^>]*as="font"[^>]*>/g)].map(([tag]) => tag);
  assert.ok(preloads.length >= 2, 'Montserrat and Playfair Display are preloaded');
  for (const tag of preloads) {
    const href = tag.match(/href="([^"]+)"/)[1];
    assert.match(href, /^\/assets\/.+\.woff2$/);
    assert.ok(exists(href), `${href} exists`);
    assert.ok(/\bcrossorigin\b/.test(tag), 'font preload needs crossorigin');
  }
  const css = fs.readdirSync(path.join(dist, 'assets')).filter(f => f.endsWith('.css'))
    .map(f => fs.readFileSync(path.join(dist, 'assets', f), 'utf8')).join('\n');
  for (const family of ['Montserrat', 'Playfair Display']) assert.ok(css.includes(`font-family:${family}`) || css.includes(`font-family:"${family}"`), family);
  for (const [, url] of css.matchAll(/url\(([^)]+\.woff2)\)/g)) assert.ok(exists(url), `${url} exists`);
});

test('every WebP in the image manifest and its srcset variants exists', () => {
  const manifest = fs.readFileSync(path.join(root, 'images.ts'), 'utf8');
  const entries = [...manifest.matchAll(/'(\/img\/[^']+\.webp)': \[(\d+), (\d+), \[([^\]]*)\]\]/g)];
  assert.ok(entries.length > 0, 'manifest has entries');
  for (const [, src, , , smaller] of entries) {
    assert.ok(exists(src), `${src} exists`);
    for (const w of smaller.split(',').map(s => s.trim()).filter(Boolean)) {
      const variant = src.replace(/\.webp$/, `-${w}.webp`);
      assert.ok(exists(variant), `${variant} exists`);
    }
  }
  const data = fs.readFileSync(path.join(root, 'data.ts'), 'utf8');
  for (const [, src] of data.matchAll(/image: '([^']+)'/g)) {
    assert.ok(manifest.includes(`'${src}'`), `${src} from data.ts is in the manifest`);
  }
});

test('optimized images stay within the weight budget', () => {
  for (const file of fs.readdirSync(path.join(dist, 'img'))) {
    const kib = fs.statSync(path.join(dist, 'img', file)).size / 1024;
    assert.ok(kib <= 200, `${file} has ${kib.toFixed(0)} KiB`);
  }
});

test('icons, web manifest and social image are published', () => {
  const linked = [...html.matchAll(/<link\b[^>]*rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"/g)].map(m => m[1]);
  assert.ok(linked.includes('/favicon.ico') && linked.includes('/apple-touch-icon.png') && linked.includes('/site.webmanifest'));
  for (const href of linked) assert.ok(exists(href), `${href} exists`);
  assert.match(html, /<meta name="theme-color" content="#121316"/);
  const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'site.webmanifest'), 'utf8'));
  assert.ok(manifest.icons.some(i => i.purpose === 'maskable'));
  for (const icon of manifest.icons) assert.ok(exists(icon.src), `${icon.src} exists`);
  const og = fs.readFileSync(path.join(dist, 'og-image.jpg'));
  assert.ok(og.length < 300 * 1024, 'og-image.jpg under 300 KiB');
  // Dimensoes do JPEG pelo marcador SOF.
  let i = 2;
  while (i < og.length && !(og[i] === 0xff && og[i + 1] >= 0xc0 && og[i + 1] <= 0xc2)) i += 2 + og.readUInt16BE(i + 2);
  assert.deepEqual([og.readUInt16BE(i + 7), og.readUInt16BE(i + 5)], [1200, 630]);
});
