#!/usr/bin/env node
/** Post-deploy checks against https://lantern.opsdevco.de (or LANTERN_BASE_URL). */
const base = (process.env.LANTERN_BASE_URL || 'https://lantern.opsdevco.de').replace(/\/$/, '')
const expectedSha = process.env.EXPECTED_COMMIT_SHA?.trim().toLowerCase() || ''

const failures = []

async function get(path, { allowStatuses = [200] } = {}) {
  const url = `${base}${path}`
  const res = await fetch(url, { redirect: 'follow' })
  const body = await res.text()
  if (!allowStatuses.includes(res.status)) {
    failures.push(`${path}: expected HTTP ${allowStatuses.join('|')} got ${res.status}`)
  }
  return { res, body }
}

const { body: home } = await get('/')
if (!failures.some((f) => f.startsWith('/:'))) {
  for (const needle of [
    'mark-lantern.svg',
    'Intelligence beyond the code',
    'theme-color" content="#F3EFE6"',
    'color-scheme" content="light"',
  ]) {
    if (!home.includes(needle)) failures.push(`/: missing ${needle}`)
  }
  if (/href="\/roadmap"/i.test(home)) failures.push('/: nav still links to /roadmap')
  if (/public roadmap/i.test(home)) failures.push('/: still mentions public roadmap')
}

const { body: labs } = await get('/labs')
if (labs && !labs.includes('does not call a model')) {
  failures.push('/labs: missing fixture disclaimer')
}

for (const path of ['/roadmap', '/roadmap.html']) {
  const res = await fetch(`${base}${path}`, { redirect: 'follow' })
  if (res.status !== 404) failures.push(`${path}: expected 404 got ${res.status}`)
}

const { res: sitemapRes, body: sitemap } = await get('/sitemap.xml')
if (sitemapRes.status === 200 && /roadmap/i.test(sitemap)) {
  failures.push('sitemap.xml still mentions roadmap')
}

const { res: provRes, body: provRaw } = await get('/build-provenance.json')
if (provRes.status === 200) {
  let prov
  try {
    prov = JSON.parse(provRaw)
  } catch {
    failures.push('build-provenance.json: invalid JSON')
  }
  if (prov && typeof prov.commit !== 'string') {
    failures.push('build-provenance.json: missing commit field')
  }
  if (expectedSha && prov?.commit) {
    const live = String(prov.commit).trim().toLowerCase()
    if (live !== expectedSha) {
      failures.push(
        `build-provenance.json commit ${live} !== EXPECTED_COMMIT_SHA ${expectedSha}`,
      )
    }
  }
} else if (expectedSha) {
  failures.push(`build-provenance.json: required for SHA verify (got HTTP ${provRes.status})`)
}

if (expectedSha && failures.length === 0) {
  console.log(`Production OK at ${base}`)
  console.log(`Provenance commit matches ${expectedSha}`)
  process.exit(0)
}

if (!expectedSha && failures.length === 0) {
  console.log(`Production OK at ${base} (no EXPECTED_COMMIT_SHA set — provenance not enforced)`)
  process.exit(0)
}

console.error('Production verification failed:\n' + failures.map((f) => `  - ${f}`).join('\n'))
process.exit(1)