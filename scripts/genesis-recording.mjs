// node scripts/genesis-recording.mjs <cognition-demo directory> > src/data/genesis.json
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { join } from 'node:path'
const root = process.argv[2]
const runs = {}
for (const mode of ['Decide', 'ObserveOnly']) {
  const read = (name) =>
    fs
      .readFileSync(join(root, mode, name), 'utf8')
      .trim()
      .split(/\r?\n/)
  const [header, ...rows] = read('population.csv')
  const columns = header.split(',')
  const counts = rows.map((line) =>
    Object.fromEntries(line.split(',').map((v, i) => [columns[i], Number(v)])),
  )
  runs[mode] = read('cognition-events.jsonl').map((row, index) => {
    const { tick, person, observation, reason, resolution } = JSON.parse(row)
    assert.equal(tick, index + 1)
    assert.equal(person.value, 1)
    assert.equal(resolution?.accepted, mode === 'Decide' ? true : undefined)
    const population = counts
      .filter((r) => r.tick === tick)
      .sort((a, b) => a.region - b.region)
      .map((r) => r.end)
    assert.equal(population.length, 2)
    assert.equal(population[0] + population[1], 20)
    const { region, nutrition } = observation.feeding
    return { tick, region: ['A', 'B'][region.value], ration: nutrition * 100, population, reason }
  })
  assert.equal(runs[mode].length, 3)
}
assert.equal(runs.Decide[1].reason, 'explore-unfamiliar-exit')
console.log(JSON.stringify(runs, null, 2))
