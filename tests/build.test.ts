import { execFile } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { afterAll, beforeAll, expect, test } from 'vitest';

const run = promisify(execFile);
const root = path.join(import.meta.dirname, '..');
// Inside of node_modules, so that the build finds its dependencies
const base = path.join(root, 'node_modules', '.glx-test');
let folder: string;

beforeAll(async () => {
  mkdirSync(base, { recursive: true });
  folder = mkdtempSync(path.join(base, 'build-'));
  const bin = path.join(root, 'node_modules', '.bin', 'tsdown');
  await run(bin, ['--out-dir', folder, '--no-dts'], { cwd: root });
}, 60_000);

afterAll(() => {
  rmSync(folder, { recursive: true, force: true });
});

// vitest loads modules in its own way, so this runs the build with Node.js
test.each([
  ['ES module', 'mjs', `import { ELogger } from './index.mjs';`],
  ['CommonJS', 'cjs', `const { ELogger } = require('./index.cjs');`],
])('writes a log as %s', async (_, type, load) => {
  const file = path.join(folder, `app.${type}`);
  const logs = path.join(folder, `logs-${type}`);
  writeFileSync(
    file,
    `${load}
const store = new Map([['GLOBAL_PATH_LOG', ${JSON.stringify(logs)}]]);
const logger = new ELogger({ getConfigStore: () => store });
logger.info('channel', 'hello log');
`,
  );
  await run(process.execPath, [file]);
  expect(readFileSync(path.join(logs, 'main.log'), 'utf8')).toContain(
    'hello log',
  );
});
