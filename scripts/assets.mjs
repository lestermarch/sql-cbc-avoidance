import { createHash } from 'node:crypto';

export function prepareAssets(files) {
  const hash = createHash('sha256');
  for (const [name, content] of [...files].sort(([a], [b]) => a.localeCompare(b))) {
    hash.update(name).update('\0').update(content).update('\0');
  }
  const version = hash.digest('hex').slice(0, 16);
  return new Map([...files].map(([name, content]) => {
    let output = content;
    if (name.endsWith('.js')) {
      output = output.replace(/(\bfrom\s+['"])(\.[^'"]+)(['"])/g,
        (_, prefix, url, quote) => `${prefix}${url.split('?')[0]}?v=${version}${quote}`);
    } else if (name === 'index.html') {
      output = output.replace(/((?:href|src)="\.\/(?:styles\.css|favicon\.svg|src\/app\.js))(?:\?[^"]*)?(")/g,
        (_, prefix, quote) => `${prefix}?v=${version}${quote}`);
    }
    return [name, output];
  }));
}
