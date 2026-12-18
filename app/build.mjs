import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
// Windows cmd treats a NODE_OPTIONS=value prefix as a command name.
const heapFlag = '--max-old-space-size=4096'
if (!/\bmax-old-space-size=/.test(process.env.NODE_OPTIONS ?? '')) {
  process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS ?? ''} ${heapFlag}`.trim()
}

const tsc = require.resolve('typescript/bin/tsc')
const vite = path.join(path.dirname(require.resolve('vite/package.json')), 'bin', 'vite.js')

function runNode(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    stdio: 'inherit',
    env: process.env,
  })
  if (result.error) {
    console.error(result.error.message)
    process.exit(1)
  }
  if (result.signal) {
    console.error(`Killed (${result.signal})`)
    process.exit(1)
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

runNode(tsc, [])

// Run Vite in this process so the 4GB heap applies without a second Node parent.
process.argv.splice(1, process.argv.length - 1, vite, 'build')
await import(pathToFileURL(vite).href)
