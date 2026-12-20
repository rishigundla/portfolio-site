// Writes scripts/thumb-sources/manifest.txt for make-thumbs.ps1: one line per
// project, "<slug><TAB><absolute path of the original image>". GitHub hosted
// originals must already be downloaded to scripts/thumb-sources/<slug>.png.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const { projects } = await import(pathToFileURL(path.join(root, 'src/data/projects.js')).href)
const dir = path.join(root, 'scripts/thumb-sources')
fs.mkdirSync(dir, { recursive: true })
const missing = []
const lines = projects.map((p) => {
  const src = p.thumbnail.startsWith('http')
    ? path.join(dir, `${p.slug}.png`)
    : path.join(root, 'public', p.thumbnail)
  if (!fs.existsSync(src)) missing.push(`${p.slug}: ${src}`)
  return `${p.slug}\t${src}`
})
if (missing.length) {
  console.error(`Missing originals:\n${missing.join('\n')}`)
  process.exit(1)
}
fs.writeFileSync(path.join(dir, 'manifest.txt'), `${lines.join('\n')}\n`)
console.log(`${lines.length} lines written`)
