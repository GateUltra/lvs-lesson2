'use strict';
// XProbe. The editor changes a working copy. Only a fresh pin comparison can be signed.
const Fab=(()=>{
 const pane=document.getElementById('fab');
 const el=id=>document.getElementById('f-'+id),cmd=(k,t,css='')=>'<button data-f="'+k+'" class="'+css+'">'+t+'</button>';
 let diagram=false,active=false,stage,clip,links,binding,pin,checked,past,future,history,revision,hint,receipt,showRef;
 let witness={},guide='';
 const proves=()=>['mp3.G','mn3.G'].includes(witness.n)&&witness.k==='mn1.S';
 function evidence(){
   return '<div class="proofBox"><small>'+T('On the circuit, select an output-stage gate and the series source between the N devices. Save each as a witness.','在电路图上分别选中输出级的一个栅极、两只 N 管之间的源极，各自登记为证据。')+'</small>'+
      ['n','k'].map(n=>cmd('witness-'+n,n+'  ←  '+(witness[n]||T('current pin','当前引脚')),witness[n]?'fsel':'')).join('')+'</div>';
 }
 const fresh=()=>({links:{...LVS.original},binding:''});
 const snapshot=()=>({links:{...links},binding});
 const result=()=>LVS.review(links,binding);
 function say(k,read=true){
    clip=k;const l=Course.lines[k];
    if(!el('coach'))return;
    el('coach').innerHTML='<button data-f="bio" class="fbust" aria-label="'+names[l.role]+'">'+photo(l.role,k==='sign'||k==='review'?3:k==='fabopen'?0:k==='bench'?1:2)+'</button><div><b>'+(cn?shortNames[l.role]:names[l.role])+cmd('hear',I('play',13),'listen')+'<small class="accent">'+speakerTag(l.role)+'</small>'+'</b><span>'+(cc==='off'?'':caption(l))+'</span></div>';
    el('coach').querySelector('.listen').setAttribute('aria-label',T('Replay the comment','重听点评'));
    if(read)talk(k);
 }
 // Keep keyboard navigation inside the instrument while the editor covers the page.
 const locked=[];
 function begin(){
   for(const el of document.querySelectorAll('body>header,main>.intro,main>footer,.columns>aside,#player>:not(#fab,dialog)')){
     if(!el.inert){el.inert=true;locked.push(el)}
   }
   witness={};guide='';active=true;stage='scan';clip='fabopen';pin='mp3.G';checked=null;past=[];future=[];history=[];revision=0;hint=0;receipt=null;showRef=false;diagram=true;
   ({links,binding}=fresh());
   document.body.classList.add('working');pane.hidden=false;build();Entrance.start(3);
 }
 function exit(){
   Entrance.finish();for(const el of locked.splice(0))el.inert=false;
   active=false;stopTalk();pane.hidden=true;pane.innerHTML='';document.body.classList.remove('working')
 }
 const ccLabel=()=>cc==='off'?'CC —':cc==='zh'?'CC 中':'CC '+cc.toUpperCase();
 const head=()=>'<div class="fhead"><b>'+I('layers',24)+' Silicon Studio</b><span>LVS 02 / LAB 03</span><div class="flexgap"></div>'+(stage==='scan'?cmd('reel',I('play',13)+'<i>'+T('Intro','重播入场')+'</i>'):'')+'<div class="voiceDock">'+cmd('voice',voiceLabel())+'<div id="f-voices" hidden></div></div>'+labCcPicker(ccLabel())+cmd('mute',I(muted?'mute':'sound'))+cmd('quit',I('return')+T('Leave','退出'))+'</div>';
 function closeVoices(){if(!el('voices'))return;el('voices').hidden=true;pane.querySelector('[data-f="voice"]').setAttribute('aria-expanded','false')}
 const tag=(txt,cls='')=>'<em class="ftag '+cls+'">'+txt+'</em>';

 function cover(){
   const facts=[['6',T('Devices','器件')],['7',T('Nets','网络')],['18',T('Pin edges','引脚边')]];
   return `<article class="ticket">
    <div class="ticketpaper">
     <div class="frow">${tag('SHIFT   /   03')}<code>U17 &nbsp; AND2_X1</code></div>
     <h1>${T('A perfect count.','计数全对。')}<br><i>${T('A failed cell.','连接却错了。')}</i></h1>
     <div class="facts">${facts.map(([n,s])=>`<span><strong>${n}</strong>${s}</span>`).join('')}</div>
     <p>${T('A NAND gate feeds an inverter. The numbers and the net degree distribution match, but the pin records disagree. Use the schematic to review the extraction.','一个与非门驱动一个反相器。总数和网络度数分布都吻合，引脚记录却有出入。用原理图复核提取结果。')}</p>
    </div>
   </article><div class="fpanel"><div class="deskbrief">
     <code>XPROBE &nbsp; / &nbsp; ECO–17</code><h2>${T('Night shift handoff','夜班核查单')}</h2>
     <ol><li>${T('Identify the two internal nets. The output gates are reliable.','识别两个内部网络。输出级的两个栅极连接可信。')}</li>
     <li>${T('Correct up to four pin records. Keep device and pin identities fixed.','最多修订四条记录，器件和引脚标识保持不变。')}</li>
     <li>${T('Compare all eighteen edges and sign the revision.','比对全部十八条边，签署修订报告。')}</li></ol>
     ${cmd('locate',T('Open the cell','打开单元')+I('arr'),'fgo')}</div><div id="f-coach"></div></div>`
 }
 function probes(links,net,cls,name){
    const members=LVS.pins.filter(p=>links[p]===net);
    return `<div class="xprobe ${cls}"><span>${name} <b>${net}</b></span><div>${members.map(p=>cmd('p-'+p,p,p===pin?'selected':'')).join('')}</div></div>`
 }

 // Fixed schematic geometry. Net labels belong to the reference, never the ECO.
 function circuit(){
   const {tx,dot,path,box}=Ink;
   const wire=(net,d)=>path(d,LVS.target[pin]===net?'#ffd077':'#85bcb0',LVS.target[pin]===net?5:2.4);
   let out=wire('vdd','M72 28H695M170 28V82M370 28V82M615 28V82')
      +wire('vss','M72 423H695M270 382V423M615 382V423')
      +wire('a','M65 107H119M165 244H223')+wire('b','M267 107H319M165 349H223')
      +wire('n','M170 139V178H486V107H564M370 139V178M270 178V212M486 178V349H568')
      +wire('k','M270 275V317')+wire('y','M615 139V317M615 228H705');
   for(const [x,y,name] of [[36,33,'vdd'],[36,429,'vss'],[42,114,'a'],[142,251,'a'],[244,114,'b'],[142,356,'b'],[429,163,'n'],[303,303,'k'],[730,234,'y']]){
     out+=tx(x,y,name,23,LVS.target[pin]===name?'#ffdb8f':'#abeece','middle','mono')
   }
   for(const [x,y] of [[370,178],[270,178],[486,178],[615,228]])out+=dot(x,y,5,'#d2ede4');
   for(const [d,x,y] of [['mp1',170,107],['mp2',370,107],['mn1',270,244],['mn2',270,349],['mp3',615,107],['mn3',615,349]]){
     const p=d[1]==='p',color=p?'#8ee2be':'#9cd2f4';
     out+=path(`M${x} ${y-32}h-29v64h29M${x-44} ${y-25}v50`,color,4);
     if(p)out+=dot(x-51,y,7,'#112c2c',color,2);
     out+=tx(x+13,y+6,d,21,'#e9f8eb','start','mono');
     for(const [term,X,Y] of [['G',x-76,y],[p?'S':'D',x,y-40],[p?'D':'S',x,y+40]]){
       const id=d+'.'+term,hit=id===pin,net=LVS.target[id]===LVS.target[pin];
       out+=`<g data-f="p-${id}" role="button" tabindex="0" aria-label="${id} → ${LVS.target[id]}" aria-pressed="${hit}">`+
           dot(X,Y,hit?17:14,hit?'#ffd077':'#13332f',net?'#ffd077':color,net?3:1.6)+
           tx(X,Y+6,term,17,hit?'#143432':'#effff6','middle','mono')+dot(X,Y,21,'transparent')+'</g>'
     }
   }
   return `<svg class="fdiagram" aria-label="${T('Reference schematic','基准原理图')}" viewBox="0 0 765 454">${out}</svg>`
 }
 function board(r){
   const label=showRef||diagram?LVS.target:links;
   const shared=label[pin], mismatch=new Set();
   const row=(dev,i)=>`<div class="devrow ${[2,4].includes(i)?'gap':''}"><strong><i class="mos ${dev.type}"></i>${dev.id}</strong>${['G','D','S'].map(p=>{
      const id=dev.id+'.'+p,net=label[id];
      const style=[pin===id?'selected':'',net===shared?'live':'',mismatch.has(id)?'error':'',links[id]!==LVS.original[id]?'changed':''].join(' ');
      return `<button data-f="p-${id}" class="${style}" aria-label="${id} → ${net}" aria-pressed="${id===pin}"><i>${p}</i>${net}</button>`
   }).join('')}</div>`;
   return `<div class="frow ftools"><code>U17 &nbsp; / &nbsp; AND2_X1</code>
       <div class="ftabs">${cmd('diagram',T('Circuit','电路图'),diagram?'on':'')}${cmd('ref',T('Ref','基准'),showRef?'on':'')}${cmd('ext',T('Extract','提取图'),!showRef&&!diagram?'on':'')}</div></div>
      <div class="workplane"><div class="pinmatch">${probes(LVS.target,LVS.target[pin],'reference',T('Reference','基准'))}${probes(links,links[pin],'extract',T('Extract','提取'))}</div>
       ${diagram?circuit():`<div class="devgrid"><div class="devrow ruler"><span>${T('Device','器件')}</span><span>G · ${T('Gate','栅极')}</span><span>D · ${T('Drain','漏极')}</span><span>S · ${T('Source','源极')}</span></div>
        ${LVS.reference.devices.map(row).join('')}</div>
       <div class="frow symbols"><span>◆ ${T('Selected net','同网络')}</span><span>● ${T('Changed','已修改')}</span></div>`}</div>
       <div class="frow fstatus"><code>${(showRef||diagram)?'REF':'EXT'} / ${pin} → ${shared}</code><span>${T('Degree','度数')} ${LVS.counts(label)[shared]}</span><span>REV ${seq(revision)}</span></div>`
 }
 function errors(r){
   const n=r.changes.length;
   let msg='',state='';
   if(!r.bound)msg=T('Bind n to start. k takes the other name.','请先绑定 n，另一个名称将分配给 k。');
   else if(n>4){msg=T('Over budget. Restore a correct pin.','超出预算，请还原误改的引脚。');state='fail'}
   else if(!checked)msg=history.length?T('Edits pending. Compare again.','记录已变动，请重新比对。'):T('Ready for pin comparison.','可以开始逐引脚比对。');
   else if(checked.pass){msg=T('18 / 18 edges match.','18 / 18 条边一致。');state='pass'}
   else{msg=T('Mismatched pins','错接引脚')+' · '+checked.errors.length;state='fail'}
   return '<div id="f-msg" role="status" class="'+state+'">'+msg+'</div>'+(guide?'<p class="guideText">'+guide+'</p>':'')+
     (checked?.errors.length?'<div class="errors" aria-label="'+T('Probe each mismatch','逐项定位错接')+'">'+checked.errors.map(e=>cmd('probe-'+e.id,e.id,pin===e.id?'fsel':'')).join('')+'</div>':'')
 }
 function tools(r){
   const b=n=>cmd('bind-'+n,'n = '+n,binding===n?'fsel':'');
   return `<div class="frow fsection"><code>01 &nbsp;${T('NET ALIASES','内部网络绑定')}</code><small>k → ${!r.bound?'?':binding==='N17'?'N42':'N17'}</small></div>
      ${evidence()}<div class="fpair">${b('N17')}${b('N42')}</div>
      <div class="frow fsection"><code>02 &nbsp;${T('EDIT EXTRACT','修改提取记录')}</code><small class="${r.changes.length>4?'fail':''}">${T('Edits','改动')} ${r.changes.length} / 4</small></div>
      <p class="probeid"><b>${pin}</b> &nbsp;EXT &nbsp; ${links[pin]} <small>(→ ${r.aliases[links[pin]]})</small></p>
      <div class="fnet">${LVS.nets.map(n=>cmd('n-'+n,n,links[pin]===n?'fsel':'')).join('')}</div>
      <div class="factbar frow">${cmd('undo',I('undo',14)+T('Undo','撤销'))}${cmd('redo',T('Redo','重做'))}${cmd('original',T('Reset','还原'))}${cmd('hint',T('Hint','提示'),'fhint')}${cmd('hintDeep',T('More detail','详细指引'))}</div>
      <div class="frow fsection"><code>03 &nbsp;${T('COMPARE','逐引脚比对')}</code><small>${T('Degrees','度数')} ${!r.bound?'—':r.degreeMatch?'✓':'≠'}</small></div>
      ${errors(r)}
      ${checked?.pass?cmd('review',T('Review changes','复核修订')+I('arr'),'fgo'):cmd('run',T('Compare 18 pins','比对 18 个引脚')+I('arr'),'fgo')}
      ${history.length?`<details><summary>${T('Comparison log','比对日志')} (${history.length})</summary>${history.slice().reverse().map(x=>`<p>REV ${seq(x.revision)} &nbsp;·&nbsp; ${18-x.errors}/18 &nbsp;·&nbsp; n = ${x.binding}</p>`).join('')}</details>`:''}`
 }

 function reviewPage(){
   const signed=stage==='signed';
   return `<div class="archive"><article><code>U17 / AND2_X1 &nbsp; · &nbsp; ECO–17</code>
   <h1>${signed?T('Revision B signed','修订版 B 已签署'):T('Change review','修订复核')}</h1>
   <p>n = ${binding} &nbsp; · &nbsp; k = ${binding==='N17'?'N42':'N17'} &nbsp; · &nbsp; 18 / 18 ✓</p>
   <div class="difflist">${checked.changes.map(x=>`<div><b>${x.id}</b><s>${x.from}</s> → <strong>${x.to}</strong></div>`).join('')}</div>
   <p>${T('The reference stayed fixed. Four corrected records now agree with it, even though the initial counts already matched.','基准图始终没变。原先计数已经相同，修订这四条记录后，引脚连接才真正一致。')}</p>
   </article></div>
   <div class="fpanel"><div class="deskbrief">
   <code>PIN AUDIT &nbsp; / &nbsp; REV ${seq(revision)}</code>
   <h2>${signed?T('Report archived','报告已归档'):T('Ready for sign-off','等待签署')}</h2>
   <p>${T('This comparison covers the eighteen named G, D and S terminals of a teaching cell. The source drawing and the physical layout are unchanged.','本次比对覆盖教学单元的十八个 G、D、S 端子，原理图和物理版图均未改动。')}</p>
   ${signed?cmd('download',T('Download report','下载报告')+' · JSON','fsoft')+cmd('complete',T('Finish lab','完成实验')+I('arr'),'fgo'):cmd('back',T('Return to editor','返回工作台'),'fsoft')+cmd('sign',T('Sign revision B','签署修订版 B')+I('check'),'fgo')}
   </div><div id="f-coach"></div></div>`
 }
 function build(){
   pane.dataset.view=stage;
   const body=stage==='scan'?cover():stage==='edit'?'<div id="f-board"></div><div class="fpanel"><div id="f-tools"></div><div id="f-coach"></div></div>':reviewPage();
   pane.innerHTML=head()+'<div class="fbody">'+body+'</div>';
   pane.scrollTop=0;
   for(const [action,title] of [['mute',T('Toggle sound','切换声音')],['reel',T('Replay intro','重播入场')],['voice',T('Narration','配音')]]){
      pane.querySelector('[data-f="'+action+'"]')?.setAttribute('aria-label',title)
   }
   if(stage==='edit'){
      update();
      makeConsole(el('tools').parentElement,()=>{
         const map={'show circuit':'diagram','show extract':'ext','bind n N17':'bind-N17','bind n N42':'bind-N42',compare:'run',undo:'undo',redo:'redo',hint:'hint','witness n':'witness-n','witness k':'witness-k'};
         for(const pin of LVS.pins)map['probe '+pin]='p-'+pin;
         for(const n of LVS.nets)map['connect '+n]='n-'+n;
         return map
      },dispatch)
   }
   say(clip,false)
 }
 function update(){
   const before=document.activeElement?.dataset.f;
   const scroll=el('tools').parentElement.scrollTop;
   const details=el('tools').querySelector('details')?.open;
   const r=result();el('board').innerHTML=board(r);el('tools').innerHTML=tools(r);
   if(details&&el('tools').querySelector('details'))el('tools').querySelector('details').open=true;
   for(const [k,d] of [['undo',!past.length],['redo',!future.length],['original',!binding&&!r.changes.length]]){
      pane.querySelector('[data-f="'+k+'"]').disabled=d
   }
   el('tools').parentElement.scrollTop=scroll;
   if(before&&!document.activeElement?.dataset.f){
     const next=el('tools').querySelector('[data-f="'+before+'"]')||el('board').querySelector('.devgrid [data-f="'+before+'"],.fdiagram [data-f="'+before+'"]')||el('tools').querySelector('.fgo');
     next?.focus({preventScroll:true})
   }
 }
 function go(s,k){
   stage=s;clip=k;build();say(k);
   pane.querySelector(stage==='edit'?'[data-f="p-'+pin+'"]':'.fgo')?.focus({preventScroll:true})
 }
 function edit(next,record=true){
   if(record){past.push(snapshot());future=[]}
   const wasCurrent=!!checked;guide='';
   ({links,binding}=next);revision++;checked=null;hint=0;showRef=false;diagram=false;
   update();const r=result();
   if(r.changes.length>4)say('budget');
   else if(r.pass&&proves())say('ready');
   else if(wasCurrent)say('stale');
   else if(coach.paused||coach.ended)say(r.bound?'look':'bind',false)
 }
 function run(){
   const r=result();
   guide='';
   if(!r.bound){say('bind');return}
   if(!proves()){
     checked=null;
     guide=T('Verify your witnesses first. Use a gate on the final inverter and a source inside the two-device series path.','先核实两条证据。找末级反相器的栅极，再找串联支路内部的源极。');
     update();say('bind');return
   }
   checked=r;history.push({revision,binding,errors:r.errors.length,changes:r.changes});
   if(!r.pass)guide=r.changes.length>4?T('Examine the edits to previously correct pins.','复核多改的引脚。'):!r.degreeMatch?T('Degrees changed. Check which net gained a pin.','度数有变化，找出多出引脚的网络。'):T('Counts agree. Compare gate pairs and the internal series node.','计数吻合。请比较同一输入的栅极对，并检查串联中间节点。');
   update();say(r.pass?'review':r.changes.length>4?'budget':binding!=='N17'?'alias':'look')
 }
 function assist(deep=false){
   const r=result(), ids=r.errors.map(e=>e.id);
   let cue='look';
   if(!proves()||!r.bound||binding!=='N17'){
     cue=r.bound?'alias':'bind';diagram=true;showRef=false;
     guide=deep?T('The gates of mp3 and mn3 share n. Trace mn1.S on the series branch to establish k. Read both again in Extract.','mp3 和 mn3 的栅极共用 n。沿串联支路追到 mn1.S 确认 k，再切到提取图读取两条原始网名。'):T('Probe one output gate and one internal source. The two raw net names must differ.','探查一个末级栅极和一个串联内部源极。它们在提取图上的名称应不同。')
   }else if(r.changes.length>4){
     cue='budget';guide=T('Undo any edit outside the two input pairs and the first-stage drains.','先撤销两组输入和第一级漏极以外的改动。')
   }else if(!ids.length){
     cue=checked?.pass?'review':'ready';guide=T('Run comparison, then read the four changes before signing.','运行比对，签核前逐行查看四处变更。')
   }else{
     const id=ids.includes(pin)?pin:ids[hint++%ids.length];
     const gate=['mn1.G','mn2.G'].includes(id),drain=['mp2.D','mn2.D'].includes(id);
     cue=gate?'pairhint':drain?'stack':'look';
     const clue=gate?T('The P and N gates of one input share a net.','同一输入的 P、N 两个栅极应该同网。'):drain?T('One drain joins the parallel P pair. The other is inside the series path.','一个漏极接并联的 P 管输出，另一个在 N 管串联支路内部。'):T('Compare the selected pin with its group in the reference.','核对当前引脚在基准图中的同网端子。');
     const peers=LVS.pins.filter(x=>x!==id&&LVS.target[x]===LVS.target[id]);
     guide=deep?id+' · '+clue+' '+T('Trace to ','追踪至 ')+(peers.join(' / ')||LVS.target[id]):clue;
     if(deep){pin=id;diagram=true;showRef=false}
   }
   update();say(cue)
 }
 function dispatch(k){
   if(!active)return;
   if(k==='reel'){Entrance.start(3);return}
   if(k==='quit'||k==='complete'){exit();labExit(k==='complete');return}
   if(k==='mute'){silence();pane.querySelector('[data-f="mute"]').innerHTML=I(muted?'mute':'sound');return}
   if(k==='hear'){if(muted)dispatch('mute');say(clip);return}
   if(k==='bio'){profile(Course.lines[clip].role);return}
   if(k==='voice'){
     const list=el('voices');list.innerHTML=voiceList(true);list.hidden=!list.hidden;
     pane.querySelector('[data-f="voice"]').setAttribute('aria-expanded',String(!list.hidden));return
   }
   if(k.startsWith('audio-')){
     closeVoices();switchVoice(k.slice(6));
     const btn=pane.querySelector('[data-f="voice"]');
     btn.innerHTML=voiceLabel();btn.dataset.track=voice;btn.title=T('Narration','选择配音')+' · '+voices()[voice][0];
     btn.focus({preventScroll:true});say(clip);return
   }

   if(k==='locate'){go('edit','bench');return}
   if(k==='back'){go('edit','review');return}
   if(k==='download'&&receipt){downloadReport(receipt);return}
   if(k==='sign'&&stage==='review'&&checked?.pass&&proves()&&result().pass){
      receipt={course:'LVS 02',cell:'U17 / AND2_X1',revision:'B',reference:LVS.reference,original:LVS.original,
        witness:{...witness},extraction:links,comparison:checked,history,verifiedAt:new Date().toISOString()};
      save('report',JSON.stringify(receipt));badge(2);go('signed','sign');return
   }
   if(stage!=='edit')return;
   if(k==='review'&&proves()&&checked?.pass){go('review','review');return}
   if(k==='run'){run();return}
   if(k==='hint'||k==='hintDeep'){assist(k==='hintDeep');return}
   if(k.startsWith('witness-')){
     witness[k.at(-1)]=pin;checked=null;
     guide=T('Recorded ','已记录 ')+pin+' · '+T('Compare with its peers in Extract.','可切到提取图核对同网端子。');update();return
   }
   if(k==='ref'||k==='ext'||k==='diagram'){diagram=k==='diagram';showRef=k==='ref';update();return}
   if(k.startsWith('probe-')&&checked?.errors.some(row=>row.id===k.slice(6))){
     pin=k.slice(6);diagram=true;showRef=false;
     const e=checked.errors.find(row=>row.id===pin);
     guide=T('Probe ','探针 ')+pin+'    ·    EXT  '+e.raw+' → '+e.mapped+'    /    REF  '+e.expected;
     update();say('pinbad');return
   }
   if(k.startsWith('p-')&&LVS.pins.includes(k.slice(2))){pin=k.slice(2);update();return}
   if(k.startsWith('bind-')&&binding!==k.slice(5)){edit({links,binding:k.slice(5)});return}
   if(k.startsWith('n-')&&LVS.nets.includes(k.slice(2))&&links[pin]!==k.slice(2)){
      edit({links:{...links,[pin]:k.slice(2)},binding});return
   }
   if(k==='undo'&&past.length){future.push(snapshot());edit(past.pop(),false);return}
   if(k==='redo'&&future.length){past.push(snapshot());edit(future.pop(),false);return}
   if(k==='original'){witness={};edit(fresh())}
 }
 pane.addEventListener('change',event=>{
   if(!event.target.matches('[data-fcc]'))return;
   const value=event.target.value;
   if(!ccOptions().some(([code])=>code===value))return;
   fixedCC=true;cc=value;save('fixedCC','1');save('cc',cc);
   pane.querySelector('.fCc span').textContent=ccLabel();
   say(clip,false);transport()
 });
 pane.addEventListener('pointerdown',ev=>{if(!ev.target.closest('.voiceDock'))closeVoices()});
 document.addEventListener('keydown',ev=>{
   if(ev.key==='Escape'&&active&&!el('voices')?.hidden){
     ev.stopImmediatePropagation();closeVoices();pane.querySelector('[data-f="voice"]').focus();
   }
 },true);
 pane.addEventListener('keydown',ev=>{
   if(ev.target.matches('g[data-f]')&&['Enter',' '].includes(ev.key)){ev.preventDefault();ev.stopPropagation();dispatch(ev.target.dataset.f)}
 });
 pane.addEventListener('click',ev=>{const b=ev.target.closest('[data-f]');if(b&&!b.disabled)dispatch(b.dataset.f)});
 return {begin,exit,get active(){return active},leave:()=>dispatch('quit')};
})()
