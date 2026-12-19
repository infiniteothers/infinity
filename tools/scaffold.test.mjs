import test from 'node:test'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, resolve, sep } from 'node:path'

const files = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean)
const root = process.cwd()
const read = name => readFileSync(name, 'utf8')

test('the contributor entry points and both host targets are present', () => {
  for (const file of ['README.md', 'AGENTS.md', 'SECURITY.md', 'CONTRIBUTING.md', 'GOVERNANCE.md',
    'LICENSING.md', 'join.txt', '.github/CODEOWNERS', 'docs/architecture.md', 'docs/layout.md']) {
    assert.ok(files.includes(file) && read(file).trim(), file)
  }
  for (const dir of ['apps/game', 'apps/server', 'worlds/sandbox', 'sdk/agents', 'engine/simulation']) {
    assert.ok(files.some(path => path.startsWith(dir + '/')), dir)
  }
})

test('local documentation links resolve within the checkout', () => {
  for (const file of files.filter(path => path.endsWith('.md'))) {
    for (const [,link] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https?:|mailto:|#)/i.test(link)) continue
      const dest = resolve(dirname(file), link.split('#')[0])
      assert.ok(dest.startsWith(root + sep) && existsSync(dest), file + ' -> ' + link)
    }
  }
})

test('exclude private workspace paths and credential files', () => {
  const restricted = /(^|\/)(\.local|\.env(?!\.example$)[^/]*|saves|node_modules|public\/local|unreal|dist|build)(\/|$)|\.(key|pem|pfx|p12|sqlite|db)$/i
  assert.deepEqual(files.filter(name => restricted.test(name)), [])
})

test('the scaffold workflow is unprivileged and actions are pinned', () => {
  const ci = read('.github/workflows/checks.yml')
  assert.match(ci, /contents: read/)
  assert.match(ci, /persist-credentials: false/)
  assert.doesNotMatch(ci, /pull_request_target|self-hosted|secrets\b|:\s*write\b/)
  for (const line of ci.split('\n').filter(line => line.includes('uses:'))) {
    assert.match(line, /@[a-f0-9]{40}(?:\s|$)/)
  }
})
