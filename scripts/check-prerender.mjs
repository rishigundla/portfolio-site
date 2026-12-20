// Fails unless every address has its own prerendered file with its own title.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve(import.meta.dirname, '..', 'dist')
const ssr = path.resolve(import.meta.dirname, '..', 'dist-ssr', 'entry-server.js')
const { allPaths, getRoute } = await import(pathToFileURL(ssr).href)
let failed = 0
for (const url of allPaths()) {
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, url, 'index.html')
  const problems = []
  if (!fs.existsSync(file)) problems.push('missing file')
  else {
    const html = fs.readFileSync(file, 'utf8')
    const title = getRoute(url).title.replace(/&/g, '&amp;')
    if (!html.includes(`<title>${title}</title>`)) problems.push('wrong title')
    if (/<div id="root">\s*<\/div>/.test(html) || html.includes('<!--app-html-->')) problems.push('empty root')
  }
  if (problems.length) failed++
  console.log(`${problems.length ? 'FAIL' : 'OK  '} ${url}${problems.length ? ` (${problems.join(', ')})` : ''}`)
}
if (!fs.existsSync(path.join(dist, '404.html'))) { failed++; console.log('FAIL /404.html missing') }
if (failed) { console.error(`${failed} problems`); process.exit(1) }
console.log('all pages OK')
