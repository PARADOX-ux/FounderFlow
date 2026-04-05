const fs = require('fs');
const path = require('path');

const traverseDir = (dir) => {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (file.endsWith('page.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Convert ALL remaining <button> blocks into <Link href="/login"> and </Link>
      // We process line-by-line or char by char robustly
      content = content.replace(/<button\s([^>]*)>([\s\S]*?)<\/button>/g, '<Link href="/login" $1>$2</Link>');
      
      // Make SURE all material-symbols-outlined inside Links have pointer-events-none!
      content = content.replace(/<span className="material-symbols-outlined([^"]*)"/g, '<span className="material-symbols-outlined pointer-events-none$1"');

      // Import Link if needed
      if (content.includes('<Link') && !content.includes('import Link')) {
        content = "import Link from 'next/link';\n" + content;
      }

      fs.writeFileSync(fullPath, content, 'utf8');
    }
  });
};

traverseDir(path.join(__dirname, 'src', 'app'));
console.log('Done transforming dead buttons into functional Links!');
