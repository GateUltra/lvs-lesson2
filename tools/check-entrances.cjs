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

 for(const [width,height,motion] of [[1366,768,'no-preference'],[844,390,'reduce'],[390,844,'no-preference'],[320,617,'reduce']]){
   const p=track(await browser.newPage({viewport:{width,height},hasTouch:true,reducedMotion:motion}));
   const shot=async()=>await p.screenshot({type:'png',clip:{x:Math.floor(width*.32),y:Math.floor(height*.32),width:Math.floor(width*.58),height:Math.floor(height*.42)}});
   const touch=sel=>p.locator(sel).first().tap();
   const open=async which=>{
     await p.goto(base+'?lang=zh&voice=cast&view='+which);
     await p.evaluate(()=>document.fonts.ready)
   };
   const fit=async sel=>{
     const bounds=await p.locator(sel).boundingBox();
     assert.ok(bounds&&bounds.width>30&&bounds.x>=-1&&bounds.x+bounds.width<=width+1,sel+' '+JSON.stringify(bounds))
   };
   const check=async (n,natural)=>{
     const intro=n===1?'.labIntro':'.fabIntro';
     await p.waitForSelector(intro+'[data-stage="intro"]');
     assert.equal(await p.locator('.flyover').count(),1);
     const first=await shot();
     await p.waitForTimeout(460);
     assert.ok(!first.equals(await shot()));
     assert.ok(await p.evaluate(n=>coach.currentSrc.includes(n===1?'en-first.mp3':'en-fabopen.mp3')&&!coach.paused,n));
     await fit('.foSkip');await fit('.foCopy');await fit('.foSub');
     await touch('.foPause');await p.waitForSelector(intro+'[data-stage=paused]');
     const paused=await shot(),progress=await p.locator('.foProgress i').getAttribute('style');
     await p.waitForTimeout(260);assert.ok(await p.evaluate(()=>coach.paused));assert.equal(progress,await p.locator('.foProgress i').getAttribute('style'));assert.ok(paused.equals(await shot()));
     await touch('.foPause');
     if(!natural)await touch('.foSkip');
     await p.waitForSelector(intro,{state:'detached',timeout:20000});
     assert.ok(await p.evaluate(()=>!document.getElementById('player').inert))
   };
   await open('end');await p.waitForSelector('#end[data-stage=intro]');
   await touch('#end .foSkip');await p.waitForSelector('#end[data-stage=idle]');
   await fit('#end [data-act=lab-0]');await touch('#end [data-act=lab-0]');
   await check(1,width===844);await fit('#view');await fit('#voice');
   await touch('#reel');await touch('.labIntro .foSkip');
   await touch('#view [data-pick="mp1.G"]');await touch('#view [data-pick="net:u"]');
   assert.equal(await p.evaluate(()=>task.state.links['mp1.G']),'u');
   await open('challenge&case=3');await check(3,width===844);
   await touch('[data-f=reel]');await touch('.fabIntro .foSkip');await touch('[data-f=locate]');
   await touch('.fdiagram [data-f="p-mn3.G"]');
   await touch('[data-f=witness-n]');await touch('[data-f="p-mn1.S"]');await touch('[data-f=witness-k]');await touch('[data-f="bind-N17"]');await touch('[data-f=run]');
   assert.ok(await p.evaluate(()=>$('fab').scrollWidth<=$('fab').clientWidth+1&&$('f-board').scrollWidth<=$('f-board').clientWidth+1));
   await fit('[data-f=run]');await fit('[data-f=hint]');await touch('[data-f=hint]');
   await touch('#fab [data-f=voice]');await fit('#f-voices');await touch('[data-f=audio-cast]');
   await touch('#fab [data-f=quit]');await p.close();
   console.log(width+' × '+height,motion,'animated entry, touch, replay and lab controls OK')
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
