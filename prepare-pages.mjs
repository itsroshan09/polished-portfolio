import { cpSync, rmSync, existsSync } from 'node:fs'
if (!existsSync('dist/index.html') || !existsSync('dist/assets')) {
  throw new Error('Build the site first.')
}
// The root assets directory contains only generated Vite output.
rmSync('assets', { recursive: true, force: true })
cpSync('dist/assets', 'assets', { recursive: true })
cpSync('dist/index.html', 'index.html')
cpSync('src/media/resume.pdf', 'resume.pdf')
