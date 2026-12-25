const path=require('path'),url=require('url'),fs=require('fs'),assert=require('node:assert/strict');
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.resolve(process.execPath,'../../node_modules')]}));
const root=path.resolve(__dirname,'..'),site=path.join(root,'site'),qa=path.join(root,'qa');
const base=process.env.PREVIEW_URL||url.pathToFileURL(path.join(site,'index.html')).href;
fs.mkdirSync(qa,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-background-networking','--autoplay-policy=document-user-activation-required']});
 let errors=[];
 function track(p){
   p.setDefaultTimeout(4800);
   p.on('pageerror',e=>{errors.push(e.stack);console.error(e)});
   p.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
   return p;
 }
 try{

 for(const n of [1,3]){
   const p=track(await browser.newPage({viewport:{width:844,height:390},reducedMotion:'reduce',hasTouch:true}));
   await p.goto(base+'?lang=zh&voice=cast&view=challenge&case='+n);
   await p.waitForSelector('.flyover[data-stage=intro]');
   await p.waitForTimeout(720);
   assert.ok(await p.evaluate(()=>document.querySelector('.foProgress i').style.transform!=='scaleX(0)'));
   if(await p.evaluate(()=>coach.paused)){
     await p.locator('.foSound.blocked').tap();
     await p.waitForFunction(()=>!coach.paused&&coach.currentTime>.025);
     console.log(n,'Audio was blocked. Animation ran automatically and explicit user gesture recovered narration.')
   }else console.log(n,'Audio autoplay allowed.');
   await p.locator('.foSkip').tap();await p.close()
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
