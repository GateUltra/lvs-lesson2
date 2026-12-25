const path=require('path'),url=require('url'),assert=require('node:assert/strict'),fs=require('fs');
const{chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.resolve(process.execPath,'../../node_modules')]}));
(async()=>{
 const dir=path.resolve(__dirname,'..','qa');fs.mkdirSync(dir,{recursive:true});
 const base=process.env.PREVIEW_URL||url.pathToFileURL(path.resolve(__dirname,'../site/index.html')).href;
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--autoplay-policy=no-user-gesture-required','--disable-background-networking']});
 const errors=[];
 try{
  const page=await browser.newPage({viewport:{width:1280,height:820},hasTouch:true});
  page.setDefaultTimeout(4500);page.on('pageerror',err=>errors.push(String(err)));
  const go=async query=>{await page.goto(base+'?lang=zh&voice=cast&'+query);await page.waitForFunction(()=>film.readyState>=2)};
  const hit=s=>page.locator(s).first().click();
  const pick=key=>hit('[data-act="'+key+'"]');
  const button=key=>hit('[data-f="'+key+'"]');
  await go('');
  const d=await page.evaluate(()=>isVia);
  assert.equal(await page.locator('.illustrated').count(),5);
  assert.equal(await page.locator('.stepLine').count(),4);
  assert.ok(await page.evaluate(()=>Object.keys(lines).every(k=>Object.keys(langs).every(l=>lines[k][l]?.trim()))));
  await page.evaluate(()=>jump(tot()-.9));
  assert.equal(await page.locator('.stepLine.checked').count(),0);
  await page.evaluate(()=>jump(at(order[8])[0]+2.2));
  await pick('tab-notes');await page.fill('#notes','Review this example');await hit('#stamp');
  const anchor=await page.evaluate(()=>currentKey());
  await hit('#voice');await pick('set-zh');
  await hit('#marks button');assert.equal(await page.evaluate(()=>currentKey()),anchor);
  await page.evaluate(()=>film.pause());
  await pick('tab-chapters');await hit('.stepLine');
  for(const l of ['fr','de','es','ko','ja','en','zh','off']){
    await hit('#captions');await pick('set-'+l);
    assert.ok(await page.evaluate(l=>$('cc').textContent===(l==='off'?'':lines[task.line][l]),l),l);
  }
  await go('view=challenge&case=1');await hit('.labIntro .foSkip');
  await hit('.cmdDesk summary');const input=page.locator('.cmdDesk input').first();
  await input.fill(d?'set via.left 7':'wire mp1.G u');await input.press('Enter');
  assert.ok(await page.evaluate(()=>isVia?task.state.v===7:task.state.links['mp1.G']==='u'));
  await input.fill('hin');await input.press('Tab');assert.equal(await input.inputValue(),'hint');
  await input.press('Enter');
  await page.setViewportSize({width:390,height:844});await go('view=challenge&case=2');
  const sign=await page.evaluate(()=>JSON.stringify(task.state));
  await hit('[data-map=in]');assert.match(await page.innerText('[data-map=fit]'),/138/);
  await hit('[data-map=pan]');await hit('[data-map=fold]');await hit('[data-map=fit]');
  assert.equal(sign,await page.evaluate(()=>JSON.stringify(task.state)));
  if(!d)assert.ok(await page.locator('#view[data-stack]').count());
  await page.setViewportSize({width:844,height:390});await page.waitForTimeout(200);
  assert.equal(await page.locator('#view[data-stack]').count(),0);
  await page.setViewportSize({width:1280,height:720});await page.waitForTimeout(120);
  assert.ok(await page.evaluate(()=>$('transport').getBoundingClientRect().bottom<=innerHeight));
  await page.setViewportSize({width:844,height:390});await page.waitForTimeout(150);
  await hit('#captions');assert.ok(await page.evaluate(()=>$('menu').scrollHeight<=$('menu').clientHeight+1));
  await pick('set-fr');await go('view=challenge&case=3');await hit('.fabIntro .foSkip');
  await button('locate');await page.waitForSelector(d?'[data-f="min1"]':'[data-f="bind-N17"]');
  assert.equal(await page.locator('[data-fcc]').inputValue(),'fr');
  assert.ok(await page.locator('.fCc span').isVisible());
  if(d){
    await button('min1');await button('min2');await button('run');
    await page.waitForFunction(()=>coach.src.includes('-windowGo.mp3'));
    await button('run');await button('stress');
    assert.ok(await page.evaluate(()=>coach.src.includes('-window.mp3')));
    await button('stressDeep');await button('qualify');
    assert.equal(await page.locator('[data-f="submit"]').count(),0)
  }else{
    await button('bind-N17');await button('run');
    assert.ok(await page.locator('.guideText').innerText().then(s=>s.includes('证据')));
    assert.equal(await page.locator('.errors button').count(),0)
  }
  assert.deepEqual(errors,[]);console.log('Chapters, independent progress, timestamp recall, 7 captions, console, touch tools and third-lab guards passed.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
