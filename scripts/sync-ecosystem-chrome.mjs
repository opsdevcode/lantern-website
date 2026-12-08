#!/usr/bin/env node
/** Keep static HTML ecosystem chrome aligned with lib/ecosystem-links.mjs. */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import {
  renderEcosystemFooterHtml,
  renderEcosystemSwitcherHtml,
} from '../lib/ecosystem-chrome.mjs'

const root = 'public'
const switcher = renderEcosystemSwitcherHtml()
const footer = renderEcosystemFooterHtml()

for (const name of readdirSync(root).filter((file) => file.endsWith('.html'))) {
  const path = `${root}/${name}`
  let html = readFileSync(path, 'utf8')
  html = replaceSwitcher(html, switcher)
  html = replaceFooter(html, footer)
  writeFileSync(path, html, 'utf8')
}

function replaceSwitcher(html, block) {
  const marked = /<!-- lantern-ecosystem-switcher -->[\s\S]*?<!-- \/lantern-ecosystem-switcher -->/
  if (marked.test(html)) {
    return html.replace(marked, `<!-- lantern-ecosystem-switcher -->\n${block}\n<!-- /lantern-ecosystem-switcher -->`)
  }
  const afterSkip = /(<a class="skip" href="#main">Skip to content<\/a>\s*)/
  if (!afterSkip.test(html)) {
    throw new Error('sync-ecosystem-chrome: missing skip link')
  }
  return html.replace(
    afterSkip,
    `$1<!-- lantern-ecosystem-switcher -->\n${block}\n<!-- /lantern-ecosystem-switcher -->\n`,
  )
}

function replaceFooter(html, block) {
  const marked = /<!-- lantern-ecosystem-footer -->[\s\S]*?<!-- \/lantern-ecosystem-footer -->/
  if (marked.test(html)) {
    return html.replace(marked, `<!-- lantern-ecosystem-footer -->\n${block}\n<!-- /lantern-ecosystem-footer -->`)
  }
  const bare = /<footer class="site">[\s\S]*?<\/footer>/
  if (!bare.test(html)) {
    throw new Error('sync-ecosystem-chrome: missing footer')
  }
  return html.replace(bare, `<!-- lantern-ecosystem-footer -->\n${block}\n<!-- /lantern-ecosystem-footer -->`)
}