const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('arquivos locais referenciados pelas páginas existem no build', () => {
  const dist = path.join(root, 'dist');
  const pages = ['index.html', ...fs.readdirSync(path.join(dist, 'pages'))
    .filter(name => name.endsWith('.html')).map(name => `pages/${name}`)];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(dist, page), 'utf8');
    for (const match of html.matchAll(/(?:src|href)=["']([^"']+)["']/g)) {
      const url = match[1];
      if (/^(?:[a-z]+:|\/\/|#)/i.test(url)) continue;
      const relative = url.split(/[?#]/)[0];
      if (!relative) continue;
      const target = relative.startsWith('/') ? path.join(dist, relative.slice(1))
        : path.resolve(dist, path.dirname(page), relative);
      assert.ok(fs.existsSync(target), `${page}: ${url}`);
    }
  }
});

test('fotografias editoriais locais estão no build', () => {
  for (let i = 1; i <= 9; i++) {
    const name = `post-${String(i).padStart(2, '0')}.jpg`;
    assert.ok(fs.existsSync(path.join(root, 'dist/public/assets/instagram', name)));
  }
});

test('conteúdo publicado contém produtos e imagens disponíveis', () => {
  const site = JSON.parse(fs.readFileSync(path.join(root, 'dist/content/site.json'), 'utf8'));
  assert.ok(Array.isArray(site.products));
  assert.ok(Array.isArray(site.collections));
  assert.ok(Array.isArray(site.sections));
  for (const product of site.products) {
    assert.equal(product.inquiryOnly, true);
    assert.ok(product.price == null || (Number.isFinite(product.price) && product.price >= 0));
    if (product.image?.startsWith('/')) {
      assert.ok(fs.existsSync(path.join(root, 'dist', product.image.slice(1))));
    }
  }
});
