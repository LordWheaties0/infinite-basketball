// Run with node tests/pro.mjs. Load the same scripts as the offline worker.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync(new URL('../Infinite-Basketball-10.0-RC.html',import.meta.url),'utf8')
const source=[...html.matchAll(/<script data-game="[^"]+">([\s\S]*?)<\/script>/g)].map(m=>m[1]).join('\n;\n')
const api=Function('document',source+`
 return {newGame,tick,US,pro13,room13,field13,berth87,board13,package86,reserve13,
  consent13,issue13,finishDraft13,select13,inspect13,exchange13,bid13,holdCost13,
  extension86,assign13,request13,minutes,pyramid13,vote13,fiscal13,settle13,standings,
  pending89,unavailable86,cap13,renewDeal13,sign4,report13}
`)({getElementById:()=>null})
function career(job=2,seed=329){
 const x=api.newGame({seed,job,age:job?35:20,name:'Test',division:21,h:194,w:88,span:199,pos:2,home:api.US,auto:false})
 x.front.budget=8000
 return x
}
function ahead(x,n){for(let k=0;k<n;k++)api.tick(x)}
function roster(x){
 const all=x.teams.flat()
 assert.equal(new Set(all.map(m=>m.uid)).size,96)
 assert.ok(all.every(m=>m.years>0&&m.pay>0&&Number.isFinite(m.v)))
 assert.ok(x.teams.every(t=>t.length===12))
 assert.ok(Number.isFinite(x.front.budget))
 return all.map(m=>m.uid)
}
function deal(x,type=1){
 for(let k=0;k<12;k++){
  const clubs=[0,1,2],players=clubs.map(i=>x.teams[i][k].uid)
  const q={clubs,players,pick:type==null?null:[0,2,type]}
  if(!api.package86(x,q).error)return q
 }
 throw Error('No valid trade')
}
{
 const x=career(),p=api.pro13(x)
 const first=roster(x),budget=x.front.budget,q=deal(x)
 assert.ok(api.reserve13(x,q))
 assert.ok(!api.reserve13(x,q))
 assert.ok(!api.issue13(x,0,2,1))
 assert.ok(!api.select13(x))
 assert.ok(api.consent13(x,true))
 assert.deepEqual(roster(x),first)
 assert.equal(x.front.budget,budget)
 const restored=JSON.parse(JSON.stringify(x))
 ahead(restored,7)
 assert.ok(!api.pending89(restored))
 assert.deepEqual(roster(restored),first)
 assert.equal(api.pro13(restored).rights.length,0)
 assert.ok(api.consent13(x,true))
 assert.ok(!api.consent13(x,true))
 q.players.forEach((uid,i)=>assert.ok(x.teams[(i+1)%3].some(m=>m.uid===uid)))
 assert.equal(p.rights.length,1)
 assert.ok(!api.issue13(x,0,1,0))
 for(let y=2;y<=4;y++){
  x.year=y;p.order=[0,1,2,3,4,5,6,7]
  const r=api.room13(x)
  assert.equal(r.slots[0][1],y===4?2:0)
  api.room13(x)
  assert.equal(p.ledger.length,y-1)
 }
 assert.equal(p.ledger[0][4],2)
 assert.equal(p.rights.length,0)
 assert.ok(api.issue13(x,0,4,3))
 assert.ok(!api.issue13(x,4,3,1))
 x.year++
 assert.deepEqual(api.room13(x).slots[4],[4,0])
 assert.deepEqual(api.room13(x).slots[0],[0,4])
}
{
 const x=career(),p=api.pro13(x)
 x.book.ceiling=5000
 const m=api.board13(x,0)[0].m
 for(let j=0;j<3;j++)assert.ok(api.inspect13(x,m.uid,j))
 assert.ok(!api.inspect13(x,m.uid,0))
 assert.ok(api.report13(x,m).error>=5)
 assert.ok(api.exchange13(x,3))
 assert.ok(!api.exchange13(x,5))
 api.finishDraft13(x,true)
 assert.equal(api.room13(x).cursor,3)
 const target=api.board13(x,0)[0].m
 assert.ok(api.sign4(x,x.front.offers.indexOf(target),0))
 assert.equal(x.teams[0][0].uid,target.uid)
 assert.ok(!api.board13(x,4).some(t=>t.m.uid===target.uid))
 api.finishDraft13(x)
 assert.equal(p.drafts[0][1].length,8)
 assert.equal(new Set(p.drafts[0][1].map(v=>v[3])).size,8)
 roster(x)
}
{
 const x=career(),f=x.front,old=x.teams[0][0],m=f.offers.find(m=>!m.draft)
 x.teams[0].forEach(p=>{p.years=3})
 x.book.ceiling=api.cap13(x,0,0,old)+200
 assert.match(api.bid13(x,m,old,200,1,2,75,1),/option/)
 assert.ok(f.offers.includes(m))
 x.book.ceiling=5000
 assert.equal(api.bid13(x,m,old,200,1,2,75,1),'')
 assert.equal(x.teams[0][0],m)
 m.exercise13=true
 api.renewDeal13(x,m,0)
 assert.equal(m.pay,220)
 assert.equal(m.years,1)
 assert.equal(m.option13,0)
 m.tenure13=2;m.faith=80;x.book.ceiling=1
 assert.equal(api.holdCost13(x,m),253)
 assert.equal(api.extension86(x,m,2).error,'')
 api.pro13(x).renounced.push(m.uid)
 assert.equal(api.extension86(x,m,2).error,'Future cap')
}
{
 const x=career(1),m=x.teams[0][0]
 m.age=22
 assert.ok(api.assign13(x,m.uid,0))
 ahead(x,7)
 assert.equal(m.two13.games,1)
 assert.equal(x.results[0].boxes[0].find(b=>b[0]===m.uid)[1],0)
 assert.ok(api.assign13(x,m.uid,1))
 ahead(x,46)
 assert.equal(m.two13.days,45)
 assert.ok(api.unavailable86(x,m))
 assert.ok(!api.assign13(x,m.uid,1))
 ahead(x,32);x.book.ceiling=5000
 assert.ok(api.assign13(x,m.uid,2))
 assert.ok(!m.two13)
}
{
 const x=career(0)
 x.d=x.start+206;x.a.cash=500
 assert.ok(api.request13(x,true))
 ahead(x,3)
 assert.equal(api.minutes(x),0)
 assert.equal(api.pro13(x).flights.length,1)
 ahead(x,4)
 assert.ok(x.a.back86<=x.d)
}
{
 const x=career(3),p=api.pro13(x)
 x.front.club86={fans:99,notes:[]}
 assert.ok(api.vote13(x,2,true))
 const amount=x.front.budget
 assert.ok(!api.vote13(x,2,true))
 assert.equal(amount,x.front.budget)
 assert.equal(api.fiscal13(x).debt,165)
 for(let i=0;i<3;i++)api.settle13(x)
 assert.equal(api.fiscal13(x).debt,0)
 p.pyramid=true;x.finished=true;x.table=[0,10,15,12,9,16,18,17]
 const id=x.id,pay=x.teams[0][0].pay
 assert.ok(api.pyramid13(x))
 assert.equal(x.id,id-1)
 assert.equal(x.front.budget,amount+300)
 assert.equal(x.teams[0][0].pay,Math.round(pay*.82))
}
for(const job of [2,3]){
 const x=career(job)
 x.book.ceiling=5000
 const p=api.pro13(x)
 p.pyramid=true
 for(let year=1;year<=5;year++){
  const q=deal(x,null)
  assert.ok(api.reserve13(x,q))
  assert.ok(api.consent13(x,true))
  assert.ok(api.consent13(x,true))
  assert.ok(api.select13(x))
  while(x.year===year)api.tick(x)
  roster(x)
  const h=x.book.circuit.years[0]
  assert.equal(new Set(h.ids).size,4)
  assert.ok(h.ids.includes(h.champ))
  assert.ok(h.field13.rows.every(r=>Number.isFinite(r.score)))
  assert.equal(p.drafts.length,year)
  assert.equal(p.drafts[0][1].length,8)
  assert.equal(p.taxes.length,year)
 }
 console.log('Five seasons passed for role',job)
}
console.log('Pro transactions, calendar, fiscal and tournament checks passed')


// One automatic bid even when the league winner also won last season's cup.
{
 const x=career(),rank=[0,1,2,3,4,5,6,7]
 const selection=api.field13(x,rank,7,0)
 assert.deepEqual(selection.automatic,[0,7])
 assert.deepEqual(selection.ids,[0,7,1,2])
 assert.equal(selection.atLarge[2],3)
}
// An unsuccessful political campaign charges only the nonrefundable filing fee.
{
 const x=career(3),p=api.pro13(x),before=x.front.budget
 x.front.club86={fans:0,notes:[]}
 p.debt.push({year:0,k:1,payment:165,left:2})
 assert.equal(api.vote13(x,2,false),false)
 assert.equal(x.front.budget,before-20)
 assert.equal(p.debt.length,1)
 assert.equal(x.front.club86.build,undefined)
}
// A promised team option is an actual future commitment, including the raise.
{
 const x=career(),m=x.teams[0][0]
 m.years=1;m.next86=[100,2,2,75]
 assert.equal(api.cap13(x,0,3)-api.cap13(x,0,3,m),110)
 api.renewDeal13(x,m,0)
 assert.equal(m.years,2)
 assert.equal(m.option13,2)
 assert.equal(m.guarantee13,75)
 m.exercise13=false
 api.renewDeal13(x,m,0)
 api.renewDeal13(x,m,0)
 assert.ok(m.leave13)
}
console.log('Automatic bids, failed votes and option accounting passed')
