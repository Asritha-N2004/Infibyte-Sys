import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { pages, layout } from '../src/pages.js'

for (const page of pages) {
  const filename = join('.site', page.path === '/404.html' ? '404.html' : page.path.slice(1) + 'index.html')
  await mkdir(dirname(filename), { recursive: true })
  await writeFile(filename, layout(page))
}

await Promise.all(['client.js', 'styles.css'].map(file => copyFile(join('src', file), join('.site', file))))
