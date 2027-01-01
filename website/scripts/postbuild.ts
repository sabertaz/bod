import { cp, mkdir, readdir, rename, rm, stat } from 'node:fs/promises'
import path from 'node:path'
import { basePath } from '../app/lib/base.ts'

const websiteDir = path.resolve(import.meta.dirname, '..')
const clientDir = path.join(websiteDir, 'build/client')
const outputDir = path.resolve(websiteDir, '..', 'build')
const baseName = basePath.replace(/^\//, '')
const baseDir = path.join(clientDir, baseName)

async function exists(file: string) {
  try {
    await stat(file)
    return true
  } catch {
    return false
  }
}

await rm(outputDir, { recursive: true, force: true })
await mkdir(outputDir, { recursive: true })

if (!(await exists(baseDir))) {
  throw new Error(`Prerendered output not found at ${baseDir}`)
}

// GitHub Pages serves the repository root at `/bod/`, so strip the basename
// prefix from the prerendered output while keeping the base-prefixed URLs.
await cp(baseDir, outputDir, { recursive: true })

for (const entry of await readdir(clientDir, { withFileTypes: true })) {
  if (entry.name === baseName || entry.name === 'index.html')
    continue
  await cp(path.join(clientDir, entry.name), path.join(outputDir, entry.name), {
    recursive: true,
  })
}

const spaFallback = path.join(clientDir, 'index.html')
if (await exists(spaFallback)) {
  await rename(spaFallback, path.join(outputDir, '404.html'))
}

console.log(`Documentation output written to ${outputDir}`)
