/** Company platform bench — illustrative relationships only unless marked implemented. */
export const PLATFORM_PRODUCTS = {
  repave: {
    label: 'Repave',
    accent: '#C4841A',
    responsibility:
      'Repository lifecycle custody: declared standards, approved baseline, observed state, classified differences, governed decisions, verification evidence.',
    adoption: 'Independently deployable. Does not require Mint, Lantern, or other OpsDevCode products.',
    illustrative: [
      'Optional export of governance evidence toward an intelligence brief (Lantern direction — not a bundled integration).',
      'Shared editorial identity with siblings only; no shared runtime required.',
    ],
    implemented: [
      'Public product host: repave.opsdevco.de (marketing + access paths documented on host).',
    ],
  },
  overpass: {
    label: 'Overpass',
    accent: '#1A7A72',
    responsibility:
      'Infrastructure state in customer custody — inventory, relationships, and impact questions without treating live cloud APIs as the system of record.',
    adoption: 'Standalone infrastructure product; optional platform connections are customer-scoped.',
    illustrative: [
      'Evidence feeds toward Lantern briefs when a customer explicitly connects custody exports.',
    ],
    implemented: ['Public product host: overpass.opsdevco.de.'],
  },
  toll: {
    label: 'Toll',
    accent: '#2B5F9E',
    responsibility:
      'Engineering economics — FOCUS-shaped inputs into a Toll-owned record and semantics (not a generic dashboard paste).',
    adoption: 'Adopt Toll for economics evidence without adopting repository or intelligence products.',
    illustrative: ['Cross-product spend context in Lantern briefs (customer-enabled, illustrative routing).'],
    implemented: ['Public product host: toll.opsdevco.de.'],
  },
  dispatch: {
    label: 'Dispatch',
    accent: '#5B4A8A',
    responsibility:
      'Governed intent — proposals and approvals; not an alternate apply path around existing runners.',
    adoption: 'Independent intent product; pairs with your execution toolchain rather than replacing it.',
    illustrative: ['Intent signals referenced in intelligence briefs when connected (illustrative).'],
    implemented: ['Public product host: dispatch.opsdevco.de.'],
  },
  mint: {
    label: 'Mint',
    accent: '#3F6F5B',
    responsibility:
      'Governed automation language — offline compile to reviewable plan; public surface does not imply default live apply.',
    adoption: 'Install specmint CLI locally; no SpecMint hosted SKU claimed on company surface.',
    illustrative: ['Plans and capabilities referenced by other products only when you wire them.'],
    implemented: [
      'Company funnel: opsdevco.de/products/mint',
      'Language source on GitHub (linked from Mint pages).',
    ],
  },
  lantern: {
    label: 'Lantern',
    accent: '#7A5324',
    responsibility:
      'Engineering intelligence — cited briefs from customer-connected evidence within defined boundaries; execution stays with owning products.',
    adoption: 'Evaluate Lantern alone; fixture labs on public host; no proprietary production LLM claimed.',
    illustrative: [
      'Optional connectors from sibling products (dashed paths in bench — proposals vs evidenced on lantern.opsdevco.de).',
    ],
    implemented: [
      'Public product host: lantern.opsdevco.de (fixture labs, technology diagrams).',
      'Model execution unverified on public surface; no customer-interaction training claim.',
    ],
  },
}

export function formatDetail(product) {
  if (!product) {
    return {
      title: 'Select a product',
      body: 'Each node is independently deployable. Dashed paths show illustrative evidence routes — not requirements.',
    }
  }
  return {
    title: product.label,
    body: product.responsibility,
    adoption: product.adoption,
    illustrative: product.illustrative,
    implemented: product.implemented,
  }
}