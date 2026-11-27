const fs = require('fs');
const path = require('path');

const toggleBtnHtml = `<button class="theme-toggle-btn" id="themeToggle" aria-label="Cambiar modo claro u oscuro" title="Cambiar tema">
          <svg class="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          <svg class="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
        </button>`;

function getAllHtml(dir) {
  let list = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    if (e.name === 'node_modules' || e.name === '.git' || e.name === 'scripts') continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) list = list.concat(getAllHtml(full));
    else if (e.name.endsWith('.html')) list.push(full);
  }
  return list;
}

const files = getAllHtml('.');
files.forEach(f => {
  if (f === 'index.html' || f.includes('como-instalar-y-calzar') || f.includes('guia-gasfiteria-basica') || f.includes('como-construir-cobertizos')) {
    return; // Already has updated header
  }

  let content = fs.readFileSync(f, 'utf8');

  // 1. Tagline: Iván Alarcón Atenas • Ing. Agrónomo -> Iván Alarcón Atenas
  content = content.replace(/<span class="brand-tagline">Iván Alarcón Atenas • Ing\. Agrónomo<\/span>/g, '<span class="brand-tagline">Iván Alarcón Atenas</span>');

  // 2. Add Theme Toggle button into nav-actions if not present
  if (!content.includes('id="themeToggle"')) {
    content = content.replace('<div class="nav-actions">', `<div class="nav-actions">\n        ${toggleBtnHtml}`);
  }

  // 3. Guías SEO -> Guías para Maestros
  content = content.replace(/Guías SEO/g, 'Guías para Maestros');

  fs.writeFileSync(f, content, 'utf8');
  console.log(`Updated ${f}`);
});
console.log('All headers updated.');
