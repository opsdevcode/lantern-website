import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'

import { renderEcosystemFooterHtml, renderEcosystemSwitcherHtml } from '../lib/ecosystem-chrome.mjs'
import {
  ECOSYSTEM_FOOTER_HREFS,
  ECOSYSTEM_SWITCHER_HREFS,
} from '../lib/ecosystem-links.mjs'

const root = 'public'
const pages = readdirSync(root).filter((name) => name.endsWith('.html'))
const read = (name) => readFileSync(`${root}/${name}`, 'utf8')

test('ecosystem link registry lists every public sibling host', () => {
  assert.deepEqual(ECOSYSTEM_SWITCHER_HREFS, [
    'https://opsdevco.de',
    'https://opsdevco.de/products',
    'https://repave.opsdevco.de',
    'https://overpass.opsdevco.de',
    'https://toll.opsdevco.de',
    'https://dispatch.opsdevco.de',
    'https://mint.opsdevco.de',
    'https://lantern.opsdevco.de',
  ])
  assert.ok(ECOSYSTEM_FOOTER_HREFS.includes('https://opsdevco.de/products/lantern'))
})

test('ecosystem chrome templates emit plain anchors for every registry href', () => {
  const switcher = renderEcosystemSwitcherHtml()
  const footer = renderEcosystemFooterHtml()
  for (const href of ECOSYSTEM_SWITCHER_HREFS) {
    assert.match(switcher, new RegExp(`href="${href}"`))
  }
  for (const href of ECOSYSTEM_FOOTER_HREFS) {
    assert.match(footer, new RegExp(`href="${href}"`))
  }
  assert.match(switcher, /aria-label="OpsDevCode ecosystem"/)
  assert.match(switcher, /aria-current="page">Lantern</)
  assert.match(footer, /aria-label="OpsDevCode ecosystem footer"/)
  assert.equal((footer.match(/aria-label="OpsDevCode ecosystem"/) || []).length, 0)
})

test('published pages include ecosystem switcher and footer hrefs', () => {
  const body = pages.map((name) => read(name)).join('\n')
  assert.match(body, /class="site-ecosystem"/)
  for (const href of ECOSYSTEM_SWITCHER_HREFS) {
    assert.match(body, new RegExp(`href="${href}"`), href)
  }
  assert.match(body, /href="https:\/\/opsdevco\.de\/products\/lantern"/)
})

test('primary Lantern navigation is unchanged on the home page', () => {
  const home = read('index.html')
  assert.match(home, /<nav aria-label="Primary">/)
  for (const path of [
    '/technology',
    '/use-cases',
    '/labs',
    '/research',
    '/integrations',
    '/early-access',
    '/faq',
  ]) {
    assert.match(home, new RegExp(`href="${path}"`))
  }
})