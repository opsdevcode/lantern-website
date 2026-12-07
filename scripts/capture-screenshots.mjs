#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright'

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const outDir = process.argv[2] || 'screenshots'
const port = 4174
mkdirSync(outDir, { recursive: true })

const proc = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], {
  cwd: publicDir,
  stdio: 'ignore',
})
await new Promise((r) => setTimeout(r, 400))

const browser = await chromium.launch()
for (const [name, width, height] of [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]) {
  const page = await browser.newPage({ viewport: { width, height } })
  for (const [slug, file] of [
    ['/', `home-${name}.png`],
    ['/labs', `labs-${name}.png`],
  ]) {
    await page.goto(`http://127.0.0.1:${port}${slug}`, { waitUntil: 'networkidle' })
    await page.screenshot({ path: join(outDir, file), fullPage: true })
  }
}

await browser.close()
proc.kill('SIGTERM')
console.log(`Wrote screenshots to ${outDir}/`)