// Strips files the Sites uploader refuses (hidden files and source maps)
// from the build output, so `deploy.json` can point straight at dist/.
import { cpSync, mkdirSync, readdirSync, rmSync, statSync } from 'node:fs'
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
for (const route of ['projects', 'about']) {
  const directory = join(dist, 'client', route)
  mkdirSync(directory, { recursive: true })
  cpSync(join(dist, 'client', 'index.html'), join(directory, 'index.html'))
}
