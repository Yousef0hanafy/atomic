const fs = require('fs');
const path = require('path');

const dir = 'g:/Freelance Projects/Projects/Atomic/eaea-website';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/<link rel="icon" type="image\/svg\+xml" href="\/favicon\.svg" \/>/g, '<link rel="icon" type="image/png" href="/EAEA_Logo.png" />');

  fs.writeFileSync(filePath, content);
});

console.log('Updated favicon in HTML files.');
