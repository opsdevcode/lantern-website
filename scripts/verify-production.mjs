#!/usr/bin/env node
/** Post-deploy checks against https://lantern.opsdevco.de (or LANTERN_BASE_URL). */
const base = (process.env.LANTERN_BASE_URL || 'https://lantern.opsdevco.de').replace(/\/$/, '')

const expectations = [
  { path: '/', mustInclude: ['mark-lantern.svg', 'Intelligence beyond the code'] },
  { path: '/labs', mustInclude: ['Fixture demonstration', 'does not call a model'] },
  { path: '/build-provenance.json', mustInclude: ['"commit"'] },
]

const failures = []

for (const { path, mustInclude } of expectations) {
  const url = `${base}${path}`
  const res = await fetch(url, { redirect: 'follow' })
  const body = await res.text()
  if (res.status !== 200) {
    failures.push(`${path}: expected 200 got ${res.status}`)
    continue
  }
  for (const needle of mustInclude) {
    if (!body.includes(needle)) failures.push(`${path}: missing ${needle}`)
  }
}

for (const path of ['/roadmap', '/roadmap.html']) {
  const res = await fetch(`${base}${path}`, { redirect: 'follow' })
  if (res.status !== 404) failures.push(`${path}: expected 404 got ${res.status}`)
}

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text()
if (/roadmap/i.test(sitemap)) failures.push('sitemap.xml still mentions roadmap')

if (failures.length) {
  console.error('Production verification failed:\n' + failures.map((f) => `  - ${f}`).join('\n'))
  process.exit(1)
}
console.log(`Production OK at ${base}`)