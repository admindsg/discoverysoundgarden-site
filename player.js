const $=s=>document.querySelector(s);

const setPressed=(el,value)=>el.setAttribute('aria-pressed',!!value);
let ctx,ready,parts,active=false,offset=0,since=0,solo=-1,frame,revision=0,voices=[];
const label=$('.trackName');label.textContent=song.title;
const channels=tracks.map((name,i)=>{
 const [x,y]=openings[i],style='left:'+100*x/396+'%;top:'+100*y/332+'%';
 const g=document.createElement('div');

 g.innerHTML='<button class="window" style="'+style+'"><span class="tip">'+name+'</span></button>';
 const key=g.firstChild;
 key.setAttribute('aria-label',name+' by '+neighbors[i][0]);
 key.title=neighbors[i][0]+' / '+neighbors[i][1];
 $('#windows').append(g);
 const row=document.createElement('div');row.className='channel';
 row.innerHTML='<button>'+name+'</button><input type="range" min="0" max="100" value="80" aria-label="'+name+' volume"><button class="solo" aria-label="Solo '+name+'">Solo</button>';
 $('#channels').append(row);
 const [toggle,slider,alone]=row.children;
 const c={name,key,toggle,slider,alone,on:false};
 key.onclick=toggle.onclick=()=>{
  if(solo!==-1){solo=-1;c.on=true}else c.on=!c.on;
  if(c.on&&+slider.value===0)slider.value=80;
  if(!channels.some(v=>v.on))stop(true);
  else if(c.on&&!active)start();
  draw();
 };
 slider.oninput=()=>{if(+slider.value&&!c.on){c.on=true;if(!active)start()}draw()};
 alone.onclick=()=>{
  solo=solo===i?-1:i;
  if(solo!==-1&&+slider.value===0)slider.value=80;
  if(solo===-1&&!channels.some(v=>v.on))stop(true);
  else if(!active)start();
  draw()
 };
 return c
});
function audible(i){return solo===-1?channels[i].on:solo===i}
function draw(){
 let total=0;
 channels.forEach((c,i)=>{
  const on=audible(i);total+=+on;
  setPressed(c.key,on);setPressed(c.toggle,c.on);setPressed(c.alone,solo===i);
  c.key.classList.toggle('performing',on && active && +c.slider.value>0);
  if(voices[i])voices[i].gain.gain.setTargetAtTime(on?c.slider.value/100:0,ctx.currentTime,.026);
 });

 $('#count').textContent=total+' of 6';
 $('#play span').textContent=$('#transport').textContent=active?'Pause':total?'Play':'Play all';
 $('#play path').setAttribute('d',active?'M5 3h5v18H5zm9 0h5v18h-5z':'M5 3 21 12 5 21Z');
 $('#reset').disabled=!total&&!active&&channels.every(c=>+c.slider.value===80);
}
function elapsed(){return (offset+Math.max(0,ctx.currentTime-since))%parts[0].duration}
function progress(){
 if(!active)return;
 $('.meter i').style.transform='scaleX('+elapsed()/parts[0].duration+')';
 frame=requestAnimationFrame(progress);
}
async function start(){
 if(active)return;
 const token=++revision;active=true;draw();
 try{
  $('#status').textContent='';
  if(!ctx){
   ctx=new AudioContext();
   const comp=ctx.createDynamicsCompressor();comp.threshold.value=-10;comp.ratio.value=4;
   comp.connect(ctx.destination);ctx.bus=comp;
  }
  const resume=ctx.resume();
  if(!ready)$('#status').textContent='Loading music…';
  ready??=makeParts(ctx);
  const [buffers]=await Promise.all([ready,resume]);
  if(token!==revision)return;
  $('#status').textContent='';parts=buffers;since=ctx.currentTime+.045;
  voices=parts.map((buffer,i)=>{
   const source=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner();
   source.buffer=buffer;source.loop=true;gain.gain.value=0;
   pan.pan.value=[0,0,-.23,.36,-.12,.08][i];
   source.connect(gain).connect(pan).connect(ctx.bus);
   source.start(since,offset);return {source,gain}
  });
  draw();progress()
 }catch(e){
  if(token!==revision)return;
  ready=null;stop(true);$('#status').textContent='Audio unavailable. Open the page in a browser and try again.';
 }
}
function stop(reset=false){
 revision++;cancelAnimationFrame(frame);
 if(voices.length){
  offset=elapsed();
  voices.forEach(({source,gain})=>{gain.gain.setTargetAtTime(0,ctx.currentTime,.009);source.stop(ctx.currentTime+.06)});
  voices=[];
 }
 active=false;$('#status').textContent='';
 if(reset){offset=0;$('.meter i').style.transform='scaleX(0)'}
 draw();
}
$('#play').onclick=$('#transport').onclick=()=>{
 if(active)return stop();
 if(!channels.some(c=>c.on)&&solo===-1)channels.forEach(c=>c.on=true);
 if(!channels.some((c,i)=>audible(i)&&+c.slider.value>0))channels.forEach(c=>c.slider.value=80);
 start()
};
$('#reset').onclick=()=>{solo=-1;channels.forEach(c=>{c.on=false;c.slider.value=80});stop(true)};
$('#shuffle').onclick=()=>{
 solo=-1;
 const pick=Math.floor(Math.random()*4)+2;
 channels.forEach((c,i)=>{c.on=i===pick||i===0||Math.random()<.55;c.slider.value=55+Math.round(Math.random()*40)});
 if(!active)start();draw()
};
$('#mixer').onclick=()=>$('#panel').showModal();
$('#about').onclick=()=>$('#choir').showModal();
document.querySelectorAll('.close,#done').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)stop()});
window.addEventListener('pagehide',()=>{if(active)stop()});
draw();


