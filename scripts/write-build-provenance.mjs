#!/usr/bin/env node
/** Embed git commit metadata into the static publish tree for production verification. */
import { writeFileSync } from 'node:fs'
import { execSync } from 'node:child_process'

const commit =
  process.env.COMMIT_REF ||
  process.env.GITHUB_SHA ||
  safeGitRev() ||
  'unknown'

const payload = {
  commit: String(commit).trim(),
  built_at: new Date().toISOString(),
  source: 'opsdevcode/lantern-website',
  branch: process.env.BRANCH || process.env.GITHUB_REF_NAME || 'main',
}

writeFileSync('public/build-provenance.json', `${JSON.stringify(payload, null, 2)}\n`, 'utf8')

function safeGitRev() {
  try {
    return execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}