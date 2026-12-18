import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import { createRequire } from 'node:module'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const require = createRequire(import.meta.url)
const heapFlagPrefix = '--max-old-space-size='

function readCgroupNumber(file) {
  try {
    const raw = fs.readFileSync(file, 'utf8').trim()
    if (raw === 'max') return null
    const bytes = Number(raw)
    if (Number.isFinite(bytes) && bytes >= 0 && bytes < 1e15) return bytes
  } catch {
    return null
  }
  return null
}

function cgroupHeadroomMb() {
  let rel = ''
  let v1 = false
  try {
    for (const line of fs.readFileSync('/proc/self/cgroup', 'utf8').trim().split('\n')) {
      if (line.startsWith('0::')) rel = line.slice(3)
      if (line.includes(':memory:')) {
        v1 = true
        rel = line.split(':')[2] ?? ''
      }
    }
  } catch {
    return null
  }

  const root = v1 ? '/sys/fs/cgroup/memory' : '/sys/fs/cgroup'
  const start = path.join(root, rel)
  const limitName = v1 ? 'memory.limit_in_bytes' : 'memory.max'
  const usageName = v1 ? 'memory.usage_in_bytes' : 'memory.current'

  // Nested cgroups can be unlimited while a parent still caps RAM.
  let dir = start.startsWith(root) ? start : root
  let headroomMb = null
  while (dir === root || dir.startsWith(`${root}/`)) {
    const limit = readCgroupNumber(path.join(dir, limitName))
    if (limit != null) {
      const usage = readCgroupNumber(path.join(dir, usageName)) ?? 0
      const current = Math.max(0, (limit - usage) / 1024 / 1024)
      headroomMb = headroomMb == null ? current : Math.min(headroomMb, current)
    }
    if (dir === root) break
    const parent = path.dirname(dir)
    if (parent === dir) break
    dir = parent
  }
  return headroomMb
}

function availableMb() {
  let available = os.freemem() / 1024 / 1024
  try {
    const meminfo = fs.readFileSync('/proc/meminfo', 'utf8')
    const match = meminfo.match(/^MemAvailable:\s+(\d+)\s+kB/m)
    if (match) available = Number(match[1]) / 1024
  } catch {
    // Windows and macOS have no /proc/meminfo.
  }
  const cgroupMb = cgroupHeadroomMb()
  return cgroupMb == null ? available : Math.min(available, cgroupMb)
}

function chooseHeapMb() {
  // 4096 helps large machines. On a small VPS that ceiling lets V8 grow until
  // the kernel kills the build during "rendering chunks".
  const fromAvailable = Math.floor(availableMb() * 0.7)
  return Math.min(4096, Math.max(768, fromAvailable))
}

function exitFrom(result) {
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

const launchedWithHeap = process.execArgv.some(arg => arg.startsWith(heapFlagPrefix))
if (!launchedWithHeap) {
  const heapMb = chooseHeapMb()
  const heapFlag = `${heapFlagPrefix}${heapMb}`
  console.error(`frontend build heap ${heapMb}MB`)
  if (!/\bmax-old-space-size=/.test(process.env.NODE_OPTIONS ?? '')) {
    process.env.NODE_OPTIONS = `${process.env.NODE_OPTIONS ?? ''} ${heapFlag}`.trim()
  }
  const relaunch = spawnSync(process.execPath, [heapFlag, process.argv[1]], {
    stdio: 'inherit',
    env: process.env,
  })
  exitFrom(relaunch)
  process.exit(0)
}

const tsc = require.resolve('typescript/bin/tsc')
const vite = path.join(path.dirname(require.resolve('vite/package.json')), 'bin', 'vite.js')

function runNode(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], {
    stdio: 'inherit',
    env: process.env,
  })
  exitFrom(result)
}

runNode(tsc, [])

process.argv.splice(1, process.argv.length - 1, vite, 'build')
await import(pathToFileURL(vite).href)
