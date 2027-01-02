// Run with node tests/universe.mjs. Execute the exact code embedded in the worker.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('../Infinite-Basketball-10.0-RC.html',import.meta.url),'utf8')
const source=[...html.matchAll(/<script data-game="[^"]+">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n')
const api=Function('document',source+`
 return {newGame,tick,US,recruit14,talent14,work14,office14,succession,clean92,league92,
  template14,install14,applyLeague14,retire14,assign13,jersey14,take14,release14,story14,
  injury4,era,rules14,play,game11,encounter14,mend14,promote88,compact14,hall14,postseason14,
  branch4,bind14,bench88,season14,profile11,start8,date8}
`)({getElementById:()=>null})
function career(job=0,extra={}){
 return api.newGame({seed:82,job,age:job?35:20,name:'Reed',division:21,h:194,w:88,span:199,pos:2,home:api.US,auto:false,...extra})
}
function advance(x,n){for(let i=0;i<n;i++)api.tick(x)}
for(let job=0;job<6;job++){
 const x=career(job)
 if(job>=4){
  const p=api.talent14(x)[0],a=api.office14(x),cash=x.front.budget
  assert.ok(api.recruit14(x,p.uid))
  assert.ok(!api.recruit14(x,p.uid))
  for(let i=0;i<3;i++){
   assert.ok(api.work14(x,p.uid))
   assert.ok(!api.work14(x,p.uid))
   x.d=a.list[0].next
  }
  assert.equal(a.tier,1)
  assert.equal(a.income,a.fees.reduce((n,v)=>n+v[3],0))
  assert.equal(cash,x.front.budget)
 }
 const copy=JSON.parse(JSON.stringify(x))
 advance(x,14);advance(copy,14)
 assert.equal(x.rng,copy.rng)
 assert.deepEqual(x.table,copy.table)
 assert.equal(new Set(x.teams.flat().map(m=>m.uid)).size,96)
}
{
 const x=career(),parent=x.a.uid,birth=x.u14.people[0].born
 x.a.titles=3;x.a.mentor=2;x.a.life.rep=70
 api.succession(x,3,9)
 assert.equal(x.a.circuit,1)
 assert.equal(x.u14.people[1].parent,parent)
 assert.ok(x.a.grades>68&&x.a.life.rep>=20)
 api.succession(x,4,11)
 assert.equal(x.u14.people[2].parent,parent)
 assert.equal(x.u14.people[0].born,birth)
 assert.equal(x.u14.people[0].titles,3)
 api.promote88(x,0)
 assert.equal(x.u14.coaches[0][3],x.u14.coaches[0][4])
}
{
 const x=career(1)
 x.round=28
 const z={j:1,win:false,scores:[72,75],boxes:[[],[[10,30,18]]]}
 api.encounter14(x,z);x.year++;x.d+=365
 api.encounter14(x,z)
 const tie=x.u14.ties[x.id*8+1],hot=tie.heat
 assert.ok(x.u14.memories.some(m=>m[5]===2))
 assert.ok(x.u14.memories.some(m=>m[5]===3))
 api.mend14(x,1);api.mend14(x,1)
 assert.equal(tie.heat,hot-25)
}
{
 const x=career(2),rng=x.rng,scores=[]
 for(let era14=1;era14<=4;era14++){
  const y=structuredClone(x);y.u14.era=era14
  const z=structuredClone(y)
  for(const g of [y,z])api.play(g,0,1)
  assert.deepEqual(y.results[0].tape8,z.results[0].tape8)
  scores.push(api.era(y).cap)
 }
 assert.equal(new Set(scores).size,4)
 assert.equal(x.rng,rng)
 assert.equal(x.results.length,0)
}
{
 const p=api.template14()
 p.teams[0].name='Local Tide'
 p.players=[{team:3,id:4,name:'Original',rating:75}]
 p.dates=p.dates.map(n=>n-2)
 const x=career(2,{pack14:p})
 assert.equal(x.teams[3][0].name,'Original')
 assert.equal(api.league92(p).length,8)
 assert.equal(api.postseason14(x).length,4)
 api.install14(x,p,true)
 const prior=JSON.stringify(x.pack97)
 for(const edit of [q=>q.teams[1].id=0,q=>q.teams[0].group=7,q=>q.players[0].team=8,
  q=>q.dates[8]=q.dates[7],q=>q.teams[0].name='<script>',q=>q.license=-2]){
  const q=structuredClone(p)
  q.revision++
  edit(q)
  assert.throws(()=>api.clean92(q))
  assert.throws(()=>api.install14(x,q))
  assert.equal(prior,JSON.stringify(x.pack97))
 }
 advance(x,5)
 assert.equal(x.round,1)
 p.revision++;p.teams[0].name='New Tide'
 api.install14(x,p,true);api.applyLeague14(x,p)
 assert.equal(x.u14.league.teams[0].name,'Local Tide')
 assert.equal(x.prev97.revision,1)
 const number=x.teams[0][0].no14
 assert.ok(api.retire14(x,0,number))
 assert.ok(!x.teams[0].some(m=>m.no14===number))
 api.take14(x,3,2);api.release14(x)
 assert.equal(x.u14.control,undefined)
 assert.ok(x.u14.auto)
 advance(x,362)
 assert.equal(x.u14.league.teams[0].name,'New Tide')
 assert.ok(!x.teams[0].some(m=>m.no14===number))
}
{
 const x=career(0,{detail:0,frequency:0})
 assert.ok(!api.story14(x,0))
 x.u14.detail=2;x.u14.frequency=200
 api.injury4(x)
 assert.ok(x.a.hurt>0)
 assert.equal(api.story14(x,0),false)
}
console.log('Six roles, fees, relationships, family, eras, packs, handback and quiet periods passed')
