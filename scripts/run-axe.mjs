#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const publicDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public')
const port = 4173
const proc = spawn('python3', ['-m', 'http.server', String(port), '--bind', '127.0.0.1'], {
  cwd: publicDir,
  stdio: 'ignore',
})
await sleep(400)

const paths = ['/', '/technology', '/use-cases', '/labs', '/research', '/integrations', '/early-access', '/faq']
const browser = await chromium.launch()
const context = await browser.newContext()
const page = await context.newPage()
let failed = false

for (const path of paths) {
  await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: 'domcontentloaded' })
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical')
  if (serious.length) {
    failed = true
    console.error(`${path}: ${serious.map((v) => `${v.id} (${v.impact})`).join(', ')}`)
  }
}

await browser.close()
proc.kill('SIGTERM')
process.exit(failed ? 1 : 0)

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}