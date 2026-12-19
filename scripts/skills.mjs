import fs from 'node:fs'
import { parse } from 'yaml'
import assert from 'node:assert/strict'
const expected = [
  ...Object.keys(JSON.parse(fs.readFileSync('portfolio-skills.lock.json'))),
  ...[
    'portfolio-director',
    'portfolio-case-study',
    'anti-ai-copywriting',
    'recruiter-review',
    'visual-consistency',
    'performance-budget',
    'portfolio-qa',
  ],
]
for (const name of expected) {
  const source = fs.readFileSync('.agents/skills/' + name + '/SKILL.md', 'utf8')
  const fm = parse(source.split(/^---\s*$/m)[1])
  assert.equal(fm.name, name)
  assert.ok(fm.description?.length > 10 && fm.description.length <= 1024 && !fm.hooks, name)
}
console.log(expected.length, 'skill manifests verified')
