import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const {qualify,speak,chat}=await import(pathToFileURL(resolve(process.argv[2],'problem.mjs')))
const tests={}
function check(id,test){try{test();tests[id]=true}catch{tests[id]=false}}
check('A.fresh',()=>{let n=0;assert.deepEqual(qualify([()=>{n++;return false},()=>true],[true,true]),{pass:false,results:[false,true]});assert.equal(n,1)})
check('A.throw',()=>assert.deepEqual(qualify([()=>{throw Error()},()=>true],[]),{pass:false,results:[false,true]}))
check('A.empty',()=>assert.equal(qualify([],[]).pass,false))
check('A.pass',()=>assert.deepEqual(qualify([()=>true],[false]),{pass:true,results:[true]}))
check('B.early',()=>{const events=[];speak('k',['a','b'],s=>{events.push('s'+s);return s},s=>events.push('p'+s),new Map(),7);assert.deepEqual(events,['sa','pa','sb','pb'])})
check('B.replay',()=>{const c=new Map(),events=[];let n=0;for(let i=0;i<2;i++)speak('k',['a','b'],s=>{n++;return s},s=>events.push(s),c,2);assert.equal(n,2);assert.equal(events.join(''),'abab');assert.equal(c.get('k'),'ab')})
check('B.oversize',()=>{const c=new Map([['x','11']]);let out='';speak('k',['123','456'],s=>s,s=>out+=s,c,3);assert.equal(out,'123456');assert.deepEqual([...c],[['x','11']])})
check('B.eviction',()=>{const c=new Map([['x','11'],['y','2']]);speak('k',['123'],s=>s,()=>{},c,4);assert.deepEqual([...c],[['y','2'],['k','123']])})
const fresh=()=>({plan:{dest:'X',limit:5},turns:[{user:'a',reply:'b'}]})
check('C.context',()=>{const t=fresh(); chat(t,'joke',null,()=> 'haha');chat(t,'resume',{limit:2},q=>{assert.deepEqual(q,{prior:[...fresh().turns,{user:'joke',reply:'haha'}],plan:{dest:'X',limit:2},user:'resume'});return 'ok'});assert.deepEqual(t.plan,{dest:'X',limit:2})})
check('C.failure',()=>{let t=fresh();try{chat(t,'x',{limit:8},()=>{throw Error()})}catch{}assert.deepEqual(t,fresh())})
check('C.isolation',()=>{let t=fresh();chat(t,'z',{},q=>{q.prior[0].reply='bad';q.plan.limit=0;return 'yes'});assert.deepEqual(t.turns[0],fresh().turns[0]);assert.deepEqual(t.plan,fresh().plan)})
check('C.output',()=>{let t=fresh();assert.equal(chat(t,'q',null,()=> 'r'),'r');assert.deepEqual(t.turns.at(-1),{user:'q',reply:'r'})})
console.log(JSON.stringify(tests))
