'use strict';
const $=id=>document.getElementById(id),query=new URLSearchParams(location.search),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const film=$('film'),coach=$('coach'),lines=Course.lines,order=Course.order;
const read=k=>{try{return localStorage.getItem('lvs02/v1/'+k)}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem('lvs02/v1/'+k,v)}catch{}};
// CAST is the original two-actor performance. 'en' remains the on-disk master for film exports.
const trackKey=v=>v==='cast'?'en':v;
const asVoice=v=>v==='en'?'cast':v?.toLowerCase();
const validVoice=v=>['cast','gb','us','ind','zh'].includes(v)&&Object.hasOwn(Course.roles,trackKey(v));
const storedEnglish=asVoice(read('english'));
let cn=(query.get('lang')||read('language')||'en')==='zh';
let english=validVoice(storedEnglish)&&storedEnglish!=='zh'?storedEnglish:'cast';
// Explicit classroom links choose their language. An explicit voice can override it.
let voice=asVoice(query.get('voice')||(query.has('lang')?null:read('narration')));
if(!validVoice(voice))voice=cn?'zh':english;
if(voice!=='zh')english=voice;
let fixedCC=!!read('fixedCC'),cc=fixedCC&&[...Object.keys(langs),'off'].includes(read('cc'))?read('cc'):(cn?'zh':'en');
let muted=read('mute')==='1',speed=1;
const audioUrl=k=>'audio/'+(k?(Course.feedback[trackKey(voice)]||trackKey(voice))+'-'+k:trackKey(voice))+'.mp3?rev=lvs-refresh2';
let current='',started=false,ended=false,task=null,lab=-1,group='chapters',tracking=new Set(),drag=null,wasPlaying=false,jumpFrom=0,lastDraw=0,actionId=0,dialogResume=false,choice='',notes=read('notes')||'',guideDelay=0;
const T=(en,zh)=>cn?zh:en,seq=(n)=>String(n).padStart(2,'0'),names=['Claude Shannon','James Clerk Maxwell'],shortNames=['克劳德·香农','麦克斯韦'];
const voices=()=>({
  cast:[T('CAST · Original cast','CAST · 角色原声'),'CAST','Andrew (US) · Thomas (UK)'],
  gb:[T('British English','英式英语'),T('UK','英式'),'Ryan · Thomas'],
  us:[T('American English','美式英语'),T('US','美式'),'Andrew · Brian'],
  ind:[T('Indian English','印度英语'),T('IN','印度'),'Prabhat'],
  zh:[T('Mandarin','普通话'),'中文',T('Yunxi · Yunjian','云希 · 云健')]
});
const voiceLabel=()=>I('wave',16)+voices()[voice][1]+I('down',13);
const roleCredit=r=>Course.roles[trackKey(voice)][r].replace('Neural','');
function speakerTag(r){
 const name=roleCredit(r);
 return voice==='zh'?(r?T('Yunjian','云健'):T('Yunxi','云希')):name.split('-')[1]+' · '+name.split('-')[2]
}
function voiceList(fab=false){
 const prefix=fab?'data-f="audio-':'data-act="set-';
 return '<div class="voices" role="group" aria-label="'+T('Narration','配音')+'">'+Object.entries(voices()).filter(([v])=>validVoice(v)).map(([v,[name,short,cast]])=>
   '<button '+prefix+v+'" class="'+(v===voice?'on':'')+'" aria-pressed="'+(v===voice)+'"><span><b>'+name+'</b><small>'+cast+'</small></span>'+(voice===v?I('check',16):'')+'</button>').join('')+'</div>'
}
const photo=(i,p)=>'<span style="background-position:'+p*100/3+'% '+i*100+'%"></span>';
const tot=()=>lines[order.at(-1)][trackKey(voice)+'T'][2],at=k=>lines[k][trackKey(voice)+'T'],fmt=t=>Math.floor(t/60)+':'+seq(Math.floor(t%60));
// HTMLMediaElement rounds seeks to microseconds. Match the same cue on either side of a switch.
const currentKey=()=>order.find(k=>at(k)[2]>film.currentTime+.000002)||order.at(-1);
const bookmarks='desk pair input rails lift file redraw repair audit'.split(' ');
const namesOf=()=>[T('Two drawings','两张图，一种连接'),T('Read the devices','辨认器件和引脚'),T('Trace the input','追踪输入网络'),T('Power and ground','补齐电源和地'),T('Build the graph','搭建器件与网络图'),T('Read the file','从文件读取连接'),T('The redraw test','重画电路'),T('A false pass','计数相同的错接'),T('Verify the reference','验收基准图')];
const stops={hunt:'gate',supply:'rail',wire:'drain',repair:'fix'},exercises=['gate','rail','drain','fix','report'],levels=['first','both','fab'];
const title=k=>({gate:T('Trace input a','追踪输入 a'),rail:T('Connect the supplies','连接电源和地'),drain:T('Join the drains','合并输出网络'),fix:T('Repair the swap','修复错接'),report:T('Build and export','建图与导出'),first:T('Wire the inverter','镜像反相器'),both:T('Two stages','两级反相器复核'),fab:T('Night shift','夜班核查工单')})[k];
const goal=k=>({gate:T('Select both pins on net a. Tap again to clear.','选中输入 a 连接的两个引脚。再点可取消。'),rail:T('Connect each S to its supply. Select a pin, then a net.','先选引脚，再选网络。给两个 S 接好电源和地。'),drain:T('Wire both D pins to the output node.','先选引脚，再选网络。把两个 D 接到输出。'),fix:T('Repair the two lower pins using the drawing.','对照左图，点选下管引脚，改接右侧网络。'),report:T('Rebuild all six pin records from the schematic.','对照左图，完成六条连接，再检查并导出。'),first:T('Trace the mirrored cell from u to q. Wire all six pins.','输入 u 在右，输出 q 在左。给镜像单元连出六个引脚。'),both:T('Correct two swapped drains. Stage 1 feeds stage 2.','两级串联。对照左图，找出并修好两个接反的漏极。'),fab:T('Bind aliases and repair the extracted pin records.','绑定内部网络，修复提取记录，交付复查报告。')})[k];
const narrator={gate:'qgate',rail:'qrail',drain:'qdrain',fix:'qfix',report:'qreport',first:'first',both:'both'};
const tips={gate:['gatebad'],rail:['railbad'],drain:['drainbad'],fix:['fixbad'],report:['reportbad','first1','first2'],first:['first1','first2','reportbad'],both:['both1','both2','bothbad']};
const label=(id,text,alt)=>{const b=$(id);b.innerHTML=text;b.title=alt;b.setAttribute('aria-label',alt)};
const btn=(act,text,cl='')=>'<button data-act="'+act+'" class="'+cl+'">'+text+'</button>';
const note=(id,str)=>{$(id).textContent=str};
const isLab=()=>task?.type==='lab', section=k=>Math.max(0,bookmarks.findLastIndex(b=>order.indexOf(b)<=order.indexOf(k)));
function caption(l,keep=false){return cc==='off'?keep?l[cn?'zh':'en']:'':l[cc]??l.en}
function header(){
  canvasTools.localize();
  document.documentElement.lang=cn?'zh':'en';
  document.title='Silicon Studio · LVS 02 · '+T('Schematic connectivity','原理图连接图');
  $('en').classList.toggle('on',!cn);$('zh').classList.toggle('on',cn);
  note('course',T('LAYOUT VS SCHEMATIC  /  LESSON 02','LVS  /  第 02 课  ·  版图与原理图对比'));
  document.querySelector('h1').textContent=T('Schematic connectivity','原理图连接图');
  note('opt',T('Pause for hands-on tasks','遇到操作题自动暂停'));
  label('wide',I('wide'),T('Full screen','全屏'));label('browse',I('chapters'),T('Lesson menu','课程菜单'));label('back',I('back'),T('Back ten seconds','后退十秒'));
  label('close',I('close'),T('Close','关闭'));label('begin',I('play')+T('Start lesson','开始学习'),T('Start lesson','开始学习'));
  $('progress').setAttribute('aria-label',T('Timeline','播放进度'));
  $('links').innerHTML='<a target="_blank" rel="noopener" href="'+Course.sources[0].url+'">'+T('Course handout','课程讲义')+' ↗</a><a target="_blank" rel="noopener" href="https://github.com/yongfu-li/eda-learning/blob/main/courses/learn_lvs/common/solvers.py">'+T('Reference code','教师参考代码')+' ↗</a>'+'';
  document.querySelector('footer').innerHTML='<span>'+T('Schematic adapted from','原理图数据改编自')+' <a href="'+Course.sources[1].url+'" target="_blank" rel="noopener">Yongfu Li · eda-learning</a> · <a target="_blank" rel="noopener" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></span><span>'+T('Teaching rules · Dramatised mentors · Synthetic voices','教学规则 · 导师对话为教学创作 · 合成配音')+'</span>';
  side();transport();render(true);
 }
