import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { prepareAssets } from './assets.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'dist');
await mkdir(output, { recursive: true });
const modules = (await readdir(path.join(root, 'src'))).filter(name => name.endsWith('.js'));
const names = ['index.html', 'styles.css', 'favicon.svg', ...modules.map(name => path.join('src', name))];
const files = new Map(await Promise.all(names.map(async name => [name, await readFile(path.join(root, name), 'utf8')])));
for (const [name, content] of prepareAssets(files)) {
  const destination = path.join(output, name);
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, content);
}
console.log('Static site built in dist.');
