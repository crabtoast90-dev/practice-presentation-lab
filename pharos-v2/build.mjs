import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', write: false, target: 'es2022', legalComments: 'none' });
const js = r.outputFiles[0].text.replace(/<\/script/g, '<\\/script'); fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/pharos-academy-v2.html', fs.readFileSync('index.src.html', 'utf8').replace('/*APP*/', () => js)); console.log('dist/pharos-academy-v2.html', (fs.statSync('dist/pharos-academy-v2.html').size / 1024).toFixed(0) + ' KB');
