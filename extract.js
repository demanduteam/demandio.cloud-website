const fs = require('fs');
const js = fs.readFileSync('/app/applet/dist/assets/index-BmIMTok9.js', 'utf-8');
const matches = js.match(/"([^"\\]*(\\.[^"\\]*)*)"/g);
const texts = matches ? matches.map(m => m.slice(1, -1)).filter(s => s.length > 20 && !s.includes('function') && !s.includes('<svg') && !s.match(/^[a-zA-Z0-9_\-\.\/]+$/)) : [];
fs.writeFileSync('extracted_texts.txt', [...new Set(texts)].join('\n'));
console.log('done');
