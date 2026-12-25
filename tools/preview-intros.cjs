// Capture both live transitions with a deterministic clock, optionally as an offline preview.
const path=require('path'),url=require('url'),assert=require('node:assert/strict'),fs=require('fs');
const {spawn,execFileSync}=require('child_process'),{once}=require('events');
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.resolve(process.execPath,'../../node_modules')]}));
const root=path.resolve(__dirname,'..'),site=path.join(root,'site'),qa=path.join(root,'qa');
fs.mkdirSync(qa,{recursive:true});fs.mkdirSync(path.join(root,'films'),{recursive:true});
const movie=process.argv.includes('--video'),rate=30;
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',args:['--disable-background-networking','--autoplay-policy=no-user-gesture-required']});
 const pg=await browser.newPage(),errors=[];
 pg.on('pageerror',e=>errors.push(e.stack));fs.mkdirSync(qa,{recursive:true});
 // Step RAF and captions independently from Chromium's audio device.
 await pg.addInitScript(()=>{
  let q=new Map(),i=0;
  const epoch=10000;
  window.requestAnimationFrame=fn=>{q.set(++i,fn);return i};
  window.cancelAnimationFrame=id=>q.delete(id);
  performance.now=()=>epoch;
  let cursor=0;
  window.advance=t=>{
    do{
      cursor=Math.min(t,cursor+.12);
      const a=q;q=new Map();for(const fn of a.values())fn(epoch+cursor*1000)
    }while(cursor<t)
  }
 });
 const take=async()=>pg.screenshot({type:'jpeg',quality:95});
 let ff;
 try{
  if(movie){
   ff=spawn('ffmpeg',['-v','error','-nostdin','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(rate),'-i','pipe:0','-i',path.join(site,'audio/en-first.mp3'),'-i',path.join(site,'audio/en-fabopen.mp3'),'-filter_complex','[1:a]apad,atrim=duration=8.2[a];[2:a]apad,atrim=duration=9.4[b];[a][b]concat=n=2:v=0:a=1[s]','-map','0:v','-map','[s]','-c:v','libx264','-pix_fmt','yuv420p','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709','-colorspace','bt709','-threads','4','-crf','16','-preset','veryfast','-c:a','aac','-b:a','128k','-movflags','+faststart',path.join(root,'films','Lab-entrances.mp4')],{windowsHide:true,stdio:['pipe','inherit','inherit']});
  }
  for(const [width,height] of movie?[[1280,720]]:[[960,540],[390,844],[844,390]]){
   await pg.setViewportSize({width,height});
   for(const n of [1,3]){
     const href=url.pathToFileURL(path.join(site,'index.html')).href+'?lang=zh&voice=cast&view=challenge&case='+n;
     await pg.goto(href);
     await pg.evaluate(async()=>{
       await document.fonts.ready;const a=document.getElementById('coach');
       if(a.readyState<1)await new Promise(resolve=>a.addEventListener('loadedmetadata',resolve,{once:true}));
       a.pause();Object.defineProperty(a,'paused',{get:()=>false});
       Object.defineProperty(a,'ended',{get:()=>window.atTime>=a.duration})
     });
     const times=movie?Array.from({length:Math.round((n===1?8.2:9.4)*rate)},(_,i)=>i/rate):n===1?[1,2.68,3.77,5.1,6.4]:[.42,1.9,4.2,5.95,7.6];
     for(const t of times){
       const ok=await pg.evaluate(t=>{window.atTime=t;window.advance(t);return !!document.querySelector('.flyover')},t);
       if(!movie){assert(ok,errors.toString());await pg.screenshot({path:path.join(qa,'shot-'+width+'-'+n+'-'+t+'.png')})}
       else if(!ff.stdin.write(await take()))await once(ff.stdin,'drain');
     }
   }
  }
  if(movie){const done=once(ff,'exit');ff.stdin.end();const [rc]=await done;assert.equal(rc,0);execFileSync('ffmpeg',['-v','error','-xerror','-i',path.join(root,'films','Lab-entrances.mp4'),'-f','null','-'])}
  assert.deepEqual(errors,[]);console.log('Entrance renders OK')
 }finally{if(ff&&ff.exitCode===null)ff.kill();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

