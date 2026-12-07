#!/usr/bin/env node
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const base = (process.env.LANTERN_BASE_URL || 'https://lantern.opsdevco.de').replace(/\/$/, '')
const outDir = process.argv[2] || 'screenshots/production-after'
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
for (const [name, width, height] of [
  ['desktop', 1280, 800],
  ['mobile', 390, 844],
]) {
  const context = await browser.newContext({ viewport: { width, height } })
  const page = await context.newPage()
  for (const [slug, file] of [
    ['/', `home-${name}.png`],
    ['/labs', `labs-${name}.png`],
  ]) {
    await page.goto(`${base}${slug}`, { waitUntil: 'networkidle', timeout: 60_000 })
    await page.screenshot({ path: join(outDir, file), fullPage: true })
  }
  await context.close()
}

await browser.close()
console.log(`Wrote screenshots to ${outDir}/`)