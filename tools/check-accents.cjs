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

 const p=track(await browser.newPage({viewport:{width:1100,height:810}}));
 await p.goto(base);
 await p.waitForFunction(()=>film.readyState>=2);
 assert.equal(await p.evaluate(()=>voice),'cast');
 assert.deepEqual(await p.evaluate(()=>Course.roles.en),['en-US-AndrewNeural','en-GB-ThomasNeural']);
 const tracks=['gb','us','ind','zh','cast'];
 const pick=async t=>{await p.click('#voice');await p.click('#menu [data-act="set-'+t+'"]')};
 const skip=async()=>p.click('.flyover .foSkip');
 await p.click('#begin');
 for(const t of tracks){
    await p.evaluate(()=>jump(at('redraw')[0]+1,true));
    await pick(t);
    await p.waitForFunction(t=>voice===t&&!film.paused&&currentKey()==='redraw'&&film.readyState>=2,t);
    assert.ok(await p.evaluate(()=>film.currentSrc.includes('/'+trackKey(voice)+'.mp3')&&$('portrait').dataset.role==='1'&&$('who').textContent.includes(speakerTag(1))));
 }
 await p.evaluate(()=>openTask('first','lab'));await skip();
 const audible=async (t,key)=>p.waitForFunction(([t,key])=>voice===t&&coach.currentSrc.includes('/'+trackKey(voice)+'-'+key+'.mp3')&&!coach.paused&&coach.currentTime>.035,[t,key]);
 for(const t of tracks){await pick(t);await audible(t,'first')}
 await p.evaluate(()=>openTask('fab','lab'));await skip();await p.click('[data-f=locate]');
 for(const t of tracks){
    await p.click('[data-f="voice"]');await p.click('[data-f="audio-'+t+'"]');await audible(t,'bench');
    assert.ok(await p.evaluate(()=>$('f-coach').textContent.includes(speakerTag(1))))
 }
 await p.selectOption('[data-fcc]','off');assert.equal(await p.locator('#f-coach div>span').innerText(),'');
 await p.selectOption('[data-fcc]','ja');assert.notEqual(await p.locator('#f-coach div>span').innerText(),'');
 await p.click('[data-f=mute]');assert.ok(await p.evaluate(()=>coach.muted&&film.muted));
 await p.click('[data-f=hear]');await audible('cast','bench');assert.ok(await p.evaluate(()=>!coach.muted&&!film.muted));
 await p.click('[data-f=quit]');
 await p.goto(base+'?lang=zh&voice=cast');
 await p.waitForFunction(()=>film.readyState>=2);
 assert.deepEqual(await p.evaluate(()=>[voice,cc,cn]),['cast','ja',true]);
 await p.click('#zh');assert.equal(await p.evaluate(()=>voice),'zh');await p.click('#en');assert.equal(await p.evaluate(()=>voice),'cast');
 console.log('Five narration modes on the film, lab 1 and lab 3, language return, captions and mute verified.');
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
