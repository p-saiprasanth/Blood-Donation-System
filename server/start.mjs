import { readFile } from 'node:fs/promises';
import { createDemoServer } from './api.mjs';

const assets = {};
for (const [route, file, type] of [
  ['/', '../demo/index.html', 'text/html; charset=utf-8'],
  ['/demo.css', '../demo/demo.css', 'text/css; charset=utf-8'],
  ['/demo.js', '../demo/demo.js', 'text/javascript; charset=utf-8'],
]) {
  assets[route] = { body: await readFile(new URL(file, import.meta.url)), type };
}
const port = Number(process.env.PORT ?? 3001);
if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('PORT must be between 1024 and 65535.');
createDemoServer({ assets }).listen(port, '127.0.0.1', () => {
  console.log('Fictional blood-donation demo: http://127.0.0.1:' + port);
});
