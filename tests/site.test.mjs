import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const pages = readdirSync('.').filter((name) => name.endsWith('.html'))

test('publishes the nine public pages', () => {
  for (const name of [
    'index.html',
    'technology.html',
    'use-cases.html',
    'labs.html',
    'roadmap.html',
    'research.html',
    'integrations.html',
    'early-access.html',
    'faq.html',
  ]) {
    assert.ok(pages.includes(name), name)
  }
})

test('active pages use Lantern and do not revive JULES', () => {
  const body = pages.map((name) => readFileSync(name, 'utf8')).join('\n')
  assert.match(body, /Intelligence beyond the code/)
  assert.doesNotMatch(body, /JULES/)
  assert.doesNotMatch(body, /jules\.opsdevco\.de/)
})

test('labs stay a fixture and the host draft blocks forms', () => {
  const labs = readFileSync('labs.html', 'utf8')
  const headers = readFileSync('netlify.toml', 'utf8')
  assert.match(labs, /does not call a model/)
  assert.match(headers, /form-action 'none'/)
  assert.match(headers, /frame-ancestors 'none'/)
  assert.doesNotMatch(pages.map((n) => readFileSync(n, 'utf8')).join('\n'), /<form[^>]*action=/)
})

test('canonical hostname is lantern.opsdevco.de', () => {
  const home = readFileSync('index.html', 'utf8')
  assert.match(home, /https:\/\/lantern\.opsdevco\.de\//)
})
