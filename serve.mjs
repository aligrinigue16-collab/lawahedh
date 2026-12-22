import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
const types = {'.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.webp':'image/webp','.ttf':'font/ttf','.svg':'image/svg+xml'};
const port = Number(process.env.PORT || 4173);
createServer(async (req,res) => {
  const path = new URL(req.url, 'http://localhost').pathname;
  const file = path === '/' ? '/index.html' : path;
  try {
    if (!/^\/(assets\/)?[a-z0-9_-]+\.[a-z]+$/i.test(file) || !types[extname(file)]) throw Error();
    const data = await readFile(new URL('./dist' + file, import.meta.url));
    res.writeHead(200, {'Content-Type':types[extname(file)] + (file.endsWith('.html') ? '; charset=utf-8':'')});
    res.end(data);
  } catch {res.writeHead(404).end()}
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
