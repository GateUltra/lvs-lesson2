// Print the same deterministic lesson states as the player with optional external subtitles.
const path=require('path'),fs=require('fs'),url=require('url'),{once}=require('events'),{spawn}=require('child_process');
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd(),path.resolve(process.execPath,'../../node_modules')]}));
const root=path.resolve(__dirname,'..'),outDir=path.join(root,'films'),lang=process.argv[2]||'zh',fps=24,proof=process.argv.includes('--proof');
const site=path.join(root,'site');
if(!['en','zh'].includes(lang))throw Error('Choose zh or en');
if(proof)fs.mkdirSync(path.join(root,'qa'),{recursive:true});
fs.mkdirSync(outDir,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-background-networking','--disable-gpu']});
let ff;
try{
 const pg=await browser.newPage({viewport:{width:1600,height:900},deviceScaleFactor:1.2});
 const session=await pg.context().newCDPSession(pg);
 await pg.goto(url.pathToFileURL(path.join(site,'index.html')).href+'?lang='+lang);
 await pg.addStyleTag({path:path.join(root,'production/film.css')});
 const plan=await pg.evaluate(async()=>{
   started=true;$('begin').hidden=true;$('pause').checked=false;
   await document.fonts.ready;
   window.frameAt=(k,p,sec=at(k)[0])=>{
     note('fig','FIG. '+seq(section(k)+1));note('topic',namesOf()[section(k)]);
     mentor(k,pose(k));shot(k,p);
     note('cc',phraseAt(k,sec));return $('cc').getBoundingClientRect().bottom;
   };
   window.frameAt('desk',0);await document.fonts.ready;
   const image=new Image();image.src='exchange.png';await image.decode();
   return order.map(k=>[k,...at(k),CueTimes[trackKey(voice)][k][cc][1]?.[0]??Infinity]);
 });
 const grab=async()=>Buffer.from((await session.send('Page.captureScreenshot',{format:'jpeg',quality:95,optimizeForSpeed:true,fromSurface:true,clip:{x:0,y:0,width:1600,height:900,scale:1.2}})).data,'base64');
 if(proof){
   for(const [k] of plan){
     const y=await pg.evaluate(k=>window.frameAt(k,.72),k);console.log(k,y);
     fs.writeFileSync(path.join(root,'qa','movie-'+k+'.jpg'),await grab());
   }
   return
 }
 let name='LVS02-'+lang+'.mp4',temp=path.join(outDir,'render-'+name);
 ff=spawn('ffmpeg',['-nostdin','-nostats','-v','error','-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0','-i',path.join(site,'audio',lang+'.mp3'),'-map','0:v','-map','1:a','-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709','-c:a','aac','-b:a','128k','-movflags','+faststart',temp],{stdio:['pipe','inherit','inherit'],windowsHide:true});
 const exited=once(ff,'exit');
 const animate={scope:[0,.9],edge:[.15,.75],wire:[0,1],pair:[0,.85],swap:[.28,.52],repair:[0,0],limits:[0,0],gold:[0,1],conclude:[0,1]};
 let n=0;
 for(const [k,begin,speechEnd,end,nextCaption] of plan){
   const span=animate[k]||[0,1];
   let last=-1,still,alternate=false;
   while(n<Math.round(end*fps)){
     const p=Math.max(0,Math.min(1,(n/fps-begin)/(speechEnd-begin))),use=p<span[0]?0:p>span[1]?1:p;
     const alt=n/fps>=nextCaption;
     if(last<0||alt!==alternate||use!==last&&(k==='desk'||k==='die'||k==='lift'||n%2===0)){
       alternate=alt;
       const y=await pg.evaluate(([key,q,sec])=>{
         const h=frameAt(key,q,sec),markup=key+$('view').innerHTML+$('cc').textContent;
         if(window.lastMarkup===markup)return -1;
         window.lastMarkup=markup;return h
       },[k,use,n/fps]);
       if(y>900)throw Error('Captions outside picture '+k);
       if(y>=0)still=await grab();last=use;
     }
     if(!ff.stdin.write(still))await once(ff.stdin,'drain');
     n++;
   }
   console.log(lang,k,n);
 }
 ff.stdin.end();const [code]=await exited;if(code!==0)throw Error('ffmpeg '+code);
 fs.renameSync(temp,path.join(outDir,name));
 for(const other of ['en','zh','de','fr','es','ja','ko'])fs.copyFileSync(path.join(root,'production',lang+'.'+other+'.srt'),path.join(outDir,'LVS02-'+lang+'.'+other+'.srt'));
}finally{if(ff&&ff.exitCode===null)ff.kill();await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

