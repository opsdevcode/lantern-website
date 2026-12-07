#!/usr/bin/env node
/** Embed git commit metadata into the static publish tree for production verification. */
import { writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

const commit = resolveCommitSha()

const payload = {
  commit,
  built_at: new Date().toISOString(),
  source: 'opsdevcode/lantern-website',
  branch: process.env.BRANCH || process.env.GITHUB_REF_NAME || 'main',
  publisher: process.env.NETLIFY ? 'netlify-git' : 'local',
}

writeFileSync('public/build-provenance.json', `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

function resolveCommitSha() {
  const candidates = [
    process.env.COMMIT_REF,
    process.env.GITHUB_SHA,
    safeGitRev(),
  ]
    .map((v) => (v ? String(v).trim().toLowerCase() : ''))
    .filter(Boolean)

  for (const value of candidates) {
    if (isFullSha(value)) return value
  }

  throw new Error(
    'build-provenance: set COMMIT_REF (Netlify) or run inside a git checkout with a resolvable HEAD',
  )
}

function isFullSha(value) {
  return /^[0-9a-f]{40}$/.test(value)
}

function safeGitRev() {
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim().toLowerCase()
  } catch {
    return ''
  }
}