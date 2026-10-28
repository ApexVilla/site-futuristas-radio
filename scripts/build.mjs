#!/usr/bin/env node
// Build de produção com pré-renderização.
//
//   node scripts/build.mjs --outDir /caminho/fora/do/dist     (ou BUILD_OUT_DIR=/caminho)
//
// 1. vite build do cliente no diretório de saída;
// 2. vite build --ssr de entry-server.tsx em node_modules/.cache (nunca no dist);
// 3. pré-renderiza cada rota de lib/routes.ts + 404.html e gera sitemap.xml,
//    robots.txt, llms.txt, llms-full.txt e .well-known/security.txt.
//
// ATENÇÃO: o dist/ desta pasta é a produção (montado no Nginx). Sem
// --outDir/BUILD_OUT_DIR o script recusa escrever nele; para isso é preciso
// ALLOW_LIVE_DIST=1 e autorização do dono (ver CLAUDE.md).

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { prerender } from './prerender.mjs';

process.env.NODE_ENV ??= 'production';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const parseOutDir = (argv) => {
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--outDir' || a === '-o') return argv[i + 1];
    if (a.startsWith('--outDir=')) return a.slice('--outDir='.length);
    if (!a.startsWith('-')) return a;
  }
  return undefined;
};

const requested = parseOutDir(process.argv.slice(2)) || process.env.BUILD_OUT_DIR;
const liveDist = path.join(root, 'dist');
const outDir = path.resolve(root, requested || 'dist');

if (outDir === liveDist && process.env.ALLOW_LIVE_DIST !== '1') {
  console.error(
    `[build] Recusado: ${liveDist} é o docroot de produção.\n` +
    '        Use --outDir <dir> (ou BUILD_OUT_DIR) fora daqui e publique em fases,\n' +
    '        ou ALLOW_LIVE_DIST=1 com autorização explícita do dono.'
  );
  process.exit(2);
}
if (outDir === root || root.startsWith(outDir + path.sep)) {
  console.error(`[build] Diretório de saída inválido: ${outDir}`);
  process.exit(2);
}

const { build } = await import('vite');
const configFile = path.join(root, 'vite.config.ts');
const ssrDir = path.join(root, 'node_modules', '.cache', 'futuristas-prerender');

console.log(`[build] cliente → ${outDir}`);
await build({ root, configFile, logLevel: 'warn', build: { outDir, emptyOutDir: true } });

console.log('[build] entrada de pré-renderização (SSR)');
await build({
  root,
  configFile,
  logLevel: 'warn',
  publicDir: false,
  build: {
    ssr: path.join(root, 'entry-server.tsx'),
    outDir: ssrDir,
    emptyOutDir: true,
    minify: false,
    rollupOptions: { output: { entryFileNames: 'entry-server.mjs', format: 'es' } },
  },
});

const ssr = await import(`${pathToFileURL(path.join(ssrDir, 'entry-server.mjs')).href}?t=${Date.now()}`);
try {
  const report = await prerender({ ssr, outDir, root });
  console.log(`[build] ${report.pages.length} páginas pré-renderizadas + 404.html`);
  for (const p of report.pages) console.log(`        ${p.path.padEnd(58)} ${p.file}`);
  if (report.skipped.length) {
    console.log(`[build] rotas opcionais ainda sem página (ficam 404): ${report.skipped.join(', ')}`);
  }
  console.log(`[build] estilos de elemento: ${report.styles} regras em ${report.stylesheet}`);
  console.log(`[build] arquivos para robôs: ${report.files.join(', ')}`);
} finally {
  await fs.rm(ssrDir, { recursive: true, force: true });
}
