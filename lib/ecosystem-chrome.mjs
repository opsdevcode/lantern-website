import { ECOSYSTEM_FOOTER_LINKS, ECOSYSTEM_SWITCHER_LINKS } from './ecosystem-links.mjs'

function renderLinks(links, { linkClass }) {
  return links
    .map((link) => {
      const current = link.current ? ' aria-current="page"' : ''
      const title = link.title ? ` title="${link.title}"` : ''
      return `      <li><a class="${linkClass}" href="${link.href}"${current}${title}>${link.label}</a></li>`
    })
    .join('\n')
}

export function renderEcosystemSwitcherHtml() {
  const items = renderLinks(ECOSYSTEM_SWITCHER_LINKS, { linkClass: 'site-ecosystem__link' })
  return `<nav class="site-ecosystem" aria-label="OpsDevCode ecosystem">
  <div class="wrap site-ecosystem__scroll">
    <ul class="site-ecosystem__links">
${items}
    </ul>
  </div>
</nav>`
}

export function renderEcosystemFooterHtml() {
  const items = renderLinks(ECOSYSTEM_FOOTER_LINKS, { linkClass: 'site-ecosystem__link' })
  const copy =
    'Lantern · OpsDevCode · Fixture demonstrations are labeled. No production-availability claim.'
  return `<footer class="site">
  <nav class="wrap site-footer__ecosystem" aria-label="OpsDevCode ecosystem footer">
    <ul class="site-ecosystem__links site-ecosystem__links--footer">
${items}
    </ul>
  </nav>
  <div class="wrap site-footer__copy">${copy}</div>
</footer>`
}