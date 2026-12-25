'use strict';
// Reused offline controls. Both course folders remain independently distributable.
const isVia=Course.order[0]==='fab';
const passedStops=new Set();
const langs={en:'English',zh:'简体中文',de:'Deutsch',es:'Español',fr:'Français',ja:'日本語',ko:'한국어'};
const ccOptions=()=>[...Object.entries(langs),['off',T('Off','关闭')]];
const stageLabel=()=>isVia?T('Wafer inspection lab','晶圆检测工坊'):T('Circuit tracing lab','接线核查工坊');
const chapterBreaks=isVia?[0,2,3,5,7]:[0,1,3,4,6];
const chapterNames=()=>isVia?[T('Beneath the wafer','晶圆下的两层金属'),T('Measure the margins','四条边的余量'),T('Which layer fails?','找出失效层'),T('Align and repair','套刻与最小修复'),T('Review the report','逐层验收报告')]:[T('A branching wire','从一根跳线出发'),T('Follow the pins','沿引脚追线'),T('Complete the nets','补齐四个网络'),T('Build a labelled graph','建立带标记的图'),T('Catch a false pass','识破计数陷阱')];
function chapterKey(k){return bookmarks[chapterBreaks[Math.max(0,chapterBreaks.findLastIndex(x=>section(k)>=x))]]}
function stampArt(i){
 const c='#ffc860',a='#a2dbc2',b='#a6cbe2',r='#fff6db';
 const line=(d,col,w=2)=>'<path d="'+d+'" stroke="'+col+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>';
 const pad=(x,y,w,h,f)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+f+'"/>';
 const o=(x,y,k,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+k+'" fill="'+f+'"/>';
 const socket=(x,y)=>o(x,y,4,c)+o(x,y,2,'#335750');
 let body;
 if(isVia){
   body=[o(30,19,17,b)+line('M18 8H42M14 15H46M14 23H46M18 30H42M22 5V33M30 3V35M38 5V33','#427480',1.4)+pad(30,15,8,8,c),
    pad(9,9,42,23,b)+pad(24,14,11,11,c)+line('M11 20H23M36 20H49M30 10V13M30 26V31','#204756'),
    pad(7,23,35,10,b)+pad(17,13,9,13,c)+pad(23,5,30,9,a)+line('M15 10V30M29 10V30',r,1),
    pad(9,25,43,7,b)+pad(23,15,14,10,c)+pad(18,8,34,7,a)+line('M6 18H18L14 14M18 18L14 22',c),
    pad(8,6,31,26,b)+pad(17,14,12,11,c)+line('M35 23L40 28L51 13',r,4)][i]
 }else{
   const base=pad(8,6,15,11,a)+pad(8,22,15,11,b);
   body=[line('M10 20H27V9H48M27 20V30H48',c,3)+socket(10,20)+socket(48,9)+socket(48,30),
   line('M9 19H19V9H29M19 19V29H29M33 5V14M33 24V33M33 7H42V31H33M42 19H52',r)+o(27,9,3,c)+o(27,29,3,c),
   base+line('M23 11H38V5H51M23 28H38V34H51M23 14L51 24M23 25L51 14',c),
   base+line('M23 9L48 6M23 12L48 15M23 15L48 24M23 24L48 24M23 28L48 15M23 31L48 33',c,1.5)+[6,15,24,33].map(y=>o(48,y,3,r)).join(''),
   base+line('M23 10L47 28M23 28L47 10',c,2.4)+socket(47,10)+socket(47,28)][i]
 }
 return '<svg class="sceneThumb" aria-hidden="true" viewBox="0 0 60 39">'+pad(0,0,60,39,'#17483f')+body+'</svg>';
}
function studyMap(){
 const chapters=chapterBreaks.map((j,i)=>{
   const k=bookmarks[j];
   return btn('goto-'+k,stampArt(i)+'<b><small>'+T('Chapter ','第 ')+seq(i+1)+T('',' 章')+'</small>'+chapterNames()[i]+'</b><time>'+fmt(at(k)[0])+'</time>','chapter illustrated '+(chapterKey(currentKey())===k?'active':''))
 });
 const names=isVia?[T('Slide the via','移动通孔'),T('Focus a layer','选择焦平面'),T('Offset the mask','偏移掩模'),T('Extend the metal','延伸金属')]:[T('Trace the input','追踪输入'),T('Connect the rails','连接电源和地'),T('Merge the output','合并输出'),T('Find the mismatch','定位错接')];
 const ops=Object.entries(stops).map(([key,id],i)=>btn('drill-'+key,I(passedStops.has(id)?'check':'hand',15)+'<b>'+names[i]+'</b><time>'+fmt(at(key)[2])+'</time>','stepLine '+(passedStops.has(id)?'checked ':'')+(task?.key===id?'focus':'')));
 return chapters.join('')+'<div class="taskCount">'+I('lab',16)+T('In-class tasks','课堂操作')+'<small>'+passedStops.size+' / '+ops.length+'</small></div>'+ops.join('')
}
function labPass(){
 return '<div class="footbuttons launchers">'+btn('practice-0',I('pencil',15)+T('Practice','练习'),'outline')+btn('lab-0',I('lab',22)+'<span><small>'+T('3 CHALLENGES','三关挑战')+'</small>'+stageLabel()+'</span>'+I('arr',16),'solid ticket')+'</div>'
}
function openDrill(key){
 if(Fab.active||!stops[key])return;
 const time=at(key)[2];jump(time,false);openTask(stops[key],'question',true);
 task.next=time;task.stopKey=key;transport();
}
function notebook(modal=false){
 const root=modal?$('inside'):$('sidebar');
 if(modal)dialog('');
 root.innerHTML='<section class="padBook"><h3>'+T('Bench notes','课堂笔记')+'</h3><textarea id="notes" maxlength="12000" aria-label="'+T('Bench notes','课堂笔记')+'" placeholder="'+T('Record a measurement or observation…','记下测量结果，或留一个问题……')+'"></textarea><button class="outline" id="stamp">'+I('pencil',15)+T('Insert time','插入时间点')+'</button><div id="marks"></div><small>'+T('Saved in this browser','保存在此浏览器中')+'</small></section>';
 const area=$('notes');area.value=notes;
 const refresh=()=>{
  notes=area.value;save('notes',notes);
  $('marks').innerHTML=[...new Set([...notes.matchAll(/\[(\d+:\d\d)\]/g)].map(m=>m[1]))].slice(-15).map(t=>btn('stamp-'+t,t)).join('')
 };
 area.oninput=refresh;refresh();$('stamp').onclick=()=>{
   const k=currentKey(),[a,,b]=at(k),key=fmt(film.currentTime);
   save('at/'+key,JSON.stringify([k,(film.currentTime-a)/(b-a)]));
   area.setRangeText((area.selectionStart?'\n':'')+'['+key+'] ',area.selectionStart,area.selectionEnd,'end');refresh();area.focus()
 };
}
function seekNote(t){
 let [m,s]=t.split(':').map(Number),sec=m*60+s;
 try{const [k,f]=JSON.parse(read('at/'+t));const [a,,b]=at(k);sec=a+(b-a)*f}catch{}
 jump(sec,true)
}
function bioCard(i,bio,history,link,source){
 const titles=isVia?[T('Fairchild · Photolithography','仙童半导体 · 光刻'),T('Fairchild · Planar process','仙童半导体 · 平面工艺')]:[T('Bell Labs · Switching circuits','贝尔实验室 · 开关电路'),T('Scotland · Circuit networks','苏格兰 · 电路网络')];
 const dates=(isVia?['1929–2021','1924–1997']:['1916–2001','1831–1879'])[i];
 const thought=isVia?[T('One extra grid unit on the left cannot compensate for zero on top. Measure all four sides.','哪怕左边多留一格，也抵不上上边的零余量。把四条边分别量出来。'),T('Slide the mask while keeping the via fixed. Which edge loses its protection first?','固定通孔，平移掩模，哪一边会最先失去保护？')]:[T('A wire can branch twice and still be a single net. Follow it to the pins.','一根线分出两条支路，仍然可以是同一张网。沿它追到引脚再判断。'),T('Swapping two pin labels can preserve every degree. Which connection changed?','互换两个引脚的接线，所有网络的度数仍可能相同。到底是哪条记录变了？')];
 dialog('<div class="bioHead"><div class="bust">'+photo(i,0)+'</div><div><small>'+dates+'</small><h2>'+(cn?shortNames[i]:names[i])+'</h2>'+(cn?names[i]+'<br>':'')+titles[i]+'</div></div><p>'+bio+'</p><details class="bioBody"><summary>'+T('About this scientist','展开人物介绍与史料')+'</summary><p>'+history+'</p><div><b>'+T('In this lesson','回到本课')+'</b><p>'+thought[i]+'</p></div><a target="_blank" rel="noopener" href="'+link+'">'+source+' ↗</a></details><small class="voiceCredit">'+I('wave',15)+T('Synthetic voice','合成配音')+' · '+roleCredit(i)+'</small>');
}
function initCanvas(){
 const surface=$('surface'),map=$('view'),tray=$('tray'),bar=document.createElement('div');
 bar.id='mapTools';surface.after(bar);
 let scale=1,x=0,y=0,pan=false,fold=false,origin,points=new Map();
 function controls(){
   bar.innerHTML=[['out','−',T('Zoom out','缩小画布')],['fit',Math.round(scale*100)+'%',T('Fit','还原画布')],['in','+',T('Zoom in','放大画布')],['pan',T('Pan','平移'),T('Pan with one finger','单指平移')],['fold',fold?T('Show','展开操作'):T('Hide','收起操作'),T('Toggle tools','展开或收起操作')]].map(([id,label,name])=>'<button data-map="'+id+'" title="'+name+'" aria-label="'+name+'" '+(id==='pan'?'aria-pressed="'+pan+'"':'')+'>'+label+'</button>').join('');
 }
 const limit=(value,b)=>Math.max(-b,Math.min(value,b));
 function apply(){
   x=limit(x,(scale-1)*map.clientWidth/2);y=limit(y,(scale-1)*map.clientHeight/2);
   map.style.transform=scale===1?'':'translate('+x+'px,'+y+'px) scale('+scale+')';
   map.style.cursor=pan?'grab':'';
   tray.classList.toggle('folded',fold);bar.querySelector('[data-map=fit]').textContent=Math.round(scale*100)+'%'
 }
 function reset(){scale=1;x=y=0;pan=fold=false;points.clear();origin=null;controls();apply()}
 function zoom(next,a=0,b=0){
   next=Math.max(1,Math.min(next,4));x=a-(a-x)*next/scale;y=b-(b-y)*next/scale;scale=next;
   if(scale===1)pan=false;apply()
 }
 bar.onclick=e=>{
    switch(e.target.closest('button')?.dataset.map){
     case 'fit':reset();return;
     case 'out':zoom(scale/1.38);break;
     case 'in':zoom(scale*1.38);break;
     case 'pan':if(scale===1)zoom(1.72);pan=!pan;break;
     case 'fold':fold=!fold;break;
    }
    controls();apply()
 };
 function pos(){
   const [a,b=a]=[...points.values()],r=surface.getBoundingClientRect();
   return [(a[0]+b[0]-r.left-r.right)/2,(a[1]+b[1]-r.top-r.bottom)/2,Math.max(8,Math.hypot(a[0]-b[0],a[1]-b[1]))]
 }
 surface.addEventListener('pointerdown',e=>{
    if(!task||Fab.active||map.hidden||points.size>=2)return;
    points.set(e.pointerId,[e.clientX,e.clientY]);
    if(points.size===2||pan||scale>1&&!e.target.closest('[data-pick],[data-focus],[data-mark],[data-grip],[data-drag]')){
      drag=null;$('rubber')?.remove();
      origin={p:pos(),scale,x,y};
      for(const id of points.keys())try{surface.setPointerCapture(id)}catch{}
      e.preventDefault();e.stopPropagation()
    }
 },true);
 surface.addEventListener('pointermove',e=>{
    if(!points.has(e.pointerId))return;
    points.set(e.pointerId,[e.clientX,e.clientY]);if(!origin)return;
    const [a,b,d]=pos(),[ox,oy,od]=origin.p;
    x=origin.x+(a-ox);y=origin.y+(b-oy);scale=origin.scale;
    zoom(origin.scale*d/od,a,b);e.preventDefault();e.stopPropagation()
 },true);
 function up(e){
   points.delete(e.pointerId);if(!origin)return;
   e.stopPropagation();origin=points.size?{p:pos(),scale,x,y}:null;
   if(!origin)controls()
 }
 for(const evt of ['pointerup','pointercancel'])surface.addEventListener(evt,up,true);
 window.addEventListener('resize',reset);
 controls();return {reset,localize:controls}
}
function classroomEnd(){
 const isD=isVia;
 const a=isD?T('One enclosure violation','1 条包围违规'):T('Reference complete','基准图已完成');
 const b=isD?T('V   /   M1 passes   ·   M2 fails','V   /   M1 通过   ·   M2 未通过'):T('2 devices   ·   4 nets   ·   6 edges','2 个器件   ·   4 个网络   ·   6 条边');
 const c=isD?T('W09   /   Protect the clock gap on a two-unit budget.','W09 工单   /   用两格预算守住时钟线间距。'):T('U17   /   All counts agree. Four pins are miswired.','U17 夜班工单   /   计数吻合，四个引脚接错。');
 const root=$('end').querySelector('.after');
 root.querySelector('strong').textContent=a;
 root.querySelector('p').innerHTML='<b>'+b+'</b><span>'+c+'</span>';
 root.querySelector('small').textContent=(isD?'DRC 05':'LVS 02')+'   /   '+T('INSPECTION REPORT','验收报告');
}

// Small offline instruction set shared with the buttons. No shell or arbitrary evaluation.
function makeConsole(container,commands,run){
 if(!container||container.querySelector('.cmdDesk'))return;
 const f=document.createElement('details');
 f.className='cmdDesk';f.innerHTML='<summary>›_ &nbsp;'+T('Command line','命令行')+' · Tab</summary><div><input aria-label="'+T('Lab command','实验室命令')+'" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="button">↵</button></div><div class="matches"></div><output aria-live="polite"></output>';
 const input=f.querySelector('input'),matches=f.querySelector('.matches'),out=f.querySelector('output');
 const log=[];
 const options=()=>Object.keys(commands()).filter(k=>k.toLowerCase().startsWith(input.value.trimStart().toLowerCase()));
 function suggest(){
   matches.replaceChildren();const results=options();
   const group=input.value.trim()?results.slice(0,5):[...new Set(results.map(x=>x.split(' ')[0]))].map(x=>results.find(y=>y.split(' ')[0]===x)).slice(0,6);
   for(const text of group){
      const choice=document.createElement('button');choice.type='button';choice.textContent=text;
      choice.onclick=()=>{input.value=text;input.focus();suggest()};matches.append(choice)
   }
 }
 function commit(){
    const k=Object.keys(commands()).find(x=>x.toLowerCase()===input.value.trim().toLowerCase());
    if(!k){out.textContent=T('Use one of the suggestions.','请按候选命令填写。');return}
    log.push('› '+k);out.textContent=log.slice(-3).join('\n');input.value='';run(commands()[k]);suggest()
 }
 input.placeholder=T('Type to filter…','输入前缀查看候选…');input.oninput=suggest;
 input.onkeydown=e=>{
   e.stopPropagation();
   if(e.key==='Enter'){e.preventDefault();commit()}
   if(e.key==='Tab'&&!e.shiftKey&&input.value&&options().length&&options()[0]!==input.value){e.preventDefault();input.value=options()[0];suggest()}
   if(e.key==='ArrowUp'&&log.length){e.preventDefault();input.value=log.at(-1).slice(2);suggest()}
 };
 f.querySelector('button').onclick=commit;f.ontoggle=()=>{if(f.open)suggest()};container.append(f);
}
function taskTerminal(){
 if(!isLab()||Fab.active||task.passed||!$('sidebar'))return;
 const commands=()=>{
   const map={check:'check',hint:'hint',reset:'reset'};
   if(isVia){
     for(const key of Object.keys(DRC.start[task.key])){
       for(let i=DRC.bounds[key][0];i<=DRC.bounds[key][1];i++)map['set '+({v:'via.left',x:'C.left',y:'C.bottom'})[key]+' '+i]=[key,i]
     }
   }else{
     const nets=task.key==='both'?['a','mid','y','vdd','vss']:['u','q','vdd','vss'];
     for(const pin of Object.keys(task.state.links))for(const net of nets)map['wire '+pin+' '+net]=[pin,net]
   }
   return map
 };
 makeConsole($('sidebar').querySelector('.rightbox'),commands,a=>{
   if(a==='check')grade();else if(a==='hint')act('tip');else if(a==='reset')$('try').click();
   else if(isVia)edit(...a);else{editLink(a[0]);editLink('net:'+a[1])}
 })
}
function labCcPicker(title){
 return '<label class="fCc"><span>'+title+'</span><select aria-label="'+T('Captions','字幕语言')+'" data-fcc>'+ccOptions().map(([key,name])=>'<option value="'+key+'" '+(cc===key?'selected':'')+'>'+name+'</option>').join('')+'</select></label>'
}
function labHint(){
 const k=task.key,s=task.state;
 if(isVia){
   if(k==='first')return s.v>7?'first2':s.v<7?'first1':'first3';
   if(k==='both'){
     if(s.y>3)return 'partial';
     if(s.y===3)return 'edge';
     if(s.x>4)return 'leftgap';
     if(s.x<4)return 'extraX';
     if(s.y<2)return 'extra';
     return 'both3'
   }
 }
 if(!isVia&&k==='first'){
   if(s.links['mp1.S']!=='vdd'||s.links['mn1.S']!=='vss')return 'first2';
   return 'first1'
 }
 return tips[k][Math.min(task.hint,tips[k].length-1)]
}
