// Copies the sql.js WebAssembly engine into public/ so `vite build` ships it
// with the site. Keeps the 660 KB binary out of git.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const source = require.resolve('sql.js/dist/sql-wasm.wasm');
const target = join(process.cwd(), 'public', 'sql-wasm.wasm');

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
console.log(`copy-wasm: ${source} -> ${target}`);
