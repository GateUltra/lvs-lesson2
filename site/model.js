'use strict';
// The reference track reads the schematic only. No binding hints or layout counts enter this pass.
const LVS=(()=>{
 function schematic_graph(input){
   const s=input.schematic, nets=new Set(Object.keys(s.ports||{})),edges=[],devices=[],seen=new Set();
   for(const {id,type,pins} of s.devices){
     if(!id||seen.has(id)||!type)throw Error('Invalid device '+id);
     seen.add(id);devices.push({id,type});
     for(const [pin,net] of Object.entries(pins)){
       if(!pin||typeof net!=='string'||!net)throw Error('Unconnected pin '+id+'.'+pin);
       nets.add(net);edges.push({device:id,pin,net})
     }
   }
   return {devices,nets:[...nets].sort(),edges,device_count:devices.length,net_count:nets.size,edge_count:edges.length}
 }
 const mapOf=g=>Object.fromEntries(g.edges.map(e=>[e.device+'.'+e.pin,e.net]));
 const block=(id,G,D,S)=>({id,type:id.startsWith('mp')?'pmos':'nmos',pins:{G,D,S}});
 const graph=devices=>schematic_graph({schematic:{devices}});
 const inverter=graph([block('mp1','a','y','vdd'),block('mn1','a','y','vss')]);
 const chain=graph([block('mp1','a','mid','vdd'),block('mn1','a','mid','vss'),block('mp2','mid','y','vdd'),block('mn2','mid','y','vss')]);
 const rotated=graph([block('mn1','u','q','vss'),block('mp1','u','q','vdd')]);
 const specification={
   gate:['mp1.G','mn1.G'],rail:['mp1.S','mn1.S'],drain:['mp1.D','mn1.D'],fix:Object.keys(mapOf(inverter)),
   report:Object.keys(mapOf(inverter)),first:['mn1.D','mp1.S','mp1.G','mn1.S','mp1.D','mn1.G'],both:Object.keys(mapOf(chain))
 };
 function puzzle(k){
   const all=mapOf(k==='both'?chain:k==='first'?rotated:inverter),keys=specification[k];
   const links=Object.fromEntries(keys.map(pin=>[pin,null]));
   if(k==='fix')Object.assign(links,all,{'mn1.G':'y','mn1.D':'a'});
   if(k==='both')Object.assign(links,all,{'mp1.D':'y','mn2.D':'mid'});
   return {links,selected:k==='gate'?null:keys[0]}
 }
 function grade(k,state){
    const expected=mapOf(k==='both'?chain:k==='first'?rotated:inverter);
    const pins=specification[k];
    const ok=k==='gate'?Object.keys(state.links).filter(p=>state.links[p]).length===2&&pins.every(p=>state.links[p]==='a'):pins.every(p=>state.links[p]===expected[p]);
    const missing=k!=='gate'&&pins.some(p=>!state.links[p]);
    return {ok,line:ok?k+'ok':missing?'blank':k==='first'?'reportbad':k+'bad'}
 }
 // Independent teaching case. The first stage is a two-input NAND, the second an inverter.
 const reference=graph([block('mp1','a','n','vdd'),block('mp2','b','n','vdd'),block('mn1','a','n','k'),block('mn2','b','k','vss'),block('mp3','n','y','vdd'),block('mn3','n','y','vss')]);
 const target=mapOf(reference);
 const original=Object.freeze({
   'mp1.G':'a','mp1.D':'N17','mp1.S':'vdd','mp2.G':'b','mp2.D':'N42','mp2.S':'vdd',
   'mn1.G':'b','mn1.D':'N17','mn1.S':'N42','mn2.G':'a','mn2.D':'N17','mn2.S':'vss',
   'mp3.G':'N17','mp3.D':'y','mp3.S':'vdd','mn3.G':'N17','mn3.D':'y','mn3.S':'vss'
 });
 const nets=['a','b','N17','N42','y','vdd','vss'];
 const pins=Object.keys(target);
 const counts=links=>Object.values(links).reduce((r,n)=>(r[n]=(r[n]||0)+1,r),{});
 function review(links,binding){
    const bound=['N17','N42'].includes(binding);
    const aliases={a:'a',b:'b',y:'y',vdd:'vdd',vss:'vss',N17:!bound?'?':binding==='N17'?'n':'k',N42:!bound?'?':binding==='N42'?'n':'k'};
    const rows=pins.map(id=>({id,expected:target[id],raw:links[id],mapped:aliases[links[id]],pass:aliases[links[id]]===target[id]}));
    const changes=pins.filter(p=>links[p]!==original[p]).map(id=>({id,from:original[id],to:links[id]}));
    const valid=Object.keys(links).length===pins.length&&pins.every(p=>nets.includes(links[p]));
    const degrees=counts(links),expected=counts(target);
    const degreeMatch=valid&&bound&&nets.every(n=>degrees[n]===expected[aliases[n]]);
    const errors=rows.filter(r=>!r.pass);
    return {aliases,bound,valid,rows,changes,degrees,degreeMatch,errors,pass:bound&&valid&&errors.length===0&&changes.length<=4}
 }
 function submission(links){
   const schematic=JSON.parse(JSON.stringify(Course.layout.schematic));
   for(const d of schematic.devices)for(const p of Object.keys(d.pins))d.pins[p]=links[d.id+'.'+p];
   return schematic_graph({schematic})
 }
 return {submission,rotated,schematic_graph,mapOf,chain,inverter,specification,puzzle,grade,reference,original,target,pins,nets,review,counts}
})();
if(typeof module!=='undefined')module.exports=LVS;
