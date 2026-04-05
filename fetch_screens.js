const fs = require('fs');
const https = require('https');
const path = require('path');

const screens = [
  {
    name: 'Home',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2MxYzBmOWM4YjI5YTRkNTBhYjYzYWM3ZDE3MmNmNmUyEgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  },
  {
    name: 'About',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2I2ODZiNzRhMzljNjQ4OWQ5NWUxZDMyNTA1NjcyMjM5EgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  },
  {
    name: 'Community',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2M1ZDc2NTIzNjIwYjQ3ZDliOWM2NzIwYjRhMTNhOTdkEgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  },
  {
    name: 'Learn',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2YyMGFlZjg3OTlhYTQwODlhZjJhOGU3ZjNmZmM4NmY1EgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  },
  {
    name: 'Tools',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzE0YTRlNGQ3ZmNlNDQ1MDE5OTQ1MDk1ZjkzZmI2YWQ0EgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  },
  {
    name: 'Budget Calculator',
    url: 'https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzJlNzk1MzFkNDdkMjRhNTJiNzM1N2E2MjA2M2FlYmM2EgsSBxD-3_OAiw8YAZIBJAoKcHJvamVjdF9pZBIWQhQxNjI4NDY1NzQ2OTMwNjg0MDgzOQ&filename=&opi=89354086'
  }
];

const downloadFile = (url, dest) => {
  return new Promise((resolve, reject) => {
    const request = https.get(url, (response) => {
      let data = '';
      response.on('data', (chunk) => {
        data += chunk;
      });
      response.on('end', () => {
        fs.writeFileSync(dest, data);
        console.log("Downloaded " + dest);
        resolve();
      });
    }).on('error', (err) => {
      console.error("Error downloading " + url, err);
      reject(err);
    });
  });
};

async function main() {
  const dir = path.join(__dirname, 'screens_html');
  if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
  }
  for(const screen of screens) {
    const filename = screen.name.replace(/\s+/g, '_') + '.html';
    await downloadFile(screen.url, path.join(dir, filename));
  }
}

main().catch(console.error);
