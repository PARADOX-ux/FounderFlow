const fs = require('fs');
const path = require('path');

const traverseDir = (dir) => {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (file.endsWith('page.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      // Change Login button to a Link
      content = content.replace(
        /<button ([^>]*)>Login<\/button>/g,
        '<Link href="/login" $1>Login</Link>'
      );
      
      // Change Get Started button to a Link
      content = content.replace(
        /<button([^>]*)>Get Started<\/button>/g,
        '<Link href="/learn" $1>Get Started</Link>'
      );

      fs.writeFileSync(fullPath, content, 'utf8');
      console.log('Fixed auth buttons in ' + fullPath);
    }
  });
};

traverseDir(path.join(__dirname, 'src', 'app'));
