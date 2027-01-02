// Run with node tests/legacy.mjs. Execute the exact code embedded in the worker.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('../Infinite-Basketball-10.0-RC.html',import.meta.url),'utf8')
const source=[...html.matchAll(/<script data-game="[^"]+">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n')
const api=Function('document',source+`
 return {switch15,exportState15,legacySummary15,earn102,newGame,tick,US,recruit14,talent14,work14,succession,hall14,era,fee104,decideMedical101,waiting101}
`)({getElementById:()=>null})
function career(job=0,extra={}){
 return api.newGame({seed:82,job,age:job?35:20,name:'Reed',division:21,h:194,w:88,span:199,pos:2,home:api.US,auto:false,...extra})
}
function advance(x,n){for(let i=0;i<n;i++)api.tick(x)}

function roster(x){
 const players=x.teams.flat()
 assert.equal(x.teams.length,8)
 assert.ok(x.teams.every(row=>row.length===12))
 assert.equal(new Set(players.map(m=>m.uid)).size,96)
 assert.ok(players.every(m=>Number.isFinite(m.v)&&m.uid!==x.a.uid))
}
for(let from=0;from<6;from++){
 const x=career(from,{mode:0})
 advance(x,395)
 const founder=x.a.uid
 api.earn102(x,founder,'Gym Rat')
 if(from>=4){
  const client=api.talent14(x).find(m=>m.age>=18)
  assert.ok(api.recruit14(x,client.uid)&&api.work14(x,client.uid))
 }
 const snapshot=api.exportState15(x)
 for(let to=0;to<6;to++){
  const branch=JSON.parse(snapshot)
  assert.ok(api.switch15(branch,to))
  assert.equal(branch.a.uid,founder)
  assert.equal(branch.job,to)
  assert.deepEqual(branch.book.past,JSON.parse(snapshot).book.past)
  assert.deepEqual(branch.u14.memories,x.u14.memories)
  assert.deepEqual(api.hall14(branch),api.hall14(x))
  advance(branch,14)
  roster(branch)
  const y=JSON.parse(snapshot)
  assert.ok(api.succession(y,3,22,to))
  const child=y.a.uid
  assert.notEqual(child,founder)
  assert.equal(y.u14.people.at(-1).parent,founder)
  assert.equal(y.u14.jobs.at(-1)[4],child)
  assert.equal(y.job,to)
  assert.equal(y.legacy[0].resume.uid,founder)
  assert.ok(y.book.reputation102[founder].active['Gym Rat'])
  assert.deepEqual(y.u14.memories,x.u14.memories)
  assert.deepEqual(y.book.past.at(-1),JSON.parse(snapshot).book.past.at(-1))
  assert.equal(api.legacySummary15(y).work,from>=4?1:0)
  advance(y,14)
  roster(y)
  const z=JSON.parse(api.exportState15(y))
  assert.ok(api.succession(z,2,18,from))
  assert.equal(z.u14.people.at(-1).parent,child)
  assert.equal(z.u14.people.length,3)
  assert.equal(z.u14.jobs.length,3)
  assert.equal(z.legacy.length,2)
  advance(z,7)
  roster(z)
 }
 assert.equal(api.exportState15(x),snapshot)
 console.log('All branches and two handoffs passed from role',from)
}
const long=career(2,{seed:322})
const caps=[]
for(let y=1;y<=100;y++){
 roster(long)
 const m=long.market104,e=api.era(long)
 assert.equal(m.year,y)
 assert.ok(m.rate>=.72&&m.rate<=1.35)
 assert.ok(e.cap>=878&&e.cap<=2255)
 assert.ok([m.rights,m.fees,m.gate,e.nil,e.sponsor,long.front.budget].every(Number.isFinite))
 caps.push(e.cap)
 if(y%3===0)api.fee104(long,240)
 const start=long.d
 while(long.year===y&&long.d<start+367)api.tick(long)
 assert.equal(long.year,y+1)
 assert.equal(long.book.past.length,y)
 assert.equal(long.book.past[0].cap15,e.cap)
}
const dashboard=api.legacySummary15(long)
assert.deepEqual(dashboard.cycles.slice(1).reverse().map(c=>c.cap),caps)
assert.ok(api.hall14(long).players.length>0)
assert.ok(dashboard.cycles.some(c=>c.rights>=1.1)&&dashboard.cycles.some(c=>c.rights<.93))
console.log('100 market seasons, 96 roster IDs each year, caps',Math.min(...caps),Math.max(...caps))
