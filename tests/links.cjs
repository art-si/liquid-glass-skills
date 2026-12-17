// Resolve every local link even on case-insensitive file systems.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.resolve(__dirname, '..')
const skill = path.join(root, 'skills/mobile-liquid-glass')
const pending = ['README.md', 'README.en.md', 'skills/mobile-liquid-glass/SKILL.md']
const checked = new Set()

function checkLink(source, value) {
  if (/^https?:\/\//.test(value) && source.endsWith('.md')) return
  const link = value.split('#')[0]
  if (!link) return
  const file = path.resolve(path.dirname(source), decodeURIComponent(link))
  const boundary = source.startsWith(skill + path.sep) ? skill : root
  assert.ok(file.startsWith(boundary + path.sep), 'Outside package: ' + value)
  const rel = path.relative(root, file)
  let dir = root
  for (const name of rel.split(path.sep)) {
    assert.ok(fs.readdirSync(dir).includes(name), 'Missing or mis-cased link: ' + rel)
    dir = path.join(dir, name)
  }
  assert.ok(fs.statSync(file).isFile(), 'Expected file: ' + rel)
  if (/\.(md|html)$/.test(file)) pending.push(rel.split(path.sep).join('/'))
}

while (pending.length) {
  const rel = pending.pop()
  if (checked.has(rel)) continue
  checked.add(rel)
  const file = path.join(root, rel)
  const text = fs.readFileSync(file, 'utf8')
  const pattern = file.endsWith('.md') ? /\]\(([^)]+)\)/g : /(?:href|src)="([^"]+)"/g
  for (const match of text.matchAll(pattern)) checkLink(file, match[1])
}
for (const name of fs.readdirSync(path.join(skill, 'references'))) {
  assert.ok(checked.has('skills/mobile-liquid-glass/references/' + name), 'Unlinked guide: ' + name)
}
console.log('PASS', checked.size, 'documents with local references')
