const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');
const { test } = require('node:test');
const ts = require('typescript');

const projectRoot = path.resolve(__dirname, '..');
const configPath = path.join(projectRoot, 'vite.config.ts');
const sourcePath = process.env.SECURITY_CONFIG_SOURCE || configPath;
const sentinel = 'synthetic-private-key-prj328-not-a-credential';
const esbuild = createRequire(require.resolve('vite/package.json'))('esbuild');

// Evaluate only this config. Real environment files and plugin code are never loaded.
function resolveConfig(mode) {
  const envReads = [];
  const reactPlugin = { name: 'react-test-plugin' };
  const modules = {
    path,
    vite: {
      defineConfig: (config) => config,
      loadEnv: (...args) => {
        envReads.push(args);
        return { GEMINI_API_KEY: sentinel };
      },
    },
    '@vitejs/plugin-react': () => reactPlugin,
  };
  const compiled = ts.transpileModule(fs.readFileSync(sourcePath, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  });
  const module = { exports: {} };
  const context = vm.createContext({
    module,
    exports: module.exports,
    __dirname: projectRoot,
    require: (name) => {
      assert.ok(Object.hasOwn(modules, name), `Unexpected config import: ${name}`);
      return modules[name];
    },
  });
  new vm.Script(compiled.outputText, { filename: configPath }).runInContext(context);
  const exported = module.exports.default;
  const config = typeof exported === 'function'
    ? exported({ command: mode === 'production' ? 'build' : 'serve', mode })
    : exported;
  return { config, envReads, reactPlugin };
}

for (const mode of ['development', 'production']) {
  test(`${mode}: config does not load environment variables for private defines`, () => {
    const { envReads } = resolveConfig(mode);
    assert.equal(envReads.length, 0);
  });

  test(`${mode}: private API references cannot be replaced by a synthetic key`, () => {
    const { config } = resolveConfig(mode);
    const source = 'console.log(process.env.API_KEY, process.env.GEMINI_API_KEY);';
    const transformed = esbuild.transformSync(source, {
      define: config.define || {},
      loader: 'js',
    }).code;
    assert.ok(!transformed.includes(sentinel));
    assert.ok(transformed.includes('process.env.API_KEY'));
    assert.ok(transformed.includes('process.env.GEMINI_API_KEY'));
    assert.equal(config.define?.['process.env.API_KEY'], undefined);
    assert.equal(config.define?.['process.env.GEMINI_API_KEY'], undefined);
  });

  test(`${mode}: local servers use loopback; React plugin and alias are preserved`, () => {
    const { config, reactPlugin } = resolveConfig(mode);
    assert.equal(config.server.port, 3000);
    assert.equal(config.server.host, '127.0.0.1');
    assert.equal(config.preview.host, '127.0.0.1');
    assert.equal(config.plugins.length, 1);
    assert.equal(config.plugins[0], reactPlugin);
    assert.equal(config.resolve.alias['@'], projectRoot);
  });
}
