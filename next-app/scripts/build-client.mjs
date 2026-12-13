// Compiles the TypeScript browser scripts in src/client into public/*.js (same file names the pages already load).
import { build } from 'esbuild';
import fs from 'node:fs';
const dir = new URL('../src/client/', import.meta.url);
const entries = fs.readdirSync(dir).filter(f => f.endsWith('.ts') && !f.endsWith('.d.ts')).map(f => new URL(f, dir).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
await build({ entryPoints: entries, outdir: new URL('../public/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'), bundle: true, format: 'iife', target: 'es2019', charset: 'utf8', legalComments: 'none', logLevel: 'warning' });
console.log('built', entries.length, 'browser scripts');
