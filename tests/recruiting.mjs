// Run with node tests/recruiting.mjs. Exercise the actual standalone simulation.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const html=readFileSync(new URL('../Infinite-Basketball-10.0-RC.html',import.meta.url),'utf8')
const source=[...html.matchAll(/<script data-game="[^"]+">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n')
const sim=Function('document',source+`
 return {newGame,join,tick,annual,program,book12,summer12,visit12,reserve12,portal12,code,US,
  reports12,evaluation,academic12,tutor12,available,rules12,sign12,endorse12,nil102,minutes,
  interview12,negotiate12,bench88,promote88,play,decideMedical101,offerMedical101,travel12,upgrade4}
`)({getElementById:()=>null})
const id=l=>sim.code(sim.US,l)
function prospect(age=18,job=0){
 const x=sim.newGame({name:'Prospect',seed:913,home:sim.US,age,job,auto:false,h:197,w:89,span:202,pos:2,division:22})
 x.a.grades=90
 x.a.r.fill(89)
 Object.assign(x.a.life,{buzz:79,rep:90})
 return x
}
{
 const x=prospect(16),a=x.a,p=a.path12,old=a.cash
 sim.join(x,id(3))
 sim.book12(x,0,0)
 sim.book12(x,0,0)
 sim.book12(x,1,1)
 assert.equal(p.trips.length,2)
 assert.equal(a.cash,old-10)
 assert.equal(a.grades,88)
 const before=sim.program(x,id(15))
 x.d=sim.summer12(x)[0].date
 const prior=sim.reports12(x,sim.evaluation(a))
 sim.travel12(x)
 assert.ok(a.exposure>0)
 assert.ok(sim.program(x,id(15)).known>before.known)
 const services=sim.reports12(x,sim.evaluation(a))
 assert.deepEqual(services.slice(1),prior.slice(1))
 assert.equal(new Set(services.map(s=>s.quota)).size,3)
 assert.ok(services.every(s=>s.rank<=s.quota&&s.error>0))
 a.contacts[id(15)]=[1,0]
 sim.visit12(x,id(15),1,0)
 sim.visit12(x,id(14),0,1)
 assert.equal(p.visits.length,2)
 assert.equal(a.cash,old-25)
 assert.equal(sim.program(x,id(15)).confidence,p.visits[1].confidence)
}
{
 const x=prospect(),a=x.a,p=a.path12
 a.grades=32
 for(const l of [10,14])sim.reserve12(x,id(l))
 const {queue}=sim.portal12(x,id(10))
 assert.equal(queue.length,2)
 sim.join(x,queue[0].id,true)
 assert.equal(a.transfer,-1)
 a.grades=90
 assert.ok(sim.program(x,queue[0].id).ok)
 assert.ok(!sim.program(x,queue[1].id).ok)
 x.d=queue[0].until
 sim.join(x,queue[0].id,true)
 assert.equal(a.transfer,-1)
 assert.equal(sim.portal12(x,id(10)).queue.length,0)
 x.d=x.start+28
 assert.ok(sim.program(x,id(10)).ok)
 sim.join(x,id(10),true)
 assert.equal(x.id,id(10))
 assert.equal(p.awards[0].end,2)
 const aid=a.aid
 a.grades=31
 assert.equal(sim.minutes(x),0)
 x.d=x.start+181
 sim.academic12(x)
 assert.equal(p.repeats,12)
 sim.tutor12(x,true)
 a.grades=78
 x.d=x.start+363
 sim.academic12(x)
 assert.equal(p.credits,18)
 a.season[0]=5
 a.season[2]=95
 x.d=x.start+365
 sim.annual(x)
 assert.equal(a.aid,aid)
 assert.equal(p.awards.length,1)
 assert.ok(p.film>0)
 assert.equal(a.junior,1)
 assert.ok(sim.available(a,15))
 assert.ok(!sim.rules12(a,sim.code(sim.US===0?1:0,15)).pass)
 sim.join(x,id(15),true)
 assert.equal(x.id,id(15))
 assert.ok(p.awards.at(-1).left)
 sim.offerMedical101(x,3,'ACL tear',200)
 sim.decideMedical101(x,true)
 x.d=x.start+365
 sim.annual(x)
 assert.equal(p.medical,1)
 assert.equal(a.credits,1)
}
{
 const x=prospect()
 sim.join(x,id(15))
 const a=x.a,t=a.life,p=a.path12
 t.agent=3
 const baseline=sim.nil102(x,1)
 x.book.nil=150
 assert.ok(sim.nil102(x,1)>baseline)
 sim.sign12(x,0,1)
 sim.sign12(x,1,0)
 assert.equal(p.deals.length,1)
 const d=p.deals[0],cash=a.cash,stress=t.stress,chem=t.chem
 a.stats[2]+=25
 for(let i=0;i<85;i++){sim.endorse12(x);x.d++}
 assert.equal(d.paid,d.rate*3)
 assert.equal(d.bonus,d.rate)
 assert.equal(a.cash-cash,d.paid+d.bonus-d.fees-d.tax-d.home)
 assert.ok(t.stress<stress&&t.chem>chem&&d.home>0)
}

{
 const x=prospect(),a=x.a,p=a.path12
 sim.visit12(x,id(12),0,0)
 sim.join(x,id(12),true)
 const v=p.visits[0]
 assert.equal(v.speaker,sim.bench88(x).staff[0][0])
 assert.equal(a.aid,95)
 assert.equal(sim.program(x,id(12)).sportsAid,0)
 sim.promote88(x,0)
 assert.notEqual(v.speaker,v.responses[0][1])
 assert.equal(a.life.pledges.at(-1)[4],v.speaker)
 assert.equal(sim.program(x,id(12)).promise,v.responses[0][2])
 a.hurt=4
 sim.sign12(x,2,1)
 const d=p.deals[0],cash=a.cash
 sim.endorse12(x)
 assert.equal(d.missed,1)
 assert.equal(d.paid,Math.round(d.rate/2))
 assert.equal(a.cash-cash,d.paid-d.fees-d.tax-d.home)
 const old=structuredClone(x)
 old.version=8
 delete old.a.path12
 sim.upgrade4(old)
 assert.equal(old.a.path12.awards[0].academic,a.aid)
}
for(let job=0;job<=3;job++){
 const x=prospect(job?35:18,job)
 while(!x.results.length)sim.tick(x)
 for(const e of x.results[0].tape8){
  const m=e[10]
  assert.ok(m.floor.includes(e[5])&&m.floor.includes(m.def))
  assert.ok(m.passes.every(id=>id!==e[5]&&m.floor.slice(0,5).includes(id)))
  if(e[8])assert.equal(m.passes.at(-1),e[8])
 }
 if(!job)continue
 const i=job===1?0:1,r=sim.bench88(x)
 sim.interview12(x,i,0)
 assert.equal(r.interviews.length,0)
 while(!x.finished)sim.tick(x)
 sim.interview12(x,i,r.staff[i][2])
 const v=r.interviews[0],budget=x.front.budget
 sim.negotiate12(x,0,1)
 assert.equal(x.front.budget,budget-Math.round(v.ask*.65))
 while(x.year===1)sim.tick(x)
 assert.equal(x.id,v.id)
 assert.equal(r.staff[0][0],v.lead)
 if(job===1)assert.equal(r.staff[0][1],v.deputy)
 assert.ok(r.tree.length)
}
console.log('Travel, rankings, visits, portal, JUCO, scholarships, medicine, NIL, film and interviews passed')


// The film acceptance check independently reconstructs every score and box.
for(let seed=1;seed<=1000;seed++){
 const x=sim.newGame({name:'Film',job:seed%4,age:seed%4?35:16,seed,home:sim.US,
  auto:false,h:192,w:88,span:199,pos:seed%5,division:seed%2?15:24})
 sim.play(x,0,1)
 const game=x.results[0],points=new Map(),scores=[0,0]
 for(const e of game.tape8){
  scores[e[2]]+=e[4]
  assert.deepEqual(scores,e.slice(6,8))
  points.set(e[5],(points.get(e[5])||0)+e[4])
 }
 assert.deepEqual(scores,game.scores)
 for(const [uid,,pts] of game.boxes.flat()){
  assert.equal(pts,points.get(uid)||0)
  points.delete(uid)
 }
 assert.equal(points.size,0)
}
console.log('1,000 game scores and scorer ledgers reconciled')
