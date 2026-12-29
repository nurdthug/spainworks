import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html=readFileSync(process.argv[2]||new URL('../investors/commit/index.html',import.meta.url),'utf8');
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
const script=scripts.find(m=>m[1].includes('function parseAmountCents('))[1];
const nodes=new Map(), handlers={}, calls=[];
function el(value=''){return {value,checked:true,hidden:false,style:{},classList:{toggle(){},add(){}},textContent:'',innerHTML:'',addEventListener(n,fn){handlers[n]=fn},querySelectorAll(){return []}}}
const f=el();
for(const n of ['amt','cur','ctry','ctry2','nm','em','ph','ent','ttl','howk','ms','_honey','nofin','a1','a2','a3','euack','nonus','localok'])f[n]=el();
Object.assign(f.cur,{value:'USD'});f.nm.value='Synthetic Test';f.em.value='qa@example.invalid';f.ph.value='0000000000';
const values={reg:'US',as:'Individual',basis:'Synthetic basis',eucat:'Synthetic category'};
const error=el();
f.querySelector=q=>q==='.err'?error:{value:values[q.match(/name=(\w+)/)[1]]||''};
const document={documentElement:{lang:''},querySelectorAll(){return []},querySelector(){return {offsetTop:0}},getElementById(n){if(n==='cf')return f;if(!nodes.has(n))nodes.set(n,el());return nodes.get(n)}};
let clock=Date.parse('2026-12-29T00:00:00Z');
class TestDate extends Date{static now(){return clock}}
const ctx=vm.createContext({document,localStorage:{getItem(){return null},setItem(){}},location:{search:''},navigator:{language:'en-US'},window:{scrollTo(){}},URLSearchParams,Intl,Date:TestDate,fetch:(url,opts)=>{calls.push({url,payload:JSON.parse(opts.body)});return Promise.resolve({json:()=>Promise.resolve({success:true})})}});
const injected=script.replace(/\}\)\(\);\s*$/, 'globalThis.test={parseAmountCents,amountCents,amountText,set,check,rows,show,highMin,freshFx,EUR_MIN_CENTS};})();');
assert.notEqual(script,injected);
vm.runInContext(injected,ctx);
const t=ctx.test;
const cases=[
 ['es','5.000',500000],['es','5.000,50',500050],['es','5000,50',500050],['en','5,000.50',500050],['en','5000.50',500050],
 ['es','4.999,99',499999],['en','4,999.99',499999],['en','5000',500000],['es','5000',500000],
 ['es','5,000.50',null],['en','5.000,50',null],['en','5000.500',null],['es','5.00',null],['en','5,00',null],['es','5000,501',null],
 ['en','1e6',null],['en','-5000',null],['es','€5000',null],['en','5,00,0',null],['es','5 000',null],['en','90071992547409999',null],
 ['es',' 5.000,50 ',500050],['es','0,01',1],['en','0',0]
];
for(const [l,s,want] of cases)assert.equal(t.parseAmountCents(s,l),want,l+' '+s);
function set(l,raw,cur='USD'){f.amt.value='';t.set(l);f.amt.value=raw;f.cur.value=cur}
set('en','4,999.99');assert.equal(t.check(1),false);
set('en','5,000');assert.equal(t.check(1),true);
set('es','4.682,96','EUR');assert.equal(t.check(1),false);
set('es','4.682,97','EUR');assert.equal(t.check(1),true);
set('es','1','EUR');assert.equal(t.check(1),false);
assert.equal(t.EUR_MIN_CENTS,468297);
set('es','5.000,50','EUR');t.show(4);assert.match(t.rows()[0][1],/(?:5\.000|5000),50/);assert.match(t.rows()[1][1],/revisión manual/);
t.set('en');assert.equal(f.amt.value,'5000.50');assert.equal(t.amountCents(),500050);assert.match(t.rows()[0][1],/5,000\.50/);assert.match(t.rows()[1][1],/manual review/);
handlers.submit({preventDefault(){}});assert.equal(calls.length,1);assert.equal(calls[0].payload.Amount,'5000.50 EUR');assert.match(calls[0].payload['Currency minimum review'],/pending manual review/);await Promise.resolve();await Promise.resolve();await Promise.resolve();
set('en','5,000.50');t.show(4);handlers.submit({preventDefault(){}});assert.equal(calls.length,2);assert.equal(calls[1].payload.Amount,'5000.50 USD');
set('en','4,999.99');t.show(4);handlers.submit({preventDefault(){}});assert.equal(calls.length,2,'below minimum must not dispatch');
set('es','5,000.50');t.set('en');assert.equal(f.amt.value,'','invalid prior format cannot become valid on language switch');
set('es','200.000','USD');assert.equal(t.highMin(),true);set('es','199.999,99','USD');assert.equal(t.highMin(),false);set('es','200.000','EUR');assert.equal(t.highMin(),false);
clock=Date.parse('2027-01-05T00:00:00Z');assert.equal(t.freshFx(clock),false);set('es','4.682,96','EUR');assert.equal(t.check(1),true,'outdated FX: only nonbinding manual-review route');assert.match(t.rows()[1][1],/revisión manual/);handlers.submit({preventDefault(){}});assert.equal(calls.length,3);assert.match(calls[2].payload['Currency minimum review'],/pending manual review/);
console.log('PASS: '+cases.length+' parse fixtures, USD and EUR minimum boundaries, stale FX review, language switch, review/payload consistency, submission revalidation and USD-only eligibility threshold. All network calls mocked.');
