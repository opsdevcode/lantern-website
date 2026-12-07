import assert from 'node:assert/strict'
import { readFileSync, unlinkSync, existsSync, mkdirSync, rmSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { join } from 'node:path'
import { test } from 'node:test'

const provPath = 'public/build-provenance.json'
const sample = 'a'.repeat(40)

test('netlify.toml wires build command and publish directory', () => {
  const toml = readFileSync('netlify.toml', 'utf8')
  assert.match(toml, /command\s*=\s*"npm run build"/)
  assert.match(toml, /publish\s*=\s*"public"/)
})

test('write-build-provenance prefers Netlify COMMIT_REF', () => {
  cleanup()
  const run = spawnSync('node', ['scripts/write-build-provenance.mjs'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      COMMIT_REF: sample,
      NETLIFY: 'true',
      BRANCH: 'main',
    },
  })
  assert.equal(run.status, 0, run.stderr || run.stdout)
  const prov = JSON.parse(readFileSync(provPath, 'utf8'))
  assert.equal(prov.commit, sample)
  assert.equal(prov.publisher, 'netlify-git')
  cleanup()
})

test('write-build-provenance rejects missing commit', () => {
  const sandbox = join('/tmp', `lantern-prov-${process.pid}`)
  mkdirSync(join(sandbox, 'public'), { recursive: true })
  const script = join(process.cwd(), 'scripts/write-build-provenance.mjs')
  const run = spawnSync('node', [script], {
    encoding: 'utf8',
    cwd: sandbox,
    env: {
      PATH: process.env.PATH,
      COMMIT_REF: '',
      GITHUB_SHA: '',
    },
  })
  rmSync(sandbox, { recursive: true, force: true })
  assert.notEqual(run.status, 0)
})

function cleanup() {
  if (existsSync(provPath)) unlinkSync(provPath)
}