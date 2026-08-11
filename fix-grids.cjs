const fs = require('fs');
const path = require('path');

const dir = 'g:/Freelance Projects/Projects/Atomic/eaea-website';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace grid 2
  content = content.replace(/style="display:\s*grid;\s*grid-template-columns:\s*1fr\s+1fr;\s*(gap:[^"]+)"/g, 'class="grid grid-2" style="$1"');
  // With align items etc.
  content = content.replace(/<div style="display:\s*grid;\s*grid-template-columns:\s*1fr\s+1fr;\s*(.*?)"/g, '<div class="grid grid-2" style="$1"');
  
  // Replace grid 3
  content = content.replace(/<div style="display:\s*grid;\s*grid-template-columns:\s*1fr\s+1fr\s+1fr;\s*(.*?)"/g, '<div class="grid grid-3" style="$1"');

  // Replace grid 4
  content = content.replace(/<div class="fade-in" style="display:\s*grid;\s*grid-template-columns:\s*repeat\(4,\s*1fr\);\s*(.*?)"/g, '<div class="grid grid-4 fade-in" style="$1"');

  // Replace grid 2 in contact.html (2fr 1fr) -> this is trickier. Let's make a grid-2-contact class or just let it stack on mobile.
  // We can add a media query in style.css for contact-grid.
  content = content.replace(/<div class="grid" style="grid-template-columns:\s*2fr\s+1fr;\s*(.*?)"/g, '<div class="grid grid-contact" style="$1"');

  fs.writeFileSync(filePath, content);
});

console.log('Fixed grids in HTML files.');
