import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'

const require = createRequire(import.meta.url)
// Windows cmd treats a NODE_OPTIONS=value prefix as a command name.
const heapFlag = '--max-old-space-size=4096'
const tsc = require.resolve('typescript/bin/tsc')
const vite = path.join(path.dirname(require.resolve('vite/package.json')), 'bin', 'vite.js')

function run(script, args) {
  const result = spawnSync(process.execPath, [heapFlag, script, ...args], {
    stdio: 'inherit',
  })
  if (result.error) {
    console.error(result.error.message)
    process.exit(1)
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1)
  }
}

run(tsc, [])
run(vite, ['build'])
