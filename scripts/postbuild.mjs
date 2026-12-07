// Strips hidden files and source maps from the build output before upload.
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

function clean(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (name.startsWith('.') || name.endsWith('.map')) {
      rmSync(path, { recursive: true, force: true })
      continue
    }
    if (statSync(path).isDirectory()) clean(path)
  }
}

const dist = new URL('../dist', import.meta.url).pathname
clean(dist)

// Give GitHub Pages real directory indexes for the client-side routes, so a
// direct request to /projects or /about returns 200 instead of falling back
// to the 404 page. App.tsx removes the trailing slash after the first render.
const routes = {
  projects: {
    title: 'Projects — Xyrus Babao',
    description:
      'Hardware, firmware and web builds by Xyrus Babao, including tab5-rfhunter, Surge Sentinel and the Terminal Portfolio.',
  },
  about: {
    title: 'About — Xyrus Babao',
    description:
      'Xyrus Babao is a student at Paraparaumu College building hardware and software projects. Read his background, hobbies and the languages he has learnt.',
  },
}

for (const [route, meta] of Object.entries(routes)) {
  const directory = join(dist, 'client', route)
  mkdirSync(directory, { recursive: true })
  const html = readFileSync(join(dist, 'client', 'index.html'), 'utf8')
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${meta.description}$2`)
  writeFileSync(join(directory, 'index.html'), html)
}
