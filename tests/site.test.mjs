import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const root = 'public'
const pages = readdirSync(root).filter((name) => name.endsWith('.html') && name !== '404.html')
const read = (name) => readFileSync(`${root}/${name}`, 'utf8')

test('publishes the eight public pages', () => {
  for (const name of [
    'index.html',
    'technology.html',
    'use-cases.html',
    'labs.html',
    'research.html',
    'integrations.html',
    'early-access.html',
    'faq.html',
  ]) {
    assert.ok(pages.includes(name), name)
  }
  assert.ok(!pages.includes('roadmap.html'), 'roadmap.html must not be published')
})

test('active pages use Lantern and do not revive JULES', () => {
  const body = pages.map((name) => read(name)).join('\n')
  assert.match(body, /Intelligence beyond the code/)
  assert.doesNotMatch(body, /JULES/)
  assert.doesNotMatch(body, /jules\.opsdevco\.de/)
})

test('public pages omit roadmap links and roadmap prose', () => {
  const body = pages.map((name) => read(name)).join('\n')
  assert.doesNotMatch(body, /href="\/roadmap"/i)
  assert.doesNotMatch(body, /public roadmap/i)
  assert.doesNotMatch(body, /Active development/i)
  const sitemap = readFileSync(`${root}/sitemap.xml`, 'utf8')
  assert.doesNotMatch(sitemap, /roadmap/i)
})

test('labs stay a fixture and the host draft blocks forms', () => {
  const labs = read('labs.html')
  const headers = readFileSync('netlify.toml', 'utf8')
  assert.match(labs, /does not call a model/)
  assert.match(headers, /form-action 'none'/)
  assert.match(headers, /frame-ancestors 'none'/)
  assert.doesNotMatch(pages.map((n) => read(n)).join('\n'), /<form[^>]*action=/)
  assert.match(labs, /src="\/labs.js"/)
  assert.doesNotMatch(labs, /<script>/)
})

test('visual system matches OpsDevCode product sites', () => {
  const css = readFileSync(`${root}/site.css`, 'utf8')
  const home = read('index.html')
  assert.match(css, /--paper:\s*#f3efe6/i)
  assert.match(css, /IBM Plex Sans/)
  assert.match(home, /mark-lantern\.svg/)
  assert.match(home, /hero-evidence-flow\.svg/)
  const tech = read('technology.html')
  assert.doesNotMatch(tech, /#182016/)
  assert.match(tech, /technology-diagram\.svg/)
})

test('canonical hostname is lantern.opsdevco.de', () => {
  const home = read('index.html')
  assert.match(home, /https:\/\/lantern\.opsdevco\.de\//)
  assert.match(home, /og\.png/)
})

test('navigation uses pretty paths that the redirect file serves', () => {
  const home = read('index.html')
  const redirects = readFileSync('public/_redirects', 'utf8')
  for (const path of ['/technology', '/use-cases', '/labs', '/research', '/integrations', '/early-access', '/faq']) {
    assert.match(home, new RegExp(`href="${path}"`))
    assert.match(redirects, new RegExp(`${path}  ${path}.html  200`))
  }
  assert.match(redirects, /\/roadmap  \/404\.html  404/)
  assert.match(redirects, /\/roadmap\.html  \/404\.html  404/)
  assert.match(home, /data-website-id="6c6e827e-317a-49ba-a2ab-fbac63ef7b6b"/)
  assert.match(readFileSync('netlify.toml', 'utf8'), /publish = "public"/)
})