'use strict';
const Ink=(()=>{
const pine='#113c33',jade='#11735d',blue='#385f79',gold='#de9629',russet='#ae4029',linen='#fffdf5',mint='#daf1e2';
const clamp=t=>Math.max(0,Math.min(1,t)),ease=(x,a=0,b=1)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)},mix=(x,y,p)=>x+(y-x)*p;
const tx=(x,y,t,size=18,c=pine,anchor='middle',face='dm',weight=600)=>`<text x="${x}" y="${y}" font-family="${face},'Microsoft YaHei',sans-serif" font-weight="${weight}" font-size="${size}" fill="${c}" text-anchor="${anchor}">${t}</text>`;
const box=(x,y,w,h,r,fill,stroke='none',sw=1.5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const dot=(x,y,r,fill,stroke='none',sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const path=(d,c,w=3,f=1)=>f<=0?'':`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${clamp(f)} 2"/>`;
const g=(contents,opacity=1,tr='')=>opacity<=0?'':`<g opacity="${clamp(opacity)}" transform="${tr}">${contents}</g>`;
const chip=(x,y,w,t,c=pine,bg=mint,s=17)=>box(x,y,w,32,8,bg)+tx(x+w/2,y+22,t,s,c,'middle','mono');
const card=(x,y,w,h)=>box(x+1,y+5,w,h,15,'#31574417')+box(x,y,w,h,15,linen,'#b6ccbf');
const pulse=(x,y,t,c)=>dot(x,y,10+(t%1)*18,c+'18')+dot(x,y,8,c,'#fffce9',2.5);
const pick=(what,content)=>`<g data-pick="${what}" role="button" aria-label="${what}">${content}</g>`;
const ports=['vdd','a','y','vss'],pal={q:blue,u:jade,vdd:'#aa6411',a:jade,y:blue,vss:'#72543a',mid:'#876223'};
const loc={'mp1.G':[127,120],'mn1.G':[127,294],'mp1.S':[221,73],'mp1.D':[221,167],'mn1.D':[221,247],'mn1.S':[221,341]};
const trueEdges=LVS.mapOf(LVS.inverter);
function schematic(T,focus,p=1,choose=null,bend=0){
  const wires={a:'M40 207H98 M98 207V120H168 M98 207V294H180',y:`M221 155V259 M221 207H${267+bend*32}v${-24*bend}h45v${24*bend}H385`,vdd:'M221 38V93',vss:'M221 320V375'};
  let a=box(9,14,409,385,18,'#edf3e9','#cadcd1');
  const hot=k=>focus==='all'||focus===k||focus==='rails'&&k.startsWith('v');
  for(const [k,d] of Object.entries(wires)){
    a+=path(d,'#80978d',3);
    if(hot(k))a+=path(d,pal[k]+'28',13,p)+path(d,pal[k],4.3,p);
  }
  a+=tx(23,199,'a',25,jade,'start','mono')+tx(380,197,'y',25,blue,'end','mono')+dot(98,207,5,jade)+dot(221,207,5,blue);
  a+=path('M192 38H250 M200 375H242 M207 382H235 M214 389H228',pine,3)+tx(265,44,'vdd',19,pal.vdd,'start','mono')+tx(265,381,'vss',19,pal.vss,'start','mono');
  for(const [i,y] of [120,294].entries()){
    const id=i?'mn1':'mp1',c=i?blue:jade;
    a+=g(box(154,y-44,85,88,16,c+'17'),focus===id||focus==='pair'?1:0);
    a+=path(`M221 ${y-32}H194V${y+32}H221 M181 ${y-29}V${y+29}`,pine,4.3);
    if(!i)a+=dot(173,y,8,linen,pine,3);
    a+=tx(271,y-4,id,25,c,'start','mono')+tx(271,y+18,i?'NMOS':'PMOS',16,c,'start','mono');
  }
  for(const [id,[x,y]] of Object.entries(loc)){
    const n=trueEdges[id],c=pal[n],selected=choose?.links[id],on=choose?!!selected:hot(n)||focus===id||focus==='pins'&&p*6>=Object.keys(loc).indexOf(id);
    const badge=dot(x,y,on?17:13,on?c:linen,on?'#fbfff5':'#a5bcb1')+tx(x,y+6,id.at(-1),17,on?linen:pine,'middle','mono');
    a+=choose?pick(id,badge+dot(x,y,25,'transparent')):badge;
  }
  return a
}
const labels={gate:'G',drain:'D',rail:'S'};
function dataCard(title,sub,rows,on=-1){
 let a=card(448,33,423,348)+tx(475,77,title,23,pine,'start')+tx(475,107,sub,16,blue,'start','mono');
 rows.forEach(([lhs,rhs],i)=>{
   let y=125+i*(rows.length>4?39:56);
   a+=box(468,y,382,rows.length>4?34:47,8,on===i?'#fff0c5':'#eff4ed')+tx(482,y+(rows.length>4?23:31),lhs,18,pine,'start','mono')+tx(835,y+(rows.length>4?23:31),rhs,19,on===i?'#a55912':jade,'end','mono')
 });
 return a
}
const pins=['mp1.S','mp1.G','mp1.D','mn1.D','mn1.G','mn1.S'];
function graph(T,active=[],fraction=1,twist=0,wrong=false,route=0){
 let a='',circles='',squares='',paths='';
 const nets={vdd:54,a:151,y:262,vss:360},shift=twist;
 const rows=pins.map((pin,i)=>{
   const y=(i<3?116:298)+(i%3-1)*42+(i<3?-1:1)*shift*12;
   const n=wrong&&pin==='mn1.G'?'y':wrong&&pin==='mn1.D'?'a':trueEdges[pin];
   return {pin,n,y}
 });
 for(const [i,id] of ['mp1','mn1'].entries()){
   const y=(i?298:116)+(i?1:-1)*shift*12,c=i?blue:jade;
   squares+=box(36,y-64,141,132,14,'#294a3733')+box(36,y-68,141,132,14,c)+tx(95,y-2,id,25,linen,'middle','mono')+tx(95,y+21,i?'NMOS':'PMOS',16,'#d5eced','middle','mono')
 }
 for(const [i,{pin,n,y}] of rows.entries()){
   const end=nets[n]+(n==='a'?1:n==='y'?-1:0)*shift*16;
   const on=active.includes(pin)||active.includes(n)||active.includes('all');
   const wrongPin=wrong===true&&trueEdges[pin]!==n;
   const c=wrongPin?russet:pal[n];
   const d=route>0&&n==='y'?`M177 ${y}H${221+i*14} Q${251+i*14} ${y} ${251+i*14} ${y+(388-y)*route} L${393+i*10} ${end+(387-end)*route} Q${427+i*10} ${end+(385-end)*route} ${448+i*4} ${end}H480`:`M177 ${y}C${290+shift*57} ${y+shift*64} ${357-shift*30} ${end-shift*82} 480 ${end}`;
   if(fraction===0&&n!=='y')paths+=path(d,'#749488',3);
   else if(fraction===0)paths+=`<path d="${d}" stroke="#bc8054" stroke-width="2.6" stroke-dasharray="5 11" fill="none"/>`;
   else paths+=path(d,'#b9c9c1',2)+path(d,on?c+'29':'transparent',13,fraction)+path(d,on?c:'#749488',on?4.5:2.5,fraction);
   squares+=dot(177,y,15,linen,c,2)+tx(177,y+6,pin.at(-1),17,c,'middle','mono')
 }
 for(const [n,y0] of Object.entries(nets)){
   const y=y0+(n==='a'?1:n==='y'?-1:0)*shift*16, c=pal[n],lit=active.includes(n)||active.includes('all')||rows.some(r=>r.n===n&&active.includes(r.pin));
   circles+=dot(480,y,35,lit?c:linen,c,2.5)+tx(480,y+6,n,18,lit?linen:c,'middle','mono');
 }
 return paths+squares+circles
}
function ledger(T,lit,showCount=false,wrong=false,p=1,ordered=false){
 const rows=Object.entries(trueEdges);if(ordered)rows.push(...rows.splice(0,3));
 let a=card(551,25,321,364)+tx(577,65,showCount?T('Net degree','网络的度'):T('Pin records','引脚记录'),23,pine,'start');
 if(showCount){
   ports.forEach((net,i)=>{
     const hits=rows.filter(r=>r[1]===net).length,y=113+i*53;
     a+=tx(579,y,net,19,pal[net],'start','mono');
     for(let j=0;j<hits;j++)a+=box(667+50*j,y-19,44,20,5,pal[net]);
     a+=tx(843,y,''+hits,21,pine,'end','mono');
   });
   a+=chip(576,316,269,'1 + 2 + 2 + 1 = 6',pine,'#fae6af');
 }else{
    rows.forEach(([pin,n],i)=>{
      const on=lit.includes(pin)||lit.includes(n)||lit.includes('all'),bad=wrong&&['mn1.G','mn1.D'].includes(pin),c=bad?russet:on?jade:blue;
      if(bad)n=pin.endsWith('G')?'y':'a';
      const y=83+47*i;
      a+=g(box(567,y,290,39,7,bad?'#fce2d5':on?mint:'#f2f4ef')+tx(583,y+26,pin,19,c,'start','mono')+tx(718,y+26,'→',20,c)+tx(837,y+26,n,20,c,'end','mono'),ease(p,i*.112,i*.112+.18));
    })
 }
 return a
}
function hero(T,p,cover){
 let s=`<image href="exchange.png" x="0" y="-17" width="896" height="448" preserveAspectRatio="xMidYMid slice"/>`;
 const f=cover?0:ease(p);
 const cords=['M549 116C482 103 489 243 578 223S665 113 719 128','M612 90C527 66 610 232 696 227S733 76 796 98'];
 if(!cover)cords.forEach((d,i)=>s+=path(d,'#ffdd7460',9,ease(p,i*.23,.74+i*.18))+path(d,'#fff7bd',2.6,ease(p,i*.23,.74+i*.18)));
 s=g(s,1,`translate(${-f*101} ${-f*18}) scale(${1+f*.13})`);
 const title=T('Connectivity','原理图连接图');
 s+=`<defs><linearGradient id="shade"><stop stop-color="#071e19" stop-opacity=".94"/><stop offset="1" stop-color="#071e19" stop-opacity="0"/></linearGradient></defs>`+box(0,0,558,414,0,'url(#shade)');
 if(cover||p<.61)s+=g(path('M46 102H101','#ffd481',4)+tx(45,135,'LVS   /   02',19,'#ffdc8f','start','mono')+tx(42,197,T('Schematic',title),T(50,43),linen,'start','display')+tx(42,247,T('connectivity','Schematic connectivity'),T(50,20),T(linen,'#ffdda1'),'start',T('display','dm')),cover?1:1-ease(p,.32,.6));
 if(!cover){
   for(const i of [0,1]){
     const scale=i?.44:.86;
     const sheet=box(-5,-5,438,427,5,'#fcf9ec','#cca969')+schematic(T,'a');
     s+=g(sheet,ease(p,.32+i*.07,.54+i*.07),'translate('+(i?60:335)+' '+(i?115:32)+') rotate('+(i?-9:3)+' 180 180) scale('+scale+')');
   }
   s+=switchboard(T,p,'desk')
 }
 return s
}
// The sockets, schematic pins and graph vertices use one set of coordinates.
function switchboard(T,p,k){
 const start=k==='desk',trace=k==='trace',slide=start?ease(p,.70,1):1;
 const turn=trace?ease(p,.67,1):start?0:1-ease(p,.04,.8);
 const X=344+turn*94, pinsY=[125,312], lit=start?0:trace?ease(p,.01,.33):1;
 const f=start?0:trace?ease(p,.28,.82):1;
 let art=box(0,0,896,414,0,'#0c2d2c')+
 '<defs><linearGradient id="brass" x2=".25" y2="1"><stop stop-color="#fff3bc"/><stop offset=".5" stop-color="#de9e45"/><stop offset="1" stop-color="#7c4619"/></linearGradient><pattern id="holes" width="44" height="44" patternUnits="userSpaceOnUse"><circle cx="22" cy="22" r="9" fill="#0a2222" stroke="#34544a" stroke-width="2"/><circle cx="22" cy="22" r="5" fill="none" stroke="#446557"/></pattern></defs>';
 art+=box(22,86,852,268,12,'url(#holes)','#467060')+tx(40,55,k==='same'?T('One continuous net','一个连续网络'):T('How many nets?','这里有几个网络？'),29,linen,'start')+tx(854,54,'INV   /   01',18,'#a6ceb8','end','mono');
 function socket(x,y,label,c,live){
   return dot(x,y,28,'#071d20')+dot(x,y,25,'url(#brass)')+dot(x,y,20,live?c:'#133638','#372e1f',2)+tx(x,y+7,label,20,linen)
 }
 const cords=[['M106 219H'+X,lit],...pinsY.map(y=>['M'+X+' 219V'+y+'H674',f])];
 for(let [d,u] of cords)art+=path(d,'#041c1e',21)+path(d,'#587366',13)+path(d,'#ffc04c40',28,u)+path(d,'#c5802d',15,u)+path(d,'#ffe19b',6,u);
 for(let [i,y] of pinsY.entries()){
   art+=box(669,y-29,154,60,12,i?blue:jade,'#8ab2a6')+tx(753,y+8,i?'mn1':'mp1',23,linen)+socket(674,y,'G',i?blue:jade,f>.97)
 }
 art+=socket(106,219,'a',jade,true)+pulse(X,219,(p*3)%1,'#ffd375');
 if(!start&&lit<1)art+=dot(mix(106,X,lit),219,8,'#fffbca');
 if(f>0&&f<1)for(const y of pinsY){
   const dy=Math.abs(y-219),q=(dy+674-X)*f;
   art+=dot(X+Math.max(0,q-dy),219+Math.sign(y-219)*Math.min(q,dy),8,'#fffdea')
 }
 art+=g(tx(448,392,T('1 net    /    2 pins','1 个网络    /    2 个引脚'),21,'#ffe6ac'),k==='same'?ease(p,.12,.47):0);
 return g(art,slide,'translate('+((1-slide)*896)+' 0)');
}
function liftPins(T,p){
 const f=ease(p,.05,.87),d=ease(p,.03,.55),h=ease(p,.26,.96);
 const start=[[441,38],[260,207],[605,207],[441,375]];
 const pos={};
 let a=g(schematic(T,'all'),1-d,'translate(220 0)');
 const change=(u,v,m)=>mix(u,v,m);
 ports.forEach((n,i)=>pos[n]=[change(start[i][0],700,h),change(start[i][1],[54,151,262,360][i],h)]);
 let leads='',labels='';
 for(const [i,id] of pins.entries()){
    const net=trueEdges[id],c=pal[net],q=ease(p,.07+(i%3)*.035,.74+(i%3)*.045);
    const x=mix(loc[id][0]+220,397,q),y=mix(loc[id][1],(i<3?116:298)+(i%3-1)*42,q);
    const [u,v]=pos[net],curve='M'+x+' '+y+'C'+mix(x,u,.40)+' '+y+' '+mix(x,u,.62)+' '+v+' '+u+' '+v;
    leads+=g(path(curve,c+'30',11)+path(curve,c,3.6),ease(p,.05,.34));
    labels+=dot(x,y,15,linen,c,2.4)+tx(x,y+6,id.at(-1),17,c)
 }
 a+=leads;
 for(let i=0;i<2;i++){
   const x=mix(414,256,f),y=mix(i?294:120,i?298:116,f);
   a+=g(box(x,y-68,141,132,14,i?blue:jade)+tx(x+60,y-2,i?'mn1':'mp1',25,linen)+tx(x+60,y+21,i?'NMOS':'PMOS',16,mint),d)
 }
 for(const [net,[x,y]] of Object.entries(pos))a+=g(dot(x,y,17+h*18,pal[net])+tx(x,y+6,net,17,linen,'middle','mono'),d);
 return a+labels+g(chip(31,188,173,T('2 devices','2 个器件'))+chip(755,188,121,T('4 nets','4 个网络'),blue,'#dce9ef'),ease(p,.68,1));
}
function probeNet(T,k,p){
 const pickup=k==='hunt',live=pickup?1:ease(p,.03,.84);
 let a=schematic(T,'')+card(448,33,423,348)+tx(477,79,T('Follow input a','追踪输入 a'),24,pine,'start');
 a+=path('M40 207H98',gold,7,ease(live,0,.32))+dot(40+58*ease(live,0,.32),207,6,gold);
 for(const [i,y] of [120,294].entries()){
   const tip=ease(live,.31,1);
   a+=path('M98 207V'+y+'H108',gold,5,tip)+dot(98,mix(207,y,tip),6,gold);
   a+=box(476,122+78*i,366,63,10,'#f2f4ea')+tx(496,161+i*78,(i?'mn1':'mp1')+' .  ?',22,pine,'start','mono')+tx(807,161+i*78,'a',23,jade);
 }
 a+=chip(476,302,366,T('Stop at the device boundary','沿分岔追到器件边界'),pine,'#ffedc6');
 return a
}
function retrace(T,p){
 const f=ease(p,.34,.72);
 let s=g(graph(T,['all']),1-f)+g(schematic(T,''),f)+ledger(T,['mp1.S']);
 const d='M556 215H487Q465 215 465 193V96Q465 73 441 73H221V38';
 s+=g(path(d,'#dea13940',16)+path(d,gold,5,ease(p,.46,.91)),f);
 return s+g(dot(221,73,22,'none',gold,4)+chip(276,85,130,'mp1.S',pine,'#ffe3ab'),ease(p,.75,.94))
}
function render(view,k,p,T,cover=false){
 if(view.hasAttribute('data-stack')){view.removeAttribute('data-stack');view.setAttribute('viewBox','0 0 896 414')}
 const e=(a,b)=>ease(p,a,b);
 let s='',light=[],lit='all',wrong=false;
 const records=Object.entries(trueEdges).map(([id,n])=>[id,n]);
 if(k==='desk')s=hero(T,p,cover);
 else if(k==='trace'||k==='same')s=switchboard(T,p,k);
 else if(k==='scope'){
   s=box(0,0,896,414,0,'#0d322f')+tx(44,67,T('The reference','原理图基准'),30,linen,'start');
     for(let i=0;i<2;i++){
       const x=i?520:46;
       s+=g(box(x,98,324,239,14,i?'#102b2b':'#204a40','#568671')+tx(x+162,311,i?T('Layout','版图'):T('Schematic','原理图'),23,linen)+
         (i?Array.from({length:7},(_,j)=>box(x+42+j*34,136+j%3*21,23,100-j%3*18,1,j%2?blue:gold)).join(''):g(schematic(T,'all'),1,'translate(116 111) scale(.414)')),i?.2+e(.6,.9)*.35:1);
     }
     s+=tx(448,230,'↔',36,'#fad180')+path('M49 350H368',gold,5,e(0,.75))
 }else if(k==='input'||k==='hunt')s=probeNet(T,k,p);
 else if(['pair','ids','pins','model','input','hunt','fans','out','rails','supply','four','union'].includes(k)){
   const modes={pair:'mp1',ids:p<.5?'mp1':'mn1',pins:'pins',model:'rails',input:'a',hunt:'a',fans:'a',out:'y',rails:'rails',supply:'rails',four:'all',union:'all'};
   lit=modes[k];
   s=schematic(T,lit,e(0,.8));
   if(['pair','ids','pins','model'].includes(k)){
     s+=dataCard(T('Read the symbol','读懂器件符号'),'INV   /   2 DEVICES',
       k==='pins'||k==='model'?[['G',T('Gate','栅极')],['D',T('Drain','漏极')],['S',T('Source','源极')]]:[['mp1','PMOS'],['mn1','NMOS']],k==='model'?2:k==='pins'?Math.min(2,Math.floor(p*3)):k==='ids'&&p>.46?1:0);
     const hits=k==='pins'?Object.keys(loc).filter(id=>id.endsWith(['G','D','S'][Math.min(2,Math.floor(p*3))])):k==='model'?['mp1.S','mn1.S']:[];
     for(const id of hits){const [x,y]=loc[id];s+=dot(x,y,23,'none',gold,3)}
     if(k==='pair')s+=dot(173,120,11+15*e(.43,.77),'none',gold,3);
   }else if(['input','hunt','fans','out'].includes(k)){
     const a=k!=='out';
     s+=dataCard(a?T('Follow input a','追踪输入 a'):T('Follow output y','追踪输出 y'),T('ONE NET  /  TWO PINS','一个网络  /  两个引脚'),[['mp1.'+(a?'G':'D'),a?'a':'y'],['mn1.'+(a?'G':'D'),a?'a':'y']],p<.5?0:1);
     s+=chip(469,298,378,k==='hunt'?T('Select both gates','选中两个栅极'):T('One net name','只记一次网络名'),pine,'#f6dfab');
   }else{
     const i=Math.min(3,Math.floor(p*4));
     s+=dataCard(T('Distinct nets','网络清单'),k==='union'?'ports ∪ pin nets':'INV    /    NETS',[['a',T('input','输入')],['y',T('output','输出')],['vdd',T('power','电源')],['vss',T('ground','地')]],['rails','supply'].includes(k)?2+(p>.5?1:0):i);
   }
 }else if(k==='lift'){
   s=liftPins(T,p)
 }else if(k==='gold'){
   s=retrace(T,p)
 }else if(['file','walk','dedup'].includes(k)){
   const i=Math.min(5,Math.floor(p*6)),focus=k==='file'?-1:k==='dedup'?3:i;
   s=box(26,22,485,369,16,'#113631')+tx(51,62,'tiny_lvs.json',22,linen,'start','mono')+dot(481,53,5,'#ffd178');
   const code=['schematic','  ports   a  y  vdd  vss','  devices','    mn1   nmos','      G → a    D → y    S → vss','    mp1   pmos','      G → a    D → y    S → vdd','layout    […]'];
   code.forEach((t,j)=>{
     const y=103+j*36;
     if(j===(focus<0?0:focus>2?6:4))s+=box(44,y-22,451,31,5,'#336258');
     s+=tx(51,y,String(j+1),14,'#8bb3aa','start','mono')+tx(82,y,t.replaceAll(' ',' '),19,j===7?'#76968c':j===0||j===2?'#ffdb8b':'#e0f4ed','start','mono',500);
   });
   const rr=Object.keys(trueEdges).slice(3).concat(Object.keys(trueEdges).slice(0,3));
   s+=ledger(T,[rr[focus]],false,false,k==='file'?e(.34,1):k==='walk'?p:1,true);
   if(k==='dedup')s+=path('M461 322 Q515 283 567 247',gold,4,e(.2,.82))+chip(241,39,232,T('Reuse a, add an edge','复用 a，新增一条边'),pine,'#ffdb8b',14)
 }else{
    const step=clamp(p)*.999,idx=Math.floor(step*6);
    const active={bipart:['all'],edge:['mn1.G'],triple:[['mn1.G','mn1.D','mn1.S'][Math.floor(step*3)]],wire:['y'],six:['all'],count:[ports[Math.floor(step*4)]],degree:[ports[Math.floor(step*4)]],redraw:['a','y'],invariant:['a','y'],swap:['mn1.G','mn1.D'],repair:['mn1.G','mn1.D'],diff:[p<.5?'mn1.G':'mn1.D'],limits:['mp1.S','mp1.D','mp1.G'],audit:[Object.keys(trueEdges)[idx]],gold:['mp1.S'],conclude:['all']};
    light=active[k]||[];
    wrong=(k==='swap'&&p>.36||k==='repair')?'blind':false;
    if(wrong)light=[];
    const twist=k==='redraw'?e(.05,.9):k==='invariant'?1-e(.1,.87):0;
    s=graph(T,light,k==='wire'?0:1,twist,wrong,twist);
    if(k==='wire')s+=g(dataCard(T('Finish the graph','补全连接图'),T('TWO OPEN PINS','两个待接的引脚'),[['mp1.D','?'],['mn1.D','?']],p<.5?0:1),1,'translate(202 0) scale(.78 1)');
    else s+=ledger(T,light,k==='count'||k==='degree'||k==='swap'||k==='repair',wrong,k==='six'||k==='audit'?e(0,.8):1);
    if(k==='wire'){
      for(const y of [158,256])s+=dot(177,y,20+3*Math.sin(p*21),'none',gold,3);
      s+=chip(232,188,177,T('D  →  ?', 'D  →  ?'),pine,'#ffe5ab',20)
    }
    if(k==='bipart')s+=g(chip(208,190,175,T('Two groups','两类节点'),pine,'#f8e4aa'),e(.23,.83));
    if(k==='edge')s+=g(chip(205,192,190,'mn1 · G · a',pine,'#f8e4aa',20),e(.25,.7));
    if(k==='swap'&&wrong)s+=chip(208,181,180,T('Same counts','计数不变'),russet,'#ffe3cf');
    if(k==='limits')s+=chip(231,172,146,'G / D / S',pine,'#f8e4aa');
    if(k==='parallel'){
      s=card(34,33,828,348)+tx(448,88,T('Two pin records, one shared net','两个引脚记录，共用一个网络'),27);
      s+=box(136,147,181,135,14,jade)+tx(218,221,'m4',28,linen,'middle','mono');
      for(let j=0;j<2;j++){
       const y=176+j*77;
       s+=path(`M317 ${y} Q464 ${y+(j?91:-91)} 653 211`,j?blue:gold,5,e(j*.3,.57+j*.31))+dot(316,y,21,linen,pine)+tx(316,y+6,j?'D':'G',20)
      }
      s+=dot(659,211,51,blue)+tx(659,218,'n7',25,linen)+tx(448,342,T('Separate example   /   Preserve both labels','独立示例   /   保留两个引脚标记'),19);
    }
    if(k==='conclude'){
      const u=e(.24,.88);
      s=g(graph(T,['all']),1,'translate(8 40) scale(.78)')+
      g(box(444,38,421,332,18,'#103831')+tx(471,80,T('Schematic reference','原理图基准'),23,linen,'start')+
      [T('Devices','器件'),T('Nets','网络'),T('Labelled edges','带引脚标记的边')].map((t,i)=>g(tx(480,141+i*61,t,21,mint,'start')+tx(815,141+i*61,[2,4,6][i],31,'#ffdb87','end','mono')+path('M480 '+(158+i*61)+'H817','#51776c',1),e(i*.08,.31+i*.08))).join('')+
      g(tx(478,332,'INV 01    /    VERIFIED',17,'#ffdf99','start','mono'),u),e(0,.16));
    }
    if(k==='six'){
      s+=g(chip(558,356,308,T('2 devices · 4 nets · 6 edges','2 个器件 · 4 个网络 · 6 条边'),pine,'#ffe2a4',16),e(.13,.56))
    }
 }
 view.innerHTML=s
}
function work(view,k,state,T,passed){
 const {selected,links}=state;
 const paired=k==='both',portrait=matchMedia('(max-width:620px) and (orientation:portrait)').matches;
 const stack=portrait&&(paired||k==='gate');
 view.toggleAttribute('data-stack',stack);
 view.setAttribute('viewBox',stack?(paired?'0 0 540 508':'0 0 428 414'):'0 0 896 414');
 let a='',leads='',points='',list=Object.keys(links);
 const nets=paired?['vdd','a','mid','y','vss']:k==='first'?['q','vss','vdd','u']:ports;
 if(k==='gate'){
    a=schematic(T,'',1,state)+dataCard(T('Trace from a','从输入 a 出发'),T('TAP TO TOGGLE','点按引脚进行选择'),Object.keys(loc).map(id=>[id,links[id]?'✓':'○']),-1);
    Object.keys(loc).forEach((id,i)=>a+=pick(id,box(468,125+i*39,382,35,8,'transparent')));
 }else{
   if(!paired){
     if(k!=='first')a=schematic(T,k==='fix'?'':'all');
     else{
       // A different schematic. Inputs are on the right, cells are still P above N.
       a=card(12,14,398,382)+tx(35,53,T('Mirror cell','镜像单元'),20,pine,'start')+tx(383,53,'INV  /  B',17,blue,'end','mono');
       a+=path('M335 214H287V138H248 M287 214V292H248',jade,4)+dot(287,214,5,jade)+path('M167 170V260M167 214H75',blue,4)+dot(167,214,5,blue);
       a+=tx(351,221,'u',25,jade)+tx(57,221,'q',25,blue)+tx(162,86,'vdd',18,pal.vdd)+tx(162,357,'vss',18,pal.vss);
       for(const [i,y] of [138,292].entries()){
         const c=i?blue:jade,id=i?'mn1':'mp1';
         a+=path('M167 '+(y-47)+'v16H207v62H167v15 M222 '+(y-30)+'v60 M222 '+y+'H250',pine,4)+tx(73,y+6,id,20,c);
         if(!i)a+=dot(230,y,8,linen,pine,3);
         for(const [n,x,v] of [['G',257,y],[i?'D':'S',167,y-31],[i?'S':'D',167,y+31]])a+=dot(x,v,14,linen,c)+tx(x,v+5,n,15,c)
       }
     }
   }else{
     a=card(10,18,314,379)+tx(31,55,T('Cascade','两级串联'),21,pine,'start');
     for(let i=0;i<2;i++){
       const y=130+i*154;
       a+=box(106,y-42,102,86,11,i?blue:jade)+tx(158,y-12,'mp'+(i+1),17,linen)+tx(158,y+26,'mn'+(i+1),17,linen);
       a+=path('M64 '+y+'H88V'+(y-18)+'H106M88 '+y+'v18H106M208 '+(y-18)+'H229v36H208M229 '+y+'H268',pine,3);
       for(const dy of [-18,18])a+=dot(106,y+dy,10,linen,pine)+tx(106,y+dy+4,'G',12)+dot(208,y+dy,10,linen,pine)+tx(208,y+dy+4,'D',12)
     }
     a+=path('M258 130V206H71V284','#986622',4)+dot(71,284,5,gold)+dot(258,130,5,gold)+chip(125,189,81,'mid',pine,'#fff0c3');
     a+=tx(49,136,'a',22,jade)+tx(289,290,'y',22,blue)+tx(165,369,'P → vdd   N → vss',19,blue,'middle','mono');
   }
   const left=paired?353:450,px=paired?(stack?541:490):606,nx=809;
   const positions=Object.fromEntries(nets.map((n,i)=>[n,49+i*(318/(nets.length-1))]));
   list.forEach((id,i)=>{
      const y=207+(i-(list.length-1)/2)*(paired?32:60),n=links[id],sel=selected===id,c=sel?'#a26111':pal[n]||pine;
      if(n)leads+=path(`M${px} ${y} C${px+100} ${y} ${nx-160} ${positions[n]} ${nx-44} ${positions[n]}`,sel?gold:pal[n]+'c0',sel?5:2.6);
      const h=paired?28:46;
      points+=pick(id,box(left,y-h/2,px-left,h,paired?6:10,sel?'#ffe2a0':linen,c,sel?2.9:1.4)+tx(left+10,y+6,id,paired?(stack?20:16):20,c,'start','mono')+dot(px,y,paired?7:10,n?c:linen,c)+tx(px-12,y+6,n||'?',paired?(stack?19:15):17,c,'end','mono'));
   });
   if(list.length===2)a+=tx(left,96,T('Choose a pin','选择引脚'),20,pine,'start');
   nets.forEach(n=>{
      const y=positions[n],c=pal[n],active=selected&&links[selected]===n;
      points+=pick('net:'+n,box(nx-45,y-25,91,50,25,active?c:linen,c,2.6)+tx(nx,y+7,n,21,active?linen:c,'middle','mono'));
   });
   if(paired&&stack){
     // Centre the two stages above the wiring canvas. Keep the pin hit boxes on the SVG.
     a=box(8,7,524,80,12,'#e9f1e8','#c7d9cc');
     a+=path('M47 47H485',pine,3.8)+tx(31,54,'a',24,jade)+tx(504,54,'y',24,blue);
     for(let i=0;i<2;i++){
       const x=75+i*255;
       a+=box(x,13,133,68,10,i?blue:jade)+tx(x+67,40,'mp'+(i+1),22,linen)+tx(x+67,67,'mn'+(i+1),22,linen);
       a+=tx(x+16,54,'G',17,linen)+tx(x+117,54,'D',17,linen)
     }
     a+=box(231,28,78,38,10,'#ffedbb','#c78f34')+tx(270,54,'mid',21,pine);
     a+='<g transform="translate(-335 92)">'+leads+points+'</g>'
   }else a+=leads+points
 }
 if(k==='gate'&&stack)a=schematic(T,'',1,state);
 view.innerHTML=a;
 if(!passed)for(const item of view.querySelectorAll('[data-pick]'))item.setAttribute('tabindex','0');
}
return {render,work,ease,tx,box,dot,path,g}
})();