function menuEntries(){return studyMap()}
function downloadReport(r,fileName='LVS02-AND2-revision-B.json'){
 if(!r)return;const u=URL.createObjectURL(new Blob([JSON.stringify(r,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=fileName;a.click();setTimeout(()=>URL.revokeObjectURL(u),2000);
}
function inspectionReport(){
 const data=LVS.submission(task.state.links);
 dialog('<h2>'+T('Schematic reference','原理图基准')+'</h2><p>tiny_lvs.json · '+T('2 devices · 4 nets · 6 edges','2 个器件 · 4 个网络 · 6 条边')+'</p><div class="reportTable">'+data.edges.map(e=>btn('tracePin-'+e.device+'.'+e.pin,e.device+' . '+e.pin+'   →   '+e.net,'pinReport')).join('')+'</div><div class="footbuttons">'+btn('sourceJson',T('Input JSON','输入数据'),'outline')+btn('resultJson',T('Export graph','导出连接图'),'solid')+'</div>');
}
let backAtEnd=false;
const newRound=()=>({tasks:new Map(),passed:new Set()});
let round=newRound();
function badge(i){round.passed.add(i);save('lab'+i,'1')}
function list(type){
  const a=type==='lab'?levels:exercises;
  return a.map((k,i)=>{
    const past=read((type==='lab'?type:'independent')+i)==='1',done=type==='lab'?round.passed.has(i):past;
    const history=past&&!done?'<small class="past">'+T('Past pass','曾通过')+'</small>':'';
    return btn(type+'-'+i,'<span class="num">'+seq(i+1)+'</span>'+title(k)+history+'<span class="check">'+I(done?'check':'arr',17)+'</span>','rowitem '+(task?.key===k?'active ':'')+(done?'passed':''))
  }).join('')
}
function side(){
 const mode=task&&task.type!=='question'?task.type:group;
 const playing=mode==='chapters'||mode==='text'||mode==='notes';
 $('tabs').innerHTML=playing?[['chapters',I('chapters')+T('Chapters','章节')],['text',I('trans')+T('Transcript','讲稿')],['notes',I('note')+T('Notes','笔记')]].map(([k,v])=>btn('tab-'+k,v,mode===k?'on':'')).join(''):btn('leave',I('return')+T('Lesson','返回课程'))+'<b>'+T('Workshop','实验室')+'</b>';
 const y=$('sidebar');
 const buttons=labPass();
 if(mode==='notes'){notebook();y.insertAdjacentHTML('beforeend',buttons);return}
 if(playing)y.innerHTML=(mode==='chapters'?menuEntries():'<div class="transcript">'+order.map(k=>btn('goto-'+k,'<time>'+fmt(at(k)[0])+'</time>'+lines[k][cn?'zh':'en'],k===currentKey()?'active':'')).join('')+'</div>')+buttons;
 else{
   const n=mode==='lab'?round.passed.size:exercises.filter((k,i)=>read('independent'+i)==='1').length;
   y.innerHTML='<div class="caption"><b>'+(mode==='lab'?T('This run','本轮进度'):T('Practice','动手练习'))+'</b><span class="count">'+n+' / '+(mode==='lab'?3:5)+'</span></div>'+list(mode)+'<div class="rightbox"><b>'+T('Task','当前任务')+'</b>'+goal(task.key)+'</div>'+(mode==='lab'&&read('report')?btn('download',I('note')+T('Last report','上次变更报告')):'')+buttons;
   if(mode==='lab')taskTerminal();
 }
}
function markSection(k){
 if(task&&task.type!=='question')return;
 const id=group==='text'?k:chapterKey(k);
 for(const b of $('sidebar').querySelectorAll('[data-act^=goto]')){
   b.classList.toggle('active',b.dataset.act==='goto-'+id);
   if(group==='text'&&b.classList.contains('active'))b.parentNode.scrollTop=b.offsetTop-b.parentNode.offsetTop-75;
 }
}
function transport(){
 $('listen').hidden=!task||Fab.active;
 if(task)label('listen',I('wave',17),T('Replay mentor','重听导师'));
 label('play',I(task?'return':film.paused?'play':'pause',21),task?T('Back to lesson','返回课程'):film.paused?T('Play','播放'):T('Pause','暂停'));
 label('mute',I(muted?'mute':'sound',20),muted?T('Unmute','开启声音'):T('Mute','静音'));note('rate',speed+'×');
 label('captions','<span>CC</span> '+(cc==='off'?'—':cc==='zh'?'中':cc.toUpperCase()),T('Subtitles','字幕'));
 label('voice',voiceLabel(),T('Narration','选择配音')+' · '+voices()[voice][0]);
 $('voice').dataset.track=voice;
 $('voice').setAttribute('aria-haspopup','true');
 $('progress').max=tot();note('total',fmt(Math.round(tot())));
 $('stops').innerHTML=Object.keys(stops).map(k=>'<i class="'+(passedStops.has(stops[k])?'done':'')+'" style="left:'+at(k)[2]/tot()*100+'%"></i>').join('');
 timeDisplay();
}
function timeDisplay(){
 $('progress').value=film.currentTime;$('progress').style.setProperty('--v',Math.min(100,film.currentTime/tot()*100)+'%');note('clock',fmt(film.ended?Math.round(tot()):film.currentTime));
}
function mentor(k,pose){
 const l=lines[k];const r=l.role;
 $('portrait').innerHTML=photo(r,pose);$('portrait').dataset.role=r;
 $('portrait').setAttribute('aria-label',names[r]+' · '+T('Biography','人物介绍'));
 $('who').innerHTML=I('wave',15)+(cn?shortNames[r]:names[r])+'<small>'+speakerTag(r)+' · '+(r?T('Network review','拓扑复核'):T('Studio scientist','电路建模'))+'</small>';
 note('cc',caption(l));$('cc').hidden=cc==='off';$('portrait').title=T('About ','查看人物介绍 · ')+names[r];
}
const pose=k=>['desk','trace','scope','redraw','swap'].includes(k)?0:stops[k]?2:['fans','four','six','diff','gold','conclude'].includes(k)?3:1;
function shot(k,p){
 $('scene').hidden=true;$('view').hidden=false;$('view').setAttribute('aria-label',namesOf()[section(k)]);
 Ink.render($('view'),k,p,T,!started)
}
function render(force=false){
 if(ended||Fab.active)return;
 $('reel').hidden=task?.key!=='first';
 if(task){drawTask();return}
 const k=currentKey(),[t,stop]=at(k),p=Math.max(0,Math.min(1,(film.currentTime-t)/(stop-t)));
 if(force||k!==current){
   current=k;const i=section(k);note('fig','FIG. '+seq(i+1));note('topic',namesOf()[i]);markSection(k);
   label('try',I('hand',16)+T('Try it','我来试试'),T('Try this scene','尝试当前场景'));
   mentor(k,pose(k));
 }
 const words=phraseAt(k,film.currentTime);if($('cc').textContent!==words)note('cc',words);
 $('begin').hidden=started;shot(k,p);timeDisplay();
}
function stopTalk(){
 actionId++;clearTimeout(guideDelay);coach.pause();coach.onended=coach.onerror=null;
}
function talk(k,next){
 stopTalk();const token=actionId;
 function finish(ms){if(token!==actionId)return;clearTimeout(guideDelay);guideDelay=setTimeout(()=>{if(actionId===token&&next){coach.onended=coach.onerror=null;next()}},ms)}
 coach.muted=muted;coach.src=audioUrl(k);coach.defaultPlaybackRate=coach.playbackRate=speed;
 coach.onended=()=>finish(380);coach.onerror=()=>finish(2350);
 coach.play().catch(error=>{
   if(token!==actionId||error.name==='AbortError')return;
   if(task&&!Fab.active)label('listen',I('play',15),T('Play mentor','播放导师配音'));
   finish(2300)
 });
}
function silence(){muted=!muted;coach.muted=film.muted=muted;save('mute',muted?'1':'0');transport()}
function toggle(){
 if(task){leave();return}
 if(ended){replay();return}
 if(!film.paused){film.pause();render(true);return}
 started=true;stopTalk();$('begin').hidden=true;film.playbackRate=speed;
 film.play().catch(()=>{if(!task&&film.paused){$('begin').hidden=false;label('begin',T('Continue','继续播放'),T('Continue','继续播放'))}});
 render(true);
}
function jump(t,run=false){
 canvasTools.reset();
 Entrance.finish();stopTalk();task=null;backAtEnd=false;ended=false;started=true;$('end').hidden=true;$('end').innerHTML='';$('tray').hidden=true;
 film.pause();t=Math.min(tot()-.001,Math.max(t,0));
 tracking=new Set(Object.keys(stops).filter(k=>at(k)[2]<=t+.001));
 film.currentTime=t;jumpFrom=t;current='';render(true);side();transport();
 if(run)toggle()
}
function replay(){passedStops.clear();group='chapters';tracking.clear();jump(0,true)}
function switchVoice(next){
 if(!validVoice(next))return;
 save('narration',next);
 if(next!=='zh'){english=next;save('english',next)}
 if(voice===next)return;
 const resume=!film.paused,k=currentKey(),old=at(k),percent=(film.currentTime-old[0])/(old[2]-old[0]);
 stopTalk();film.pause();voice=next;let q=at(k);
 film.src=audioUrl();film.defaultPlaybackRate=film.playbackRate=speed;
 const pct=Math.max(0,Math.min(1,percent));
 film.currentTime=jumpFrom=q[0]+pct*(q[2]-q[0]);
 transport();side();render(true);
 if(task?.auto&&task.stopKey){
   task.next=at(task.stopKey)[2];film.currentTime=jumpFrom=task.next;
   timeDisplay()
 }
 if(resume&&!task&&!ended)toggle();else if(task&&!Fab.active)taskTalk(task.line);
}
function tick(now){
 if(!task&&!ended&&!film.paused){
   const edge=Object.keys(stops).find(k=>!tracking.has(k)&&at(k)[2]>jumpFrom-.01&&film.currentTime>=at(k)[2]-.025);
   if(edge){
     tracking.add(edge);
     if($('pause').checked){
        const pass=at(edge)[2];openTask(stops[edge],'question',true);task.next=pass;task.stopKey=edge;film.currentTime=pass;
     }
   }
   if(!task&&now-lastDraw>40){render();lastDraw=now}
 }
 requestAnimationFrame(tick)
}
function end(immediate=false){
 canvasTools.reset();
 Entrance.finish();stopTalk();film.pause();task=null;ended=true;started=true;$('tray').hidden=true;transport();side();
 const e=$('end');e.hidden=false;e.className='';
 e.innerHTML='<div class="machineview">'+nightArt+'</div><div class="after"><small>LVS 02 &nbsp; / &nbsp; '+T('FIELD ASSIGNMENT','现场任务')+'</small><strong>'+T('The night shift.','今晚，你来签核。')+'</strong><p>'+T('Every count matches. Four pins are wrong. Find them before handoff.','总数全部吻合，却有四个引脚接错。交付之前，请找出它们。')+'</p>'+btn('lab-0',I('lab')+T('Try the hard lab','试试更难的')+I('arr'),'gold')+'<div class="minor">'+btn('replay',I('back')+T('Replay','重看'))+btn('practice-0',I('pencil')+T('Practice','练习'))+'</div></div><span class="entranceCC"></span>';
 classroomEnd();Entrance.start(0,immediate===true)
}
function taskButtons(){
 const k=task.key,ok=task.passed;
 $('taskButtons').innerHTML=ok?(task.type==='question'?btn('next',T('Continue','继续播放'),'solid'):btn('next',isLab()?(round.passed.size===levels.length?T('Summary','通关报告'):T('Next challenge','下一关')):exercises.indexOf(k)===4?T('Finish','完成练习'):T('Next exercise','下一题'),'solid')):btn('tip',I('hint',16)+' '+T('Hint','提示'))+btn('grade',I('check',16)+T('Check','检查'),'solid');
 if(ok&&k==='report')$('taskButtons').innerHTML+=btn('reportView',I('note',15)+T('Report','查看报告'),'outline');
 if(!isLab()&&task.type!=='practice')$('taskButtons').innerHTML+=btn('leave',T('Skip','跳过'));
 if(task.type!=='question')$('taskButtons').innerHTML+=btn('leave',T('Exit','退出'));
}
function openTask(k,type,auto=false,reset=false,resumeRound=false){
 canvasTools.reset();const fresh=type==='lab'&&!isLab()&&!resumeRound;
 if(fresh)round=newRound();
 const entering=type==='lab'&&k==='first'&&!reset&&!round.tasks.has(k);
 Entrance.finish();
 $('reel').hidden=k!=='first';
 $('menu').hidden=true;
 if(!task&&!resumeRound){wasPlaying=!film.paused||auto;backAtEnd=ended}
 stopTalk();film.pause();$('end').hidden=true;$('end').innerHTML='';ended=false;
 task={key:k,type,auto,state:k==='fab'?{}:LVS.puzzle(k),line:narrator[k],hint:0,passed:false};
 if(type==='lab'){
   lab=levels.indexOf(k);
   if(reset)round.passed.delete(lab);
   if(k!=='fab'){
     if(!reset&&round.tasks.has(k))task=round.tasks.get(k);
     else round.tasks.set(k,task);
   }
 }
 if(k==='fab'){Fab.begin();side();return}
 $('begin').hidden=true;$('scene').hidden=true;$('scene').innerHTML='';$('scene').dataset.id='';$('view').hidden=false;$('tray').hidden=false;
 $('tray').classList.toggle('answer',task.passed);$('menu').hidden=true;
 setupTask();side();transport();
 if(entering)Entrance.start(1);else taskTalk(task.line);
}
function setupTask(){
 $('instruction').className='';
 const k=task.key,idx=isLab()?lab+1:exercises.indexOf(k)+1;
 note('fig',(isLab()?'LAB ':task.type==='practice'?'EX. ':'TRY ')+seq(idx));
 note('topic',title(k));note('instruction',goal(k));
 label('reel',I('play',14)+'<span>'+T('Intro','重播入场')+'</span>',T('Replay lab entrance','重播实验室入场动画'));
 label('try',I('undo',16)+T('Reset','重置'),T('Reset task','重置操作题'));
 $('view').setAttribute('aria-label',goal(k));
 taskButtons();drawTask();if(task.passed)statusText(true);
}
function drawTask(){
 if(!task||Fab.active)return;
 const {key,state,line,passed}=task;
 Ink.work($('view'),key,state,T,passed);
 const ids=Object.keys(state.links),gate=key==='gate';
 const options=key==='first'?['q','vss','vdd','u']:key==='both'?['vdd','a','mid','y','vss']:['vdd','a','y','vss'];
 const focus=state.selected;
 $('knobs').innerHTML=passed?'':gate?'<span>'+T('Selected','已选')+'　'+(ids.filter(p=>state.links[p]).join(' · ')||'—')+'</span>':
 '<select id="pinList" aria-label="'+T('Pin','引脚')+'">'+ids.map(id=>'<option '+(focus===id?'selected':'')+' value="'+id+'">'+id+' → '+(state.links[id]||'?')+'</option>').join('')+'</select><div class="netKeys">'+options.map(n=>btn('wire-'+n,n,focus&&state.links[focus]===n?'solid':'outline')).join('')+'</div>';
 if($('pinList'))$('pinList').onchange=e=>editLink(e.target.value);
 mentor(line,passed?3:2)
}
function editLink(pick){
 if(!task||task.passed||Fab.active)return;
 const {key,state}=task,L=state.links;
 if(key==='gate')L[pick]=L[pick]?null:'a';
 else if(pick.startsWith('net:')){
   if(!state.selected)return;
   L[state.selected]=pick.slice(4);
   state.selected=Object.keys(L).find(p=>!L[p])||state.selected;
 }else if(Object.hasOwn(L,pick))state.selected=pick;
 else return;
 note('instruction',goal(key));$('instruction').className='';drawTask();
}
function taskTalk(line){
 if(!task||!line)return;
 task.line=line;mentor(line,task.passed?3:2);
 const auto=task.passed&&task.type==='question';
 talk(line,auto?()=>{if(task?.passed&&!$('overlay').open)nextStep()}:null);
}

function statusText(ok){
 note('instruction',ok?(task.type==='question'?T('Correct · continuing after feedback','正确 · 点评后自动继续'):T('Verified · task complete','检查通过 · 已完成')):T('Not quite · try again','尚未通过 · 请继续调整'));
 $('instruction').className=ok?'success':'due';
}
function grade(){
 if(!task||task.passed)return;
 const {ok,line}=LVS.grade(task.key,task.state);task.passed=ok;
 if(ok){
    if(isLab())badge(lab);else if(task.type==='practice')save('independent'+exercises.indexOf(task.key),'1');else if(Object.values(stops).includes(task.key))passedStops.add(task.key);
    transport();
    $('tray').classList.add('answer');taskButtons();side();drawTask()
 }
 statusText(ok);taskTalk(line);
}
function nextStep(){
 if(!task)return;
 const i=exercises.indexOf(task.key);
 if(isLab()){
    const missing=levels.findIndex((_,j)=>!round.passed.has(j));
    if(missing<0){stopTalk();labExit(true)}
    else openTask(levels[missing],'lab');
    return
 }
 if(task.type==='practice'){if(i===exercises.length-1){end();return}openTask(exercises[i+1],'practice');return}
 leave(true)
}
function leave(success=false){
 if(!task)return;
 canvasTools.reset();
 const q=task.type==='question',run=task.auto||wasPlaying||success,next=task.next??film.currentTime;
 task=null;stopTalk();$('instruction').className='';$('tray').hidden=true;group='chapters';
 if(q){jump(next,run)}else if(backAtEnd||film.currentTime>=tot()-.1){end(true)}else{side();transport();render(true);if(wasPlaying)toggle()}
}
function labExit(completed){
 task=null;group='chapters';$('tray').hidden=true;side();transport();render(true);
 if(completed){
    if(backAtEnd||film.currentTime>=tot()-.1)end(true);
    const missing=levels.findIndex((_,j)=>!round.passed.has(j));
    const more=missing<0?'':btn('resume-'+missing,I('arr')+T('Continue this run · ','继续本轮 · ')+seq(missing+1)+' '+title(levels[missing]),'solid');
    dialog('<h2>'+(missing<0?T('All three labs verified','三关全部通过'):T('Revision B recorded','修订版 B 已归档'))+'</h2><p>'+T('This run','本轮进度')+' · '+round.passed.size+' / 3 &nbsp; · &nbsp; '+T('All time','历史通过')+' · '+levels.filter((_,i)=>read('lab'+i)).length+' / 3</p>'+more+'<p>'+T('Start a new run at','选择新一轮的起始关卡')+'</p>'+list('lab')+btn('download',I('note')+T('Export report','导出变更报告'),'outline')+btn('replay',T('Replay lesson','重看课程')))
 }else if(backAtEnd||film.currentTime>=tot()-.1){end(true)}else if(wasPlaying){toggle()}
}
function dialog(html){
 dialogResume=!film.paused;film.pause();coach.pause();$('menu').hidden=true;$('inside').innerHTML=html;$('overlay').showModal();
}
function dismiss(restart=true){
 if(!$('overlay').open)return;
 $('overlay').close();
 if(restart){
   if(dialogResume&&!task&&!ended)toggle();
   else if(task?.passed&&task.type==='question')taskTalk(task.line);
   else if((task||ended||Fab.active)&&coach.src&&!coach.ended&&coach.currentTime>0)coach.play().catch(()=>{})
 }
}
function profile(i){
 const bio=i?T('Maxwell studies your pin records and checks whether a redraw preserves the circuit.','麦克斯韦负责复核引脚记录，判断重画后的连接是否保留。'):T('Shannon traces the inverter with you and builds the schematic reference.','香农带你沿反相器的导线追踪网络，构建原理图基准。');
 const history=i?T('A Scottish physicist, James Clerk Maxwell brought electricity and magnetism together in a mathematical theory. His work on electrical networks inspires this lesson’s second viewpoint.','苏格兰物理学家詹姆斯·克拉克·麦克斯韦建立了统一描述电与磁的数学理论。他对电网络的研究启发了这堂课的复核视角。'):T('In his MIT master’s thesis, Claude Shannon used Boolean algebra to analyse relay and switching circuits. He later developed a mathematical theory of communication at Bell Labs.','克劳德·香农在麻省理工学院的硕士论文中用布尔代数分析继电器与开关电路。后来他在贝尔实验室发展了信息论。');
 const url=i?'https://mathshistory.st-andrews.ac.uk/Biographies/Maxwell/':'https://news.mit.edu/2001/shannon';
 bioCard(i,bio,history,url,i?'MacTutor · St Andrews':'MIT News');
}
function menu(k){
 const m=$('menu');if(!m.hidden&&choice===k){m.hidden=true;return}
 choice=k;m.hidden=false;m.dataset.mode=k;
 if(k==='voice'){m.innerHTML=voiceList();m.scrollTop=0;return}
 const arr=k==='cc'?ccOptions():[.75,1,1.25,1.5,1.75,2].map(n=>[n,n+'×']);
 m.innerHTML='<small>'+({voice:T('Audio','配音'),cc:T('Captions','字幕'),rate:T('Speed','速度')}[k])+'</small>'+arr.map(([v,l])=>btn('set-'+v,l,v==={voice,cc,rate:speed}[k]?'on':'')).join('')
}
function pick(value){
 $('menu').hidden=true;
 if(choice==='cc'){fixedCC=true;save('fixedCC','1');cc=value;save('cc',cc);if(!Fab.active)render(true)}
 else if(choice==='voice')switchVoice(value);
 else{speed=+value;film.defaultPlaybackRate=coach.defaultPlaybackRate=film.playbackRate=coach.playbackRate=speed}
 transport()
}
function act(key){
 const [cmd,k]=key.split('-');
 if(cmd==='tracePin'&&task?.key==='report'){
   dismiss(false);task.state.selected=k;drawTask();
   note('instruction',k+' → '+task.state.links[k]);return
 }
 if(cmd==='resultJson'){downloadReport(LVS.submission(task.state.links),'LVS02-schematic-graph.json');return}
 if(cmd==='sourceJson'){downloadReport(Course.layout,'tiny_lvs.json');return}
 if(cmd==='reportView'){inspectionReport();return}
 if(cmd==='download'){downloadReport(JSON.parse(read('report')||'null'));return}
 if($('overlay').open)dismiss(false);
 if(cmd==='tab'){group=k;side();return}
 if(cmd==='set'){pick(k);return}
 if(cmd==='goto'){jump(at(k)[0]+.002,true);return}
 if(cmd==='resume'){openTask(levels[+k],'lab',false,false,true);$('player').scrollIntoView({block:'nearest'});return}
 if(cmd==='practice'||cmd==='lab'){openTask((cmd==='lab'?levels:exercises)[+k],cmd);$('player').scrollIntoView({block:'nearest'});return}
 if(cmd==='wire'){editLink('net:'+k);return}
 if(cmd==='tip'){
   const tip=labHint();task.hint++;taskTalk(tip);note('instruction',caption(lines[tip],true));$('instruction').className='';return
 }
 if(cmd==='notes'){notebook(true);return}
 if(cmd==='stamp'){seekNote(k);return}
 if(cmd==='drill'){openDrill(k);return}
 if(cmd==='textView'){dialog('<h2>'+T('Transcript','讲稿')+'</h2><div class="transcript">'+order.map(x=>btn('goto-'+x,'<time>'+fmt(at(x)[0])+'</time>'+lines[x][cn?'zh':'en'])).join('')+'</div>');return}
 if(cmd==='leave')leave();
 if(cmd==='grade')grade();
 if(cmd==='next')nextStep();
 if(cmd==='replay')replay();
}
function lang(next){
 cn=next;if(!fixedCC)cc=cn?'zh':'en';save('language',cn?'zh':'en');save('cc',cc);switchVoice(cn?'zh':english);
 if(task&&!Fab.active)setupTask();if(ended)end(true);header();
}
function fullscreen(){
 const p=$('player');
 if(document.fullscreenElement){document.exitFullscreen();return}
 if(p.classList.contains('expanded')){p.classList.remove('expanded');return}
 if(p.requestFullscreen)p.requestFullscreen().catch(()=>p.classList.add('expanded'));else p.classList.add('expanded')
}
function drawer(){
 dialog('<h2>'+T('Lesson menu','课程菜单')+'</h2><div class="footbuttons">'+btn('english','EN','outline')+btn('chinese','中文','outline')+btn('notes',T('Notes','笔记'),'outline')+btn('textView',T('Transcript','讲稿'),'outline')+'</div><label class="toggle"><input type="checkbox" id="mobilePause" '+($('pause').checked?'checked':'')+'>'+T('Pause for tasks','互动暂停')+'</label>'+menuEntries()+'<div class="footbuttons">'+btn('practice-0',T('Practice','练习'),'outline')+btn('lab-0',T('Hard lab','进阶实验室'),'solid')+'</div>'+list('lab'));
 $('mobilePause').onchange=e=>{$('pause').checked=e.target.checked;$('pause').onchange()};
}
$('en').onclick=()=>lang(false);$('zh').onclick=()=>lang(true);
$('pause').checked=read('pause')!=='0';$('pause').onchange=()=>{save('pause',$('pause').checked?'1':'0');if(!$('pause').checked&&task?.auto)leave()};
$('play').onclick=$('begin').onclick=toggle;
$('back').onclick=()=>jump(film.currentTime-10,!film.paused||!!task?.auto);
$('progress').oninput=e=>jump(+e.target.value,!film.paused||!!task?.auto);
$('mute').onclick=silence;$('rate').onclick=()=>menu('rate');$('captions').onclick=()=>menu('cc');$('voice').onclick=()=>menu('voice');
$('wide').onclick=fullscreen;$('browse').onclick=drawer;
$('portrait').onclick=()=>profile(+$('portrait').dataset.role);
$('close').onclick=()=>dismiss();$('overlay').oncancel=e=>{e.preventDefault();dismiss()};
$('listen').onclick=()=>{if(task&&!Fab.active){if(muted)silence();taskTalk(task.line)}};
$('reel').onclick=()=>{
 if(task?.key!=='first')return;
 // A replay can follow a hint. Keep the board intact and restore the instruction to match its audio.
 if(!task.passed){task.line='first';note('instruction',goal('first'));$('instruction').className='';drawTask()}
 Entrance.start(1);
};
$('try').onclick=()=>{
 if(task){const q=task;openTask(q.key,q.type,q.auto,true);task.next=q.next;task.stopKey=q.stopKey;return}
 const k=currentKey(),n=section(k),chosen=n<3?'gate':n===3?'rail':n===4?'drain':n===5||n===8?'report':'fix';
 openTask(chosen,'question');
};
document.addEventListener('click',e=>{
 if(!e.target.closest('#captions,#voice,#rate,#menu'))$('menu').hidden=true;
 const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
 if(['english','chinese'].includes(b.dataset.act)){dismiss();lang(b.dataset.act==='chinese');return}
 act(b.dataset.act)
});
const view=$('view');
view.onpointerdown=e=>{
 const item=e.target.closest('[data-pick]');
 if(!task||task.passed||!item||drag)return;
 e.preventDefault();const id=item.dataset.pick;
 drag={id:e.pointerId,pin:id,x:e.clientX,y:e.clientY};
 view.setPointerCapture(e.pointerId);
 if(task.key!=='gate'&&!id.startsWith('net:'))editLink(id)
};
view.onpointermove=e=>{
 if(!drag||task?.key==='gate'||drag.pin.startsWith('net:')||e.pointerId!==drag.id)return;
 const pt=(x,y)=>new DOMPoint(x,y).matrixTransform(view.getScreenCTM().inverse());
 const from=pt(drag.x,drag.y),to=pt(e.clientX,e.clientY);
 $('rubber')?.remove();
 view.insertAdjacentHTML('beforeend','<line id="rubber" x1="'+from.x+'" y1="'+from.y+'" x2="'+to.x+'" y2="'+to.y+'" stroke="#c18525" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 8" pointer-events="none"/>')
};
view.onpointerup=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const start=drag.pin;drag=null;$('rubber')?.remove();
 const id=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-pick]')?.dataset.pick;
 if(!id)return;
 if(task?.key==='gate'&&id===start||id.startsWith('net:'))editLink(id)
};
view.onlostpointercapture=view.onpointercancel=()=>{drag=null;$('rubber')?.remove()};
view.onkeydown=e=>{
 const id=e.target.dataset.pick;
 if(!id||!['Enter',' '].includes(e.key))return;
 e.preventDefault();e.stopPropagation();editLink(id);
 view.querySelector('[data-pick="'+id+'"]')?.focus()
};
document.addEventListener('keydown',e=>{
 if($('overlay').open)return;
 const panel=document.querySelector('#player>.flyover')||(Fab.active?$('fab'):null);
 if(panel&&e.key==='Tab'){
   const targets=[...panel.querySelectorAll('button:not(:disabled)')].filter(b=>b.getClientRects().length&&!b.closest('[inert],[hidden]'));
   if(!targets.length)return;
   const i=targets.indexOf(document.activeElement);
   if(i<0||i===(e.shiftKey?0:targets.length-1)){
     e.preventDefault();targets[e.shiftKey?targets.length-1:0].focus();
   }
   return;
 }
 if(Entrance.active)return;
 if(e.key==='Escape'&&!$('menu').hidden){$('menu').hidden=true;return}
 if(e.key==='Escape'&&Fab.active){e.preventDefault();Fab.leave();return}
 if(e.target.matches('button,input,textarea,summary'))return;
 if(e.key==='Escape'){
    $('player').classList.remove('expanded');
 }
 if(Fab.active||task||ended)return;
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(film.currentTime+(e.key==='ArrowRight'?5:-5),!film.paused)}
});
film.onplay=film.onpause=transport;film.onended=end;
film.onerror=()=>{if(film.error)note('cc',T('Audio is unavailable. Reopen the local preview.','无法载入配音。请通过本地预览入口重新打开。'))};
const canvasTools=initCanvas();
film.muted=coach.muted=muted;film.src=audioUrl();
header();requestAnimationFrame(tick);
window.addEventListener('resize',()=>{if(!Fab.active&&!ended)render(true)});
const startCase=Number(query.get('case'))||1;
if(query.get('view')==='challenge')openTask(levels[Math.min(3,Math.max(1,Math.floor(startCase)))-1],'lab');
else if(query.get('view')==='practice')openTask(exercises[0],'practice');
else if(query.get('view')==='end')end();
else if(exercises.includes(query.get('try')))openTask(query.get('try'),'question');
else if(query.has('t'))jump(Number(query.get('t'))||0);

