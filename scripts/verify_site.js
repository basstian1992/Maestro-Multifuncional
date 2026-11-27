const fs = require('fs');
const path = require('path');

function getHtmlFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat && stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'scripts') {
        results = results.concat(getHtmlFiles(fullPath));
      }
    } else if (file.endsWith('.html')) {
      results.push(fullPath);
    }
  });
  return results;
}

const htmlFiles = getHtmlFiles('.');
console.log(`Found ${htmlFiles.length} HTML files.`);

let errors = 0;

htmlFiles.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  const fileDir = path.dirname(file);

  // Match src="..." and href="..."
  const regex = /(?:src|href)=["']([^"']+)["']/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    let target = match[1];
    
    // Ignore external links, mailto, tel, anchor hashes, javascript
    if (target.startsWith('http://') || 
        target.startsWith('https://') || 
        target.startsWith('mailto:') || 
        target.startsWith('tel:') || 
        target.startsWith('#') ||
        target.startsWith('javascript:')) {
      continue;
    }

    // Strip anchor hashes or query params
    target = target.split('#')[0].split('?')[0];
    if (!target) continue;

    // Resolve path relative to file
    const resolvedPath = path.resolve(fileDir, target);

    if (!fs.existsSync(resolvedPath)) {
      console.error(`[ERROR] In ${file}: referenced file not found -> ${target} (resolved: ${resolvedPath})`);
      errors++;
    }
  }
});

if (errors === 0) {
  console.log('✅ ALL HTML links, scripts, and images exist on disk without 404 errors!');
} else {
  console.error(`❌ Total missing references found: ${errors}`);
  process.exit(1);
}
