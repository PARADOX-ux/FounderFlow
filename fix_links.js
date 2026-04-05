const fs = require('fs');
const path = require('path');

const traverseDir = (dir) => {
  fs.readdirSync(dir).forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.lstatSync(fullPath).isDirectory()) {
      traverseDir(fullPath);
    } else if (file.endsWith('page.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Update the navbar links
      content = content.replace(/<a([^>]*)href="#"([^>]*)>Home<\/a>/g, '<Link$1href="/"$2>Home</Link>');
      content = content.replace(/<a([^>]*)href="#"([^>]*)>Learn<\/a>/g, '<Link$1href="/learn"$2>Learn</Link>');
      content = content.replace(/<a([^>]*)href="#"([^>]*)>Tools<\/a>/g, '<Link$1href="/tools"$2>Tools</Link>');
      content = content.replace(/<a([^>]*)href="#"([^>]*)>Community<\/a>/g, '<Link$1href="/community"$2>Community</Link>');
      content = content.replace(/<a([^>]*)href="#"([^>]*)>About<\/a>/g, '<Link$1href="/about"$2>About</Link>');

      // Also ensure Link is imported if not already there, just once at the top
      if (content.includes('<Link') && !content.includes('import Link')) {
        content = "import Link from 'next/link';\n" + content;
      }

      fs.writeFileSync(fullPath, content, 'utf8');
      console.log('Fixed links in ' + fullPath);
    }
  });
};

traverseDir(path.join(__dirname, 'src', 'app'));
