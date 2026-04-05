const fs = require('fs');
const path = require('path');

const screensDir = path.join(__dirname, 'screens_html');
const appDir = path.join(__dirname, 'src', 'app');

const files = [
  { name: 'About.html', route: 'about' },
  { name: 'Community.html', route: 'community' },
  { name: 'Learn.html', route: 'learn' },
  { name: 'Tools.html', route: 'tools' },
  { name: 'Budget_Calculator.html', route: 'budget-calculator' }
];

function htmlToReact(html, routeName) {
  // Extract body content
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  let content = bodyMatch ? bodyMatch[1] : html;

  // Conversions
  // Change class to className
  content = content.replace(/class=/g, 'className=');
  // Change style tags loosely (anything with style="something" gets omitted or converted loosely)
  content = content.replace(/style="([^"]*)"/g, (match, styleString) => {
    // Very basic mapping for font-variation-settings and similar
    if(styleString.includes("font-variation-settings")) {
      return `style={{ fontVariationSettings: "'FILL' 1" }}`;
    }
    return ''; // strip others or implement complex converter
  });
  
  // Self close void elements
  content = content.replace(/<img([^>]*)>/g, (match, attrs) => {
    return attrs.endsWith('/') ? match : `<img${attrs} />`;
  });
  content = content.replace(/<input([^>]*)>/g, (match, attrs) => {
    return attrs.endsWith('/') ? match : `<input${attrs} />`;
  });
  content = content.replace(/<br>/g, '<br />');

  // Convert HTML comments to JSX comments
  content = content.replace(/<!--([\s\S]*?)-->/g, '{/* $1 */}');
  
  // specific attributes
  content = content.replace(/tabindex=/g, 'tabIndex=');
  content = content.replace(/readonly=/g, 'readOnly=');
  content = content.replace(/maxlength=/g, 'maxLength=');
  content = content.replace(/autocomplete=/g, 'autoComplete=');

  return `
import Link from 'next/link';

export default function ${routeName.replace(/-/g, '_')}Page() {
  return (
    <>
      ${content}
    </>
  );
}
`;
}

files.forEach(file => {
  const filePath = path.join(screensDir, file.name);
  if (fs.existsSync(filePath)) {
    const html = fs.readFileSync(filePath, 'utf8');
    const reactCode = htmlToReact(html, file.route);
    
    const routeDir = path.join(appDir, file.route);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    fs.writeFileSync(path.join(routeDir, 'page.tsx'), reactCode);
    console.log(`Created route ${file.route}`);
  }
});
