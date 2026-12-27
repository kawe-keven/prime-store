const fs = require('node:fs');
const path = require('node:path');

// Mantém os caminhos relativos dos scripts clássicos e das páginas HTML.
const root = path.resolve(__dirname, '..');
const destination = path.join(root, 'dist');
fs.mkdirSync(destination, { recursive: true });
for (const entry of ['index.html', 'admin.html', 'pages', 'src', 'public', 'content', 'robots.txt', 'sitemap.xml']) {
  fs.cpSync(path.join(root, entry), path.join(destination, entry), { recursive: true });
}
console.log('Vitrine estática preparada em dist/.');
