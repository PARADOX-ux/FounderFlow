const fs = require('fs');
const path = require('path');

const traverseDir = (dir) => {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (file.endsWith('page.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // We need to ensure every <Link> that wraps block content acts as a block/inline-block
      // Specifically target <Link href="/login" className="...
      content = content.replace(/<Link([^>]*)className="([^"]*)"([^>]*)>/g, (match, prefix, classNames, suffix) => {
        // If it already has a layout class, skip it
        if (/\b(flex|inline-flex|block|inline-block|grid|hidden)\b/.test(classNames)) {
          return match;
        }
        // If it's a structural or w-full element, use block
        if (classNames.includes('w-full')) {
          return `<Link${prefix}className="block ${classNames}"${suffix}>`;
        }
        // Otherwise inline-block to preserve button physics
        return `<Link${prefix}className="inline-block ${classNames}"${suffix}>`;
      });

      fs.writeFileSync(fullPath, content, 'utf8');
      console.log('Fixed block layouts in ' + fullPath);
    }
  });
};

traverseDir(path.join(__dirname, 'src', 'app'));
