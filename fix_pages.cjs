const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, 'src', 'app');

function walk(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            walk(fullPath);
        } else if (file.endsWith('.tsx') && file !== 'layout.tsx' && file !== 'globals.css') {
            let content = fs.readFileSync(fullPath, 'utf8');
            
            // Remove any remaining `export default function Name({ })`
            content = content.replace(/export\s+default\s+function\s+(\w+)\s*\(\s*\{.*?\}\s*\)\s*\{/g, 'export default function $1() {');
            
            // Inject useLang if lang is used
            if (content.includes('lang') && !content.includes('useLang')) {
                // Find where to inject import
                const importMatch = content.match(/import\s+.*?['"].*?['"];?\n/);
                if (importMatch) {
                    content = content.replace(importMatch[0], importMatch[0] + `import { useLang } from '@/components/LangProvider';\n`);
                } else {
                    content = `import { useLang } from '@/components/LangProvider';\n` + content;
                }
                
                // Find component start to inject hook
                content = content.replace(/export\s+default\s+function\s+(\w+)\s*\([^)]*\)\s*\{/, (match) => {
                    return match + '\n  const { lang, setLang } = useLang();\n';
                });
            }
            
            fs.writeFileSync(fullPath, content);
        }
    }
}
walk(appDir);
console.log('Pages fixed');
