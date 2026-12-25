const path=require('path'),url=require('url'),fs=require('fs'),assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.resolve(process.execPath,'../../node_modules')]}));
const root=path.resolve(__dirname,'..'),site=path.join(root,'site'),qa=path.join(root,'qa');
const base=process.env.PREVIEW_URL||url.pathToFileURL(path.join(site,'index.html')).href;
fs.mkdirSync(qa,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-background-networking','--autoplay-policy=no-user-gesture-required']});
 let errors=[];
 function track(p){
   p.setDefaultTimeout(4800);
   p.on('pageerror',e=>{errors.push(e.stack);console.error(e)});
   p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   return p;
 }
 try{

 const p=track(await browser.newPage({viewport:{width:1300,height:884},acceptDownloads:true}));
 const el=s=>p.locator(s).first(),act=(s,prefix='')=>el(prefix+' [data-act="'+s+'"]').click(),tap=id=>el('#view [data-pick="'+id+'"]').click(),f=id=>el('[data-f="'+id+'"]').click();
 const open=async extra=>{await p.goto(base+'?lang=zh&voice=cast&'+extra);await p.evaluate(()=>document.fonts.ready)};
 const wait=expr=>p.waitForFunction(expr,null,{timeout:8000});
 const menu=async (id,k)=>{await el('#'+id).click();await act('set-'+k,'#menu')};
 const join=async (pin,n)=>{await el('#pinList').selectOption(pin);await act('wire-'+n,'#knobs')};
 const fill=async()=>{const first=await p.evaluate(()=>task.key==="first");for(const [pin,n] of Object.entries({'mp1.G':'a','mn1.G':'a','mp1.D':'y','mn1.D':'y','mp1.S':'vdd','mn1.S':'vss'}))await join(pin,first?({a:'u',y:'q'}[n]||n):n)};
 const check=()=>act('grade','#taskButtons'),next=()=>act('next','#taskButtons');
 const hear=async name=>{await p.waitForFunction(n=>coach.currentSrc.includes('-'+n+'.mp3')&&!coach.paused&&coach.readyState>=2&&coach.currentTime>.01,name)};
 await open('');
 assert.equal(await el('#voice').getAttribute('data-track'),'cast');
 await el('#begin').click();await wait(()=>!film.paused&&film.currentTime>.09);
 await el('#play').click();
 await el('#portrait').click();assert.ok(await el('#inside details').count());await el('#close').click();
 await menu('rate','2');
 for(const [stop,key] of Object.entries({hunt:'gate',supply:'rail',wire:'drain',repair:'fix'})){
   await p.evaluate(s=>jump(at(s)[2]-.35,true),stop);
   await wait(()=>task?.auto===true&&film.paused);assert.equal(await p.evaluate(()=>task.key),key);
   await hear('q'+key);
   await menu('captions','off');assert.equal(await el('#cc').textContent(),'');
   await menu('captions','en');assert.ok(await p.evaluate(()=>$('cc').textContent===lines[task.line].en));
   await menu('captions','zh');
   if(key==='gate'){
      await tap('mp1.D');await check();await hear('gatebad');await tap('mp1.D');await tap('mn1.G');await tap('mp1.G');
   }else if(key==='rail'){
      await tap('mp1.S');await tap('net:vdd');await tap('mn1.S');await tap('net:vss')
   }else if(key==='drain'){
      await el('#view [data-pick="mp1.D"]').dragTo(el('#view [data-pick="net:y"]'));
      await join('mn1.D','y')
   }else{await join('mn1.G','a');await join('mn1.D','y')}
   await check();await hear(key+'ok');
   await wait(()=>!task&&!film.paused);assert.ok(await p.evaluate(s=>film.currentTime>=at(s)[2]-.02,stop));
   console.log('feedback + resume',stop,key)
 }
 await p.evaluate(()=>{$('pause').checked=false;jump(at('hunt')[2]-.3,true)});
 await wait(()=>film.currentTime>at('hunt')[2]+.15);assert.equal(await p.evaluate(()=>task),null);
 await p.evaluate(()=>jump(tot()-.3,true));
 await wait(()=>$('end').dataset.stage==='intro');
 await el('#end .foSkip').click();await act('lab-0','#end');
 await hear('first');await el('.labIntro .foSkip').click();
 await fill();await check();await hear('firstok');await next();
 await hear('both');await check();await hear('bothbad');await join('mp1.D','mid');await join('mn2.D','y');await check();await hear('bothok');await next();
 await hear('fabopen');await el('.fabIntro .foSkip').click();
 await f('locate');await hear('bench');await f('run');await hear('bind');
 await f('p-mn3.G');await f('witness-n');await f('p-mn1.S');await f('witness-k');
 await f('bind-N42');await f('run');await hear('alias');
 await f('bind-N17');await f('run');await hear('look');
 assert.equal(await p.locator('#f-tools .errors button').count(),4);
 await f('probe-mn1.G');await hear('pinbad');assert.match(await el('#f-tools .probeid').innerText(),/mn1.G/);
 await f('hint');await f('ref');await f('ext');await f('bio');await el('#close').click();
 await f('p-mn1.G');await f('n-a');await hear('stale');
 assert.equal(await p.locator('.errors button').count(),0);
 await f('undo');await f('redo');
 for(const [pin,n] of [['mn2.G','b'],['mp2.D','N17'],['mn2.D','N42']]){await f('p-'+pin);await f('n-'+n)}
 await hear('ready');
 await f('p-mp1.S');await f('n-vss');await hear('budget');await f('undo');
 await f('run');await hear('review');await f('review');await f('back');await f('review');await f('sign');await hear('sign');
 const dl=p.waitForEvent('download');await f('download');const file=await dl;
 const report=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
 assert.deepEqual(report.witness,{n:'mn3.G',k:'mn1.S'});assert.equal(report.comparison.rows.length,18);assert.ok(report.comparison.pass);assert.equal(report.comparison.changes.length,4);
 await f('complete');assert.equal(await p.evaluate(()=>round.passed.size),3);
 await act('lab-0','#inside');await el('.labIntro .foSkip').click();
 assert.deepEqual(await p.evaluate(()=>[task.key,round.passed.size,levels.map((_,i)=>read('lab'+i))]),['first',0,['1','1','1']]);
 await fill();await check();await next();assert.equal(await p.evaluate(()=>task.key),'both');
 await join('mp1.D','mid');await join('mn2.D','y');await check();await next();await hear('fabopen');
 await el('.fabIntro .foSkip').click();await f('quit');
 await open('view=practice');await tap('mp1.G');await tap('mn1.G');await check();await next();
 for(const [k,solution] of [['rail',{'mp1.S':'vdd','mn1.S':'vss'}],['drain',{'mn1.D':'y','mp1.D':'y'}],['fix',{'mn1.D':'y','mn1.G':'a'}]]){
    assert.equal(await p.evaluate(()=>task.key),k);
    for(const [pin,n] of Object.entries(solution))await join(pin,n);
    await check();await next()
 }
 await fill();await check();await act('reportView','#taskButtons');
 const json=p.waitForEvent('download');await act('resultJson','#inside');
 const ref=JSON.parse(fs.readFileSync(await (await json).path(),'utf8'));assert.equal(ref.edge_count,6);
 await el('#close').click();await next();await wait(()=>ended);
 console.log('Practice, consecutive lab runs, third-level alias, hint, cost, undo, review, signing, downloads OK.');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
