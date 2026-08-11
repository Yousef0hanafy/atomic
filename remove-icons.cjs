const fs = require('fs');
const path = require('path');

const dir = 'g:/Freelance Projects/Projects/Atomic/eaea-website';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove service-card__icon lines completely
  content = content.replace(/\s*<div class="service-card__icon".*?>.*?<\/div>/g, '');

  fs.writeFileSync(filePath, content);
});

console.log('Removed emoji icons from HTML files.');
