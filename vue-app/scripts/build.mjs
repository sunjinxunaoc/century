import { spawn } from 'node:child_process'
import { closeSync, mkdirSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

// On Windows, esbuild's native service can fail to remove its temp dir under
// the system TEMP (Access is denied) in sandboxed / security-filtered
// environments. Pointing TMP into the project's own dir avoids the locked
// system-Temp path entirely, and is harmless on every platform.
const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const tmp = join(root, '.esbtmp')
mkdirSync(tmp, { recursive: true })
process.env.TMP = tmp
process.env.TEMP = tmp
process.env.TMPDIR = tmp

// Spawn the vite-ssg CLI entry directly with the current Node binary. Spawning
// "npx.cmd" throws EINVAL on Windows with Node >= 20.12 (spawning .cmd/.bat
// without shell:true is blocked), so avoid the shell shim entirely.
const viteSsgBin = join(root, 'node_modules', 'vite-ssg', 'bin', 'vite-ssg.js')

// Vite clears outDir before building. Concurrent builds can delete directories
// after another renderer creates them, causing ENOENT when it writes HTML.
const lockPath = join(tmp, 'build.lock')
function isRunning(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false
  try {
    process.kill(pid, 0)
    return true
  } catch (error) {
    return error.code !== 'ESRCH'
  }
}

function acquireLock() {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const fd = openSync(lockPath, 'wx')
      writeFileSync(fd, JSON.stringify({ pid: process.pid }))
      closeSync(fd)
      return
    } catch (error) {
      if (error.code !== 'EEXIST') throw error
      let owner
      try {
        owner = JSON.parse(readFileSync(lockPath, 'utf8'))
      } catch {
        throw new Error('构建锁暂时不可读，请在当前构建结束后重试。')
      }
      if (isRunning(owner.pid) || isRunning(owner.childPid)) {
        throw new Error(`已有构建正在运行（PID ${owner.childPid || owner.pid}），请等待完成后再构建，避免 dist 被同时清理。`)
      }
      // A crashed build may leave a lock; reclaim only when both processes died.
      try { unlinkSync(lockPath) } catch (cleanupError) {
        if (cleanupError.code !== 'ENOENT') throw cleanupError
      }
    }
  }
  throw new Error('无法获取构建锁，请稍后重试。')
}

try {
  acquireLock()
} catch (error) {
  console.error(error.message)
  process.exit(1)
}

function releaseLock() {
  try {
    const owner = JSON.parse(readFileSync(lockPath, 'utf8'))
    if (owner.pid === process.pid) unlinkSync(lockPath)
  } catch (error) {
    if (error.code !== 'ENOENT') console.error('无法清理构建锁:', error.message)
  }
}

const child = spawn(process.execPath, [viteSsgBin, 'build'], {
  stdio: 'inherit',
  env: process.env,
  cwd: root,
})

if (child.pid) writeFileSync(lockPath, JSON.stringify({ pid: process.pid, childPid: child.pid }))
child.on('error', (error) => {
  console.error(error)
  releaseLock()
  process.exitCode = 1
})
child.on('exit', (code) => {
  releaseLock()
  process.exit(code ?? 0)
})
