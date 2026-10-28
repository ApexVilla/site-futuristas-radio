const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');

const dist = path.resolve(process.env.SECURITY_DIST || path.join(__dirname, '../dist'));
const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

test('production HTML executes only bundled local JavaScript', () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.length > 0, 'application entry is present');
  for (const [, attributes, body] of scripts) {
    // Dados estruturados (JSON-LD) não executam e não passam pela script-src da CSP.
    if (/\btype=["']application\/ld\+json["']/i.test(attributes)) {
      assert.ok(!/\bsrc=/i.test(attributes), 'JSON-LD is inline data, never a remote script');
      assert.doesNotThrow(() => JSON.parse(body), 'JSON-LD block is valid JSON');
      continue;
    }
    const src = attributes.match(/\bsrc=["']([^"']+)["']/i)?.[1];
    assert.ok(src?.startsWith('/assets/'), 'script must be a local bundled asset');
    assert.ok(fs.existsSync(path.join(dist, src)), 'referenced script exists');
    assert.equal(body.trim(), '', 'no inline executable or remote import map');
  }
});

test('production ships compiled local CSS without browser Tailwind', () => {
  const stylesheets = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/gi)];
  const local = stylesheets.map(([tag]) => tag.match(/href="(\/assets\/[^"?]+\.css)"/)?.[1]).filter(Boolean);
  assert.ok(local.length > 0, 'bundled stylesheet is present');
  const css = local.map(file => fs.readFileSync(path.join(dist, file), 'utf8')).join('\n');
  assert.ok(css.includes('.bg-vinotinto'), 'site theme has been compiled');
  assert.ok(!css.includes('@tailwind'), 'Tailwind directives are resolved at build time');
  assert.ok(!html.includes('cdn.tailwindcss.com'));
  assert.ok(!html.includes('esm.sh/'));
});

test('public build excludes source maps and development/configuration files', () => {
  const files = fs.readdirSync(dist, { recursive: true });
  const forbidden = files.filter(file => /(?:^|[/\\])(?:\.env(?:\..*)?|\.git|node_modules|package(?:-lock)?\.json|(?:vite|tailwind|postcss)\.config\.[^/]+)$|\.(?:map|tsx?|cjs)$/i.test(file));
  assert.deepEqual(forbidden, []);
});
