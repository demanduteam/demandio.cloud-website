const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');
const appDir = path.join(__dirname, 'src', 'app');

if (!fs.existsSync(appDir)) fs.mkdirSync(appDir, { recursive: true });

const pages = fs.readdirSync(pagesDir).filter(f => f.endsWith('.tsx'));

for (const page of pages) {
    const pageName = page.replace('.tsx', '');
    const isHome = pageName === 'Home';
    const targetDir = isHome ? appDir : path.join(appDir, pageName.toLowerCase());
    if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
    
    let content = fs.readFileSync(path.join(pagesDir, page), 'utf8');
    
    // Replace react-router-dom Link with next/link
    content = content.replace(/import\s+{([^}]*?Link[^}]*?)}\s+from\s+['"]react-router-dom['"];?/g, (match, imports) => {
        let newImports = imports.replace(/Link,?\s*/, '').trim();
        let res = `import Link from 'next/link';\n`;
        if (newImports && newImports !== '{}') res += `import { ${newImports} } from 'react-router-dom';\n`;
        return res;
    });
    
    content = content.replace(/<Link\s+to=/g, '<Link href=');
    content = content.replace(/<Link\s+([^>]*?)\s+to=/g, '<Link $1 href=');
    
    // Add "use client" since they use state/hooks/useLang
    content = `'use client';\n\n` + content;
    
    // Handle lang props manually where possible
    content = content.replace(/lang\s*:\s*string\s*,\s*setLang\s*:\s*\(l:\s*string\s*\)\s*=>\s*void/, '');
    content = content.replace(/lang,\s*setLang/g, ''); // Will need fixing but a start
    
    fs.writeFileSync(path.join(targetDir, 'page.tsx'), content);
}
console.log('Pages moved');
