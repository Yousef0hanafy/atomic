const fs = require('fs');
const files = ['about.html', 'centers.html', 'contact.html', 'research.html', 'services.html', 'training.html', 'index.html'];
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  content = content.replace(/<body style="background-color: #0a1628; color: #ffffff;">/g, '<body>');
  fs.writeFileSync(f, content);
});
console.log('Removed broken inline body styles.');
