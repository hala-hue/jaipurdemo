// Package only browser assets. The localhost server is not a Vercel function.
const fs = require('node:fs');
const path = require('node:path');
const output = path.join(__dirname, 'dist');
fs.mkdirSync(output, { recursive: true });
for (const entry of ['index.html', 'mobile.css', 'favicon.svg', 'assets', '__l5e']) {
  fs.cpSync(path.join(__dirname, entry), path.join(output, entry), { recursive: true });
}
console.log('Static website built in dist/');
