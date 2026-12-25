'use strict';
const a=require('node:assert/strict'),L=require('../site/model.js');
const raw=require('../production/tiny_lvs.json');
const ref=L.schematic_graph(raw);
a.deepEqual([ref.device_count,ref.net_count,ref.edge_count],[2,4,6]);
a.deepEqual(L.mapOf(ref),L.mapOf(L.inverter));
a.deepEqual(L.schematic_graph({...raw,layout:null}),ref);
const extra=structuredClone(raw);extra.schematic.ports.spare='output';
a.equal(L.schematic_graph(extra).net_count,5);
const repeated=structuredClone(raw);repeated.schematic.devices[0].pins.D='a';
a.equal(L.schematic_graph(repeated).edge_count,6);
for(const key in L.specification){
 const task=L.puzzle(key),correct=L.mapOf(key==='both'?L.chain:key==='first'?L.rotated:L.inverter);
 a.ok(!L.grade(key,task).ok);
 for(const p of L.specification[key])task.links[p]=correct[p];
 a.ok(L.grade(key,task).ok,key);
 if(key==='gate'){task.links['mp1.D']='a';a.ok(!L.grade(key,task).ok)}
}
const r=L.review(L.original,'N17');
a.equal(r.degreeMatch,true);a.equal(r.errors.length,4);a.equal(r.pass,false);
const fixed={...L.original,'mp2.D':'N17','mn1.G':'a','mn2.G':'b','mn2.D':'N42'};
a.ok(L.review(fixed,'N17').pass);
a.ok(!L.review(fixed,'N42').pass);
a.ok(!L.review(fixed,'').pass);
for(const pin of L.pins)for(const n of L.nets){
 a.equal(L.review({...fixed,[pin]:n},'N17').pass,n===fixed[pin],pin+' → '+n);
}
const swapped=Object.fromEntries(L.pins.map(id=>[id,({N17:'N42',N42:'N17'})[fixed[id]]||fixed[id]]));
const tooMany=L.review(swapped,'N42');
a.ok(tooMany.changes.length>4 && !tooMany.pass && tooMany.errors.length===0);
console.log('Model OK: reference, 7 puzzles, blind swaps, both aliases, edit budget and 126 pin choices.');
