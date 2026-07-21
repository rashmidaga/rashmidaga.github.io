// GitHub Pages has no server-side routing, so opening /play or /about
// directly would 404. Copying index.html to 404.html makes Pages serve the
// app for any unknown path and lets React Router take over from there.
// .nojekyll stops Pages from ignoring files that start with an underscore.
import { copyFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const out = resolve(process.cwd(), 'docs')
copyFileSync(resolve(out, 'index.html'), resolve(out, '404.html'))
writeFileSync(resolve(out, '.nojekyll'), '')
console.log('spa-fallback: wrote docs/404.html and docs/.nojekyll')
