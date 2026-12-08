// Renders the page to static HTML after `vite build`, so the site works before JavaScript loads.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const template = await readFile(`${root}dist/index.html`, 'utf8')
const { render } = await import(pathToFileURL(`${root}dist-server/entry-server.js`).href)

if (!template.includes('<!--app-->')) throw new Error('dist/index.html has no <!--app--> placeholder')
await writeFile(`${root}dist/index.html`, template.replace('<!--app-->', render()))
await rm(`${root}dist-server`, { recursive: true, force: true })
console.log('Prerendered dist/index.html')
