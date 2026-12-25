'use strict';
// Camera moves, patch cables and wiring diagrams share one clock. No external assets.
const Entrance=(()=>{
 const tau=2*Math.PI, clamp=n=>Math.min(1,Math.max(0,n));
 const step=(t,a,b)=>{const f=clamp((t-a)/(b-a));return f*f*(3-2*f)};
 const mix=(a,b,t)=>a+(b-a)*t, range=(t,a,b,x,y)=>mix(x,y,step(t,a,b));
 const hall=new Image();hall.src='exchange.png';
 const cream='#fff4c4',amber='#ffc768',mint='#8fe9cc',ice='#78c7d6';
 let ctx,session=null,W,H,portrait,scale,cx,cy;
 function paint(fill,stroke,l=1){
   if(fill){ctx.fillStyle=fill;ctx.fill()}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=l;ctx.stroke()}
 }
 function line(x,y,u,v,c,w=1){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);paint(null,c,w)
 }
 function box(x,y,w,h,fill,stroke,l=1){
   ctx.beginPath();ctx.rect(x,y,w,h);paint(fill,stroke,l)
 }
 function oval(x,y,r,h,fill,stroke,l=1){
   ctx.beginPath();ctx.ellipse(x,y,r,h,0,0,tau);paint(fill,stroke,l)
 }
 function poly(points,fill,stroke,l=1){
   ctx.beginPath();for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
   ctx.closePath();paint(fill,stroke,l)
 }
 function arc(x,y,r,from,len,c,w=1){
   ctx.beginPath();ctx.arc(x,y,r,from,from+len);paint(null,c,w)
 }
 function text(s,x,y,size,color=cream,align='center'){
   ctx.font='500 '+size+'px mono,monospace';ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(s,x,y)
 }
 function grad(x,y,X,Y,...stops){
   const g=ctx.createLinearGradient(x,y,X,Y);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g
 }
 function glow(x,y,r,col){
   let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
   box(x-r,y-r,r*2,r*2,g)
 }
 function layer(alpha,draw){
   if(alpha<=0)return;ctx.save();ctx.globalAlpha*=clamp(alpha);draw();ctx.restore()
 }
 function glint(x,y,r,col=amber){
   glow(x,y,r,col+'60');glow(x,y,r*.34,col+'a0');
   const f=col+'00';
   box(x-r*1.4,y-1,r*2.8,2,grad(x-r*1.4,y,x+r*1.4,y,f,col,cream,col,f));
   oval(x,y,r*.04,r*.04,'#fffee5')
 }
 function brackets(x,y,w,h,l,color,width=2){
   for(const a of [-1,1])for(const b of [-1,1]){
     const u=x+a*w/2,v=y+b*h/2;
     ctx.beginPath();ctx.moveTo(u-l*a,v);ctx.lineTo(u,v);ctx.lineTo(u,v-b*l);paint(null,color,width)
   }
 }

 function backdrop(t,third){
   box(0,0,W,H,grad(0,0,W,H,'#041714','#0b3030','#102f37','#03181e'));
   ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
   glow(0,0,680,third?'#3e908177':'#36a3a870');
   for(let i=-30;i<=30;i++){
     line(i*66,-1050,i*66,1100,'#9fd5ca12');
     line(-1700,i*66,1700,i*66,'#9fd5ca12')
   }
   for(let i=0;i<105;i++){
     let x=(Math.sin(i*323)*1166+25*t),y=(((i*766.29+2000-t*(9+i%15))%1500)-750);
     const f=.9+Math.sin(t*.77+i)*.48;
     oval(x,y,f,f,i%4?'#dafff379':'#ffc675bb')
   }
   ctx.restore()
 }
 function ticks(t,r,c){
   for(let k=0;k<120;k++){
     let a=k*tau/120+t,l=k%10===0?14:k%5===0?8:3;
     line(Math.cos(a)*r,Math.sin(a)*r,Math.cos(a)*(r+l),Math.sin(a)*(r+l),k%5?c+'65':c,k%5?1:1.7)
   }
 }
 // A brass patch field dissolves into the labelled incidence graph.
 function jack(x,y,r,on){
   ctx.save();ctx.translate(x,y);ctx.scale(r/27,r/27);
   oval(2,5,28,28,'#001413');
   oval(0,0,26,26,grad(-22,-22,21,22,'#866332','#fff3b6','#986326','#f8cc79','#6b471e'),'#251e13',1.4);
   oval(0,0,19,19,'#0c2324','#53421e',2);
   oval(-1,-2,13,13,grad(-9,-11,9,12,'#0a1116','#243739','#071a1b'));
   arc(0,0,15,.35,2.1,'#ffd795',1.7);
   if(on){glow(0,0,43,on+'99');oval(0,0,8,8,on);oval(-2,-3,3,3,'#fff9e3')}
   ctx.restore()
 }
 function cord(x,y,X,Y,z,c,f){
   const x1=x+z,x2=X-z,y1=y+z*1.2,y2=Y+z*1.4;
   const at=t=>[(1-t)**3*x+3*t*(1-t)**2*x1+3*t*t*(1-t)*x2+t*t*t*X,(1-t)**3*y+3*t*(1-t)**2*y1+3*t*t*(1-t)*y2+t*t*t*Y];
   for(const [w,col,off] of [[17,'#041515aa',6],[12,'#4c3618',0],[10,c,0],[2,'#fff2beaa',-2]]){
     ctx.beginPath();ctx.moveTo(x,y+off);for(let i=1;i<=48;i++){const [u,v]=at(f*i/48);ctx.lineTo(u,v+off)}
     ctx.lineCap='round';paint(null,col,w)
   }
   return at(f)
 }
 function switchboard(t){
   if(hall.complete&&hall.naturalWidth){
     const s=Math.max(W/hall.width,H/hall.height)*(1+.16*t);
     layer(1-step(t,.62,1.94),()=>ctx.drawImage(hall,.7*(W-hall.width*s),.47*(H-hall.height*s),hall.width*s,hall.height*s))
   }
   const z=.85+.15*step(t,0,1.6)+4*step(t,3.12,4.55);
   ctx.save();ctx.translate(cx,cy);ctx.scale(z*scale,z*scale);ctx.rotate(-.23*(1-step(t,0,1.64)));ctx.translate(0,950*(1-step(t,.22,1.72)));
   box(-290,-257,580,513,grad(-290,-280,310,260,'#d2ab61','#493a20','#c6a350'),'#605332',2);
   box(-281,-248,562,495,grad(-275,-246,275,246,'#365f4f','#142c29','#345850'),'#041c1f',3);
   for(let i=-2;i<=2;i++){
      box(-250,i*78-33,500,66,'#0c2928','#6e805e',1.8);
      for(let j=-3;j<=3;j++)jack(j*75,i*78,24,Math.sin(i*3+j*5+t*4)>.65?amber:null)
   }
   for(const x of [-265,265])for(const y of [-230,230]){oval(x,y,7,7,'#c39d58');line(x-3,y,x+3,y,'#4b3821',1.9)}
   const cables=[[-225,-156,150,-78,87,amber],[225,-156,-75,78,80,mint],[-225,0,0,0,90,amber]];
   cables.forEach(([x,y,X,Y,w,c],i)=>{
     const f=step(t,1.22+.41*i,2.13+.44*i);if(!f)return;
     const [u,v]=cord(x,y,X,Y,w,c,f);jack(x,y,18,c);jack(u,v,17,c);glint(u,v,f<1?66:30,c)
   });
   text('SS    /    CONNECTION MATRIX',0,-209,15,'#ecd39a');text('01      02      03      04      05      06      07',0,225,14,'#d1bc86');
   ctx.restore()
 }
 function unfold(t){
   const f=step(t,4,5.38),a=(1-f)*1.46,z=1+.13*step(t,5,7.5);
   ctx.save();ctx.translate(cx,cy);ctx.scale(scale*z,scale*z);
   ticks(.08*t,275,'#7cdbc0');arc(0,0,284,t*.4,.85,amber,3);arc(0,0,284,3.14+t*.4,.82,mint,3);
   const points=[[-145,-102],[-145,100],[129,-204],[147,-65],[147,65],[129,204]].map(([x,y],i)=>[x*f*Math.cos(a)-y*Math.sin(a),y*f*Math.cos(a)+x*Math.sin(a)]);
   const edges=[[0,2],[0,3],[0,4],[1,3],[1,4],[1,5]];
   edges.forEach(([i,j],h)=>{
     const [x,y]=points[i],[u,v]=points[j],b=step(t,4.3+.21*h,5.2+.21*h);
     const k=t*.94+h*.23,r=k%1;
     line(x,y,mix(x,u,b),mix(y,v,b),'#baffcd3a',8);line(x,y,mix(x,u,b),mix(y,v,b),[amber,mint,ice][h%3],2.5);
     if(b===1)glint(mix(x,u,r),mix(y,v,r),24,mint)
   });
   points.forEach(([x,y],i)=>{
     if(i<2)box(x-58,y-35,116,70,grad(x,y-35,x,y+35,'#327868','#0b3433'),mint,3);
     else oval(x,y,38,38,'#183939',amber,3);
     text(['mp1','mn1','vdd','a','y','vss'][i],x,y+7,23,cream)
   });
   ctx.restore()
 }
 // Final challenge: a top-down circuit floor becomes the split-view verification console.
 function city(t){
   ctx.save();ctx.translate(cx,cy);
   const f=step(t,0,2.88),zoom=.28+f*.81+step(t,2.66,3.46)*1.94;
   ctx.scale(scale*zoom,scale*zoom*(.46+f*.51));ctx.rotate(.81*(1-f));
   for(let j=-10;j<=10;j++)for(let i=-12;i<=12;i++){
     const x=i*122-55,y=j*83-38,a=Math.abs((i*41+j*17)%7);
     const c=i===0&&j===0;
     box(x,y,110,74,c?'#754d29':'#153939','#439389',1.3);
     for(let u=0;u<3;u++){
       const v=x+12+u*31,h=y+15+(u%2)*15;
       box(v,h,23,33,a%3?'#22615c':'#396273',a%2?'#589e90':'#6498b1',1);
       line(v+12,y+4,v+12,h+28,a===4?amber:mint,1.6)
     }
     line(x+6,y+6,x+101,y+6,'#85bfa6',1)
   }
   for(let j=-3;j<=3;j++){
     const x=(t*450+j*290)%860-420;
     line(-1200,j*83+40,1200,j*83+40,'#fcc06d',1.8);
     glint(x,j*83+40,37,amber)
   }
   const r=660-570*step(t,.52,2.36);
   brackets(0,0,r*1.35,r,42,amber,6);
   glow(0,0,162,'#ffbb5b66');
   text('U17',0,9,27,'#fffcca');
   ctx.restore()
 }
 function consoleShot(t){
   const start=step(t,3.13,4.49);
   ctx.save();ctx.translate(cx,cy);ctx.scale(scale*(1.48-.48*start),scale*(1.48-.48*start));
   box(-324,-227,648,456,'#081819','#97b6a5',4);box(-306,-207,612,410,'#102b2e','#375955',2);
   box(-306,-207,612,44,'#234b47');[0,1,2].forEach(i=>oval(-280+i*21,-185,5,5,[amber,mint,ice][i]));text('XPROBE   /   ECO–17',64,-179,17);
   for(let i=0;i<35;i++){
      const y=i*9-150;line(-300,y,300,y,'#25504d',.68)
   }
   for(const side of [-1,1]){
     const x=side*149;
     text(side<0?'REFERENCE':'EXTRACT',x,-119,18,side<0?mint:ice);
     for(let i=0;i<6;i++){
        const y=-84+i*41;
        const to=y+((i===1||i===3)&&side>0?(i===1?82:-82):0),c=side>0&&(i===1||i===3)&&t>5.5?'#ff9870':mint;
        box(x-106,y-9,48,18,'#3a5c4c',c);
        line(x-57,y,x+79,to,c,2.8);
        oval(x+85,to,7,7,'#13433b',amber,2)
     }
   }
   line(0,-148,0,154,'#527a74',2);
   const y=-113+260*step(t,4.04,6.05);
   box(-298,y-56,596,56,grad(0,y-56,0,y,'#66e5bf00','#66e5bf39'));
   line(-298,y,298,y,mint,2);
   text(t<5.95?'READING 18 PIN EDGES':'6 DEVICES    7 NETS    18 EDGES',0,182,19,cream);
   const v=step(t,5.82,6.35);
   layer(v,()=>{
     brackets(142,-2,246,140,23,'#ffc476',4);glint(133,0,65,amber);
     box(-190,-306,380,51,'#352c26',amber,2);text('CHECK PIN IDENTITY',0,-272,23,amber)
   });
   ctx.restore()
 }

 function frame(s,t){
   const {root,canvas,title,rule,description,code,bar,sub,third,duration}=s;
   ctx=s.context;
   if(s.resize){
     s.resize=false;W=root.clientWidth;H=root.clientHeight;
     const d=Math.min(devicePixelRatio||1,2,2100/Math.max(W,H));
     canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);
     ctx.setTransform(d,0,0,d,0,0);ctx.imageSmoothingQuality='medium';portrait=W/H<=1.1;
     scale=Math.min(W*(portrait?.414:.246),H*(portrait?.224:.342))/300;
     cx=W*(portrait?.5:.688);cy=H*(portrait?.556:.481)
   }
   backdrop(t,third);
   if(third){
     if(t<3.47)city(t);
     layer(step(t,2.94,3.42),()=>consoleShot(t));
   }else{
     if(t<4.48)layer(1-step(t,3.95,4.44),()=>switchboard(t));
     layer(step(t,3.95,4.48),()=>unfold(t))
   }
   const change=third?3.16:4.16,phase=t>=change?1:0;
   const wipe=1-step(Math.abs(t-change),.01,.38);
   const fadeText=step(t,third?.66:.2,third?1.42:.97)*(1-step(t,change-.7,change-.1))+step(t,change+.12,change+.78);
   if(portrait){
     box(0,0,W,H,grad(0,0,0,H,'#051816c9','#051816b3','#04181e00','#04181e18','#04181eae'))
   }else{
     box(0,0,W,H,grad(0,0,W*.66,0,'#041719ee','#061b1baf','#001b1e00'));
     box(0,0,W,H,grad(0,0,0,H,'#00191665','#00191600','#00191600','#031819ae'))
   }
   if(wipe>0)layer(wipe*.79,()=>box(0,0,W,H,third?'#d7fff5':'#fff3ca'));
   if(s.phase!==phase){
     const words=third?[
       ['03  /  03    ·    XPROBE',T('Night shift','夜班交接'),T('One cell passed every count. It still failed LVS.','所有计数都吻合，连接却不一致。')],
       ['U17    /    AND2 · X1',T('Trace the fault','追踪错接'),T('Match the internal nets. Check all eighteen pins.','绑定内部网络，逐一比对十八个引脚。')]
     ]:[
       ['01  /  03    ·    SWITCHBOARD',T('Patch bay','接线工坊'),T('Trace each cord from its socket to a shared net.','从每个端子出发，追踪到共用网络。')],
       ['INV    /    X1    ·    01',T('Build the graph','从端子到图'),T('Two devices. Four nets. Six pin connections.','两个器件，四个网络，六条引脚连接。')]
     ];
     rule.textContent=words[phase][0];title.textContent=words[phase][1];description.textContent=words[phase][2];
     code.textContent=third?(phase?'ECO–17    /    PIN AUDIT':'LVS 02    /    LAB 03'):(phase?'INV    /    REFERENCE':'LVS 02    /    LAB 01');
     s.phase=phase
   }
   s.copy.style.opacity=fadeText;s.copy.style.transform='translateY('+(-50+(1-fadeText)*16)+'%)';
   bar.style.transform='scaleX('+clamp(t/duration)+')';
   sub.hidden=coach.ended;
   root.style.opacity=1-step(t,duration-.6,duration);
 }
 // The outro, first lab and final inspection all run on visible time. The user's
 // motion preference only turns off decorative loops once a shot has landed.
 function closing(s,t){
   const {art,disc,lens,machine,copy,sub}=s;
   const open=step(t,0,1.76),pan=step(t,1.67,3.18);
   const slim=art.clientWidth<art.clientHeight*1.12;
   art.style.transform='scale('+(1+.62*(1-open))+')';
   s.instrument.style.transform='translate('+(pan*(slim?62:35))+'px,'+(pan*(slim?104:0))+'px) scale('+(1+pan*(slim?.17:0))+')';
   art.style.filter='brightness('+(.55+.45*open)+')';
   disc.style.transform='translateX('+(-450*(1-step(t,0,1.49)))+'px)';
   machine.style.transform='translateY('+(-135*(1-step(t,.78,2.16)))+'px)';
   const lock=step(t,1.54,2.24);
   lens.style.transform='scale('+(3-2*lock)+')';lens.style.opacity=lock;
   copy.style.opacity=step(t,1.72,2.48);
   copy.inert=t<2.35;
   for(let i=0;i<copy.children.length;i++){
      const x=step(t,1.98+i*.13,2.59+i*.13);
      const child=copy.children[i];
      child.style.opacity=x;child.style.transform='translate('+(x-1)*25+'px,'+(1-x)*9+'px)';
      child.style.visibility=x===0?'hidden':'visible';
   }
   s.bar.style.transform='scaleX('+clamp(t/s.duration)+')';
   sub.hidden=coach.ended||t>=s.duration&&coach.paused&&!s.hold;
 }
 function controls(s){
   const {pause,skip,root}=s;
   const done=s.end&&s.time>=s.duration;
   const state=done?'idle':s.paused?'paused':'intro';
   const needsTap=!s.silent&&!s.hold&&coach.paused&&!coach.ended&&coach.currentTime<.05&&s.time>.28;
   if(s.tap!==needsTap||s.muted!==muted){
     s.muted=muted;s.tap=needsTap;
     const hint=needsTap?T('Play voice','播放配音'):muted?T('Unmute','开启声音'):T('Mute','静音');
     s.sound.title=hint;s.sound.setAttribute('aria-label',hint);
     s.sound.innerHTML=I(needsTap?'play':muted?'mute':'sound',16)+(needsTap?'<span>'+hint+'</span>':'');
     s.sound.classList.toggle('blocked',needsTap)
   }
   if(s.end){
     const hide=s.silent||coach.ended||done&&coach.paused&&!s.hold;
     if(hide!==s.sub.hidden)s.sub.hidden=hide;
   }
   const stamp=[state,s.paused,reduce.matches,coach.ended,needsTap,s.silent].join('/');
   if(s.stamp===stamp)return;
   s.stamp=stamp;root.dataset.stage=state;
   const label=done?T('Replay intro','重播入场'):T('Skip intro','跳过入场');
   skip.innerHTML=I(done?'undo':'arr',16)+'<span>'+label+'</span>';
   skip.setAttribute('aria-label',label);
   pause.innerHTML=I(s.paused?'play':'pause',16);
   pause.title=s.paused?T('Resume animation','继续动画'):T('Pause animation','暂停动画');
   pause.setAttribute('aria-label',pause.title);
   pause.hidden=done&&reduce.matches&&(s.silent||coach.ended||needsTap);
   root.classList.toggle('still',s.paused||document.hidden||done&&reduce.matches)
 }
 function hold(s){
   const frozen=document.hidden||s.paused;
   s.last=null;
   s.root.classList.toggle('still',frozen||s.end&&s.time>=s.duration&&reduce.matches);
   if(frozen){
      if(s.voiced&&!coach.paused&&!coach.ended){s.hold=true;coach.pause()}
   }else if(s.hold){
      s.hold=false;
      if(!coach.ended)coach.play().catch(()=>{s.tap=null})
   }
   controls(s)
 }
 function finish(){
   const s=session;if(!s)return;
   cancelAnimationFrame(s.raf);s.observer.disconnect();
   session=null;
   for(const elem of s.locked)elem.inert=false;
   if(s.end)return;
   s.root.remove();
   if(s.hold&&!coach.ended&&!document.hidden)coach.play().catch(()=>{});
   if(s.focus?.isConnected&&!s.focus.closest('[hidden]'))s.focus.focus({preventScroll:true})
 }
 function loop(s,now){
   if(session!==s)return;
   if(document.hidden||!s.root.isConnected||!s.root.clientWidth||!s.root.clientHeight){
     s.last=null;
   }else{
     if(!s.voiced&&!s.paused){s.voiced=true;talk(s.key)}
     if(!s.paused&&s.last!=null&&s.time<s.duration)s.time+=Math.max(0,Math.min(180,now-s.last))/1000;
     s.last=now;
     if(s.time>=s.duration&&!s.end){finish();return}
     if(s.resize||s.time!==s.frameTime){
       if(s.end){s.time=Math.min(s.duration,s.time);s.resize=false;closing(s,s.time)}
       else frame(s,s.time);
       s.frameTime=s.time;
     }
     controls(s)
   }
   s.raf=requestAnimationFrame(time=>{
     if(session!==s)return;
     try{loop(s,time)}catch(error){finish();throw error}
   })
 }
 function start(number,instant=false){
   if(session)return;
   const end=number===0,third=number===3;
   const root=end?$('end'):document.createElement('section');
   if(!end){
     root.className='flyover '+(third?'fabIntro':'labIntro');
     root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-label',T('Lab intro','实验室入场动画'));
     root.innerHTML='<canvas aria-hidden="true"></canvas><div class="foCopy"><em></em><strong></strong><p></p></div><div class="foSub"></div><div class="foMark"></div>';
     $('player').append(root)
   }
   root.insertAdjacentHTML('beforeend','<div class="foHud">'+(end?'':'<strong>Silicon Studio</strong>')+
      '<button class="foSound"></button><button class="foPause"></button><button class="foSkip"></button></div><div class="foProgress"><i></i></div>');
   const find=q=>root.querySelector(q),canvas=find('canvas');
   const context=canvas?.getContext('2d',{alpha:false});
   const key=end?'gate':third?'fabopen':'first';
   if(!end&&!context){root.remove();talk(key);return}
   const duration=end?3.38:third?8.55:7.38;
   const s=session={root,canvas,context,third,end,key,resize:true,phase:-1,duration,
      silent:end&&instant,time:end&&instant?duration:0,last:null,paused:false,voiced:end&&instant,hold:false,
      copy:find(end?'.after':'.foCopy'),title:find('.foCopy strong'),rule:find('em'),description:find('p'),
      code:find('.foMark'),sub:find(end?'.entranceCC':'.foSub'),bar:find('.foProgress i'),
      sound:find('.foSound'),pause:find('.foPause'),skip:find('.foSkip'),
      locked:[],focus:third?document.querySelector('[data-f="locate"]'):$('reel')};
   if(end){
     for(const el of root.parentElement.children){
       if(el!==root&&!el.inert&&!el.matches('dialog')){el.inert=true;s.locked.push(el)}
     }
     Object.assign(s,{art:find('.machineview'),instrument:find('.schematicScope'),disc:find('.disc'),machine:find('.machine'),lens:find('.lensFocus')});
   }else{
     for(let child=root;child!==document.body;child=child.parentElement){
       for(const el of child.parentElement.children){
         if(el!==child&&!el.inert&&!el.matches('script,audio')){el.inert=true;s.locked.push(el)}
       }
     }
     root.tabIndex=-1;root.focus({preventScroll:true})
   }
   s.sub.textContent=end&&instant?'':caption(lines[key]);
   s.skip.onclick=()=>{
     if(!s.end){finish();return}
     if(s.time>=s.duration){
        s.time=0;s.voiced=true;s.silent=false;s.hold=false;s.sub.textContent=caption(lines[key]);talk(key);
     }else s.time=s.duration;
     s.paused=false;hold(s);closing(s,s.time);controls(s)
   };
   s.pause.onclick=()=>{s.paused=!s.paused;hold(s)};
   s.sound.onclick=()=>{
     if(s.tap){
       if(muted)silence();
       s.paused=false;s.hold=false;s.last=null;s.sub.textContent=caption(lines[key]);talk(key)
     }else silence();
     if(third)document.querySelector('[data-f="mute"]').innerHTML=I(muted?'mute':'sound');
     controls(s)
   };
   s.observer=new ResizeObserver(()=>s.resize=true);s.observer.observe(root);
   loop(s,performance.now());
 }
 document.addEventListener('visibilitychange',()=>{if(session)hold(session)});
 document.addEventListener('keydown',e=>{
    if(!session||$('overlay').open)return;
    if(e.key==='Escape'&&(!session.end||session.time<session.duration)){
      e.preventDefault();e.stopImmediatePropagation();session.skip.click()
    }else if(e.code==='Space'&&!session.pause.hidden&&!e.target.closest('button,textarea,input,summary')&&!$('overlay').open){
      e.preventDefault();e.stopImmediatePropagation();session.pause.click()
    }
 },true);
 return {start,finish,get active(){return !!session}}
})();
