/** Canonical OpsDevCode ecosystem URLs for Lantern public chrome. */

export const OPSDEVCODE_URL = 'https://opsdevco.de'
export const OPSDEVCODE_PRODUCTS_URL = 'https://opsdevco.de/products'
export const OPSDEVCODE_LANTERN_OVERVIEW_URL = 'https://opsdevco.de/products/lantern'
export const REPAVE_PUBLIC_URL = 'https://repave.opsdevco.de'
export const OVERPASS_PUBLIC_URL = 'https://overpass.opsdevco.de'
export const TOLL_PUBLIC_URL = 'https://toll.opsdevco.de'
export const DISPATCH_PUBLIC_URL = 'https://dispatch.opsdevco.de'
export const MINT_PUBLIC_URL = 'https://mint.opsdevco.de'
export const LANTERN_PUBLIC_URL = 'https://lantern.opsdevco.de'

/** Switcher strip above Lantern primary navigation. */
export const ECOSYSTEM_SWITCHER_LINKS = Object.freeze([
  { href: OPSDEVCODE_URL, label: 'OpsDevCode' },
  { href: OPSDEVCODE_PRODUCTS_URL, label: 'All products' },
  { href: REPAVE_PUBLIC_URL, label: 'Repave' },
  { href: OVERPASS_PUBLIC_URL, label: 'Overpass' },
  { href: TOLL_PUBLIC_URL, label: 'Toll' },
  { href: DISPATCH_PUBLIC_URL, label: 'Dispatch' },
  { href: MINT_PUBLIC_URL, label: 'Mint', title: 'Mint documentation' },
  { href: LANTERN_PUBLIC_URL, label: 'Lantern', current: true },
])

/** Footer navigation includes the company-site Lantern overview page. */
export const ECOSYSTEM_FOOTER_LINKS = Object.freeze([
  ...ECOSYSTEM_SWITCHER_LINKS.filter((link) => !link.current),
  { href: LANTERN_PUBLIC_URL, label: 'Lantern', current: true },
  { href: OPSDEVCODE_LANTERN_OVERVIEW_URL, label: 'Lantern overview' },
])

export const ECOSYSTEM_SWITCHER_HREFS = Object.freeze(
  ECOSYSTEM_SWITCHER_LINKS.map((link) => link.href),
)
export const ECOSYSTEM_FOOTER_HREFS = Object.freeze(
  ECOSYSTEM_FOOTER_LINKS.map((link) => link.href),
)