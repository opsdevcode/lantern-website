#!/usr/bin/env node
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const base = (process.env.LANTERN_BASE_URL || 'https://lantern.opsdevco.de').replace(/\/$/, '')
const paths = [
  '/',
  '/technology',
  '/use-cases',
  '/labs',
  '/research',
  '/integrations',
  '/early-access',
  '/faq',
]

const browser = await chromium.launch()
const context = await browser.newContext()
const page = await context.newPage()
let failed = false

for (const path of paths) {
  await page.goto(`${base}${path}`, { waitUntil: 'domcontentloaded', timeout: 60_000 })
  const results = await new AxeBuilder({ page }).analyze()
  const serious = results.violations.filter(
    (v) => v.impact === 'serious' || v.impact === 'critical',
  )
  if (serious.length) {
    failed = true
    console.error(
      `${path}: ${serious.map((v) => `${v.id} (${v.impact})`).join(', ')}`,
    )
  }
}

await browser.close()
process.exit(failed ? 1 : 0)