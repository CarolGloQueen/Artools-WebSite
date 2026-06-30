const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

// Extract CSS
const styleRegex = /<style>([\s\S]*?)<\/style>/;
const styleMatch = html.match(styleRegex);
if (styleMatch) {
    fs.writeFileSync('assets/css/styles.css', styleMatch[1].trim() + '\n');
    html = html.replace(styleMatch[0], '<link rel="stylesheet" href="assets/css/styles.css">');
}

// Extract JS
const scriptRegex = /<script>\s*document\.addEventListener\("DOMContentLoaded"([\s\S]*?)<\/script>/;
const scriptMatch = html.match(scriptRegex);
if (scriptMatch) {
    fs.writeFileSync('assets/js/main.js', 'document.addEventListener("DOMContentLoaded"' + scriptMatch[1].trim() + '\n');
    html = html.replace(scriptMatch[0], '<script src="assets/js/main.js"></script>');
}

fs.writeFileSync('index.html', html);
console.log('Extraction complete!');