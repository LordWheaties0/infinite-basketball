// Run with node tests/courts.mjs. Load the same scripts as the simulation worker.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const html = readFileSync(new URL('../Infinite-Basketball-10.0-RC.html', import.meta.url), 'utf8')
const source = [...html.matchAll(/<script data-game="[^"]+">([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n;\n')
const api = Function('document', source + `
 return {newGame, tick, game11, settings11, play, report11, resolve11, ramp11, recovery11,
         hands11, drill11, duration, lineage11, revise11, session100, US}
`)({getElementById: () => null})

function career(job, division = 24) {
  return api.newGame({seed: 301, job, age: job ? 35 : 15, division, name: 'Test',
    h: 190, w: 90, span: 195, pos: 1, home: api.US, auto: false})
}
const sum = (rows, i) => rows.reduce((total, row) => total + row[i], 0)
for (let role = 0; role < 4; role++) {
  const x = career(role, role === 1 ? 15 : 24)
  x.book.calls8 = [4, 5, 7]
  Object.assign(api.settings11(x), {screen: 2, backup: 7, counter: 1})
  for (let i = 0; i < 150; i++) api.tick(x)
  assert.ok(x.results.length >= 20)
  for (const game of x.results) {
    const disqualified = new Set()
    const limit = x.id % 25 === 24 ? 6 : 5
    const minutes = (api.duration(x.id % 25) + (game.periods.length - 4) * 5) * 5
    for (const [side, box] of game.boxes.entries()) {
      assert.equal(sum(box, 1), minutes)
      assert.equal(sum(box, 2), game.scores[side])
      const possessions = game.tape8.filter(e => e[2] === side)
      assert.equal(sum(box, 5), possessions.filter(e => e[10].screen && e[4] && e[3] !== 3).length)
      assert.equal(sum(box, 4), possessions.filter(e => e[8]).length)
      assert.equal(sum(box, 6), game.tape8.filter(e => e[2] !== side && e[10].pf).length)
    }
    for (const e of game.tape8) {
      const m = e[10]
      assert.equal(m.clock + sum(m.steps, 1), 24)
      if (!m.clock) assert.equal(e[3], 7)
      for (const id of [e[5], m.def, m.screen, m.help, e[8]]) assert.ok(!disqualified.has(id))
      if (m.pf === limit) disqualified.add(m.def)
      if (m.bonus) assert.equal(e[3], 3)
      if (m.help) assert.notEqual(m.def, m.help)
    }
  }
  const last = x.results[0].j
  const first = api.report11(x, last)
  x.d += 90
  const later = api.report11(x, last)
  assert.ok(first.some(v => v > 0))
  first.forEach((v,i) => assert.ok(Math.abs(v / 2 - later[i]) < 1e-8))
  console.log('Role', role, x.results.length, 'games passed')
}

const x = career(0)
const old = api.lineage11(x)
const copy = structuredClone(x)
api.revise11(copy, true)
assert.equal(old.root, copy.line11.root)
assert.equal(old.head, copy.line11.parents[0])
assert.notEqual(old.branch, copy.line11.branch)
const weak = api.hands11(x.a)[1]
api.drill11(x.a, 3, 1)
assert.ok(api.hands11(x.a)[1] > weak)
x.a.life.ramp11 = 1
x.a.hurt = 1
api.recovery11(x)
assert.equal(api.ramp11(x.a), 1 / 6)
x.a.fat = 90
for (let n = 0; n < 3000 && !x.a.hurt; n++) {
  x.d++
  api.recovery11(x)
}
assert.ok(x.a.hurt && x.a.life.care11[0][1] === 2)
console.log('Branch, weak hand, return ramp and setback passed')

// Start just below both foul thresholds to force the rare substitution path.
for (const [division, limit, bonus] of [[15, 5, 7], [24, 6, 5]]) {
  const team = career(1, division)
  const court = api.game11(team, 1, null, api.duration(division))
  const tape = [], score = [0, 0], line = Array(10).fill(0), extra = Array(12).fill(0)
  const attack = () => api.resolve11(team, court, 3, 60, 0, .2, 0, line, extra, score, tape)
  for (const defender of court.states[1]) defender.pf = limit - 1
  court.pf[1] = bonus - 1
  for (let n = 0; n < 100 && court.pf[1] < bonus; n++) attack()
  const whistle = tape.at(-1)[10]
  assert.equal(whistle.pf, limit)
  assert.equal(whistle.bonus, 1)
  assert.equal(whistle.sit, 1)
  attack()
  assert.equal(court.current[1].length, 5)
  assert.ok(!court.current[1].some(player => player.id === whistle.def))
  const player = team.teams[0][0]
  for (let drill = 0; drill < 3; drill++) {
    player.drill100 = 15 + drill
    api.session100(team, player, {load: 1})
    assert.ok(player.touch11[drill] > 0)
  }
}
console.log('College and pro bonuses, foul substitutions and staff shooting drills passed')
