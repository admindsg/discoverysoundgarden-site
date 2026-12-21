function sidewalk(){
 rect(0,299,W,33,'#43344a');
 for(let i=0;i<10;i++){
  const x=i*43;
  rect(x,299,42,18,'#976665');rect(x,304,42,13,'#b78170');
  rect(x,318,42,4,'#77505a');rect(x,318,42,1,'#e09d73')
 }
 for(let i=0;i<370;i++)rect(random(W),300+random(31),random(3)+1,1,random(2)?'#37243e40':'#ffce822e');
 // A bicycle resting against the railing.
 for(const x of [80,108]){
  disk(x,304,10,10,iron);disk(x,304,8,8,'#bd8a72');
  for(let j=0;j<8;j++)stroke(x,304,x+Math.round(8*Math.cos(j*.7854)),304+Math.round(8*Math.sin(j*.7854)),'#88615e')
 }
 for(const [u,v,x,y] of [[80,304,88,291],[88,291,94,304],[94,304,80,304],[88,291,102,291],[102,291,94,304],[108,304,100,285],[100,285,106,285],[88,291,86,287],[83,287,90,287]])stroke(u,v,x,y,iron,2);
 stroke(88,291,102,291,'#ff9452');stroke(94,304,102,291,'#ff9452');disk(94,304,2,2,shade);
 // Curbside hydrant.
 panel(323,293,8,14,'#aa3b37');disk(327,293,5,4,'#cc4932');rect(323,292,7,1,'#f7a05f');rect(320,296,14,3,shade);rect(322,306,11,2,iron);
 for(const x of [130,265]){
  rect(x-2,203,4,103,iron);rect(x-1,208,1,95,'#6b5150');rect(x-4,292,8,15,iron);
  rect(x-6,305,12,3,iron);rect(x-5,203,10,4,iron);
  lamp(x,195,27,'#ffa337b0');panel(x-5,188,10,15,golden);
  rect(x-3,189,6,13,warm);rect(x,188,1,14,'#c47134');rect(x-7,186,14,3,iron);rect(x-4,183,8,3,iron);rect(x-1,180,2,4,iron)
 }
 // Street trees with amber edges, kept clear of the playable bays.
 for(const x of [0,395]){
  const d=x? -1:1;
  stroke(x-3,299,x-3,157,night,7);
  stroke(x,232,x+23*d,167,night,4);
  stroke(x,249,x+11*d,227,night,3);
  for(let j=0;j<16;j++)shrub(x+d*random(32),155+random(47),6+random(9),7+random(8));
  for(let j=0;j<8;j++)shrub(x+d*random(19),expectedY(x,j),7,10)
 }
 function expectedY(x,j){return x?120+j*9:200+j*8}
 for(let t=0;t<16;t++)shrub(random(18)+Math.floor(t/8)*376,288+random(12),10,7,true);
 for(let i=0;i<25;i++){
  const x=random(W),y=304+random(14);rect(x,y,2,1,random(2)?golden:'#7a4f45')
 }
}
function rooftop(){
 for(const [x,y] of [[0,61],[132,55],[263,65],[380,66]]){
  for(let m=0;m<5;m++)shrub(x+random(28)-14,y-3-random(7),8,4+random(6),true);
  for(let j=0;j<3;j++)ivy(x+random(7),y,15+random(58))
 }
 // Iron balcony on the upper right, down to the side of the stoop.
 for(let x=359;x<=390;x+=4)rect(x,137,1,18,iron);
 rect(357,137,35,2,iron);rect(357,154,35,3,iron);
 for(const x of [383,390])rect(x,95,1,82,iron);
 for(let y=98;y<180;y+=5)rect(383,y,8,1,iron);
 // Overhead wire and perched pigeons.
 for(let x=0;x<127;x++)rect(x,18+Math.round(.005*x*(127-x)),1,1,shade);
 for(let x of [34,46]){
  const y=18+Math.round(.005*x*(127-x));disk(x,y-3,4,2,night);rect(x+2,y-7,3,4,night);rect(x+5,y-6,2,1,night);rect(x-6,y-3,4,1,night)
 }
}
function build(){
 sky();
 for(let j=0;j<3;j++)facade(j);
 sidewalk();rooftop();
 // Draw masonry once. The moving layer goes behind the projecting trim.
 openings.forEach(([x,y])=>{
  const c=facades[Math.floor(x/132)];
  pen=walls.getContext('2d');
  surround(x,y,52,56,c);
  rect(x,y,52,56,night);
  pen=trim.getContext('2d');
  rect(x,y,52,3,'#25182ca8');rect(x,y,52,1,night);
  for(const t of [0,1]){
   const edge=t?x+51:x,d=t?-1:1;
   rect(edge,y,1,56,night);rect(edge+d,y,1,56,'#3822398c');
   for(let s=0;s<55;s++){
    const w=Math.round(1+Math.abs(30-s)*.115);
    rect(t?edge-w:edge,y+s,w,1,'#462238');rect(edge+(w-1)*d,y+s,1,1,'#9d4950')
   }
   rect(t?edge-4:edge,y+31,5,2,golden);
   rect(edge+3*d,y+56,1,10,c[4])
  }
  // Glazed transom, central catch, adjacent window boxes.
  rect(x,y+4,52,2,night);rect(x,y+4,52,1,c[2]);rect(x,y,52,4,'#36264470');
  for(let a=13;a<52;a+=13)rect(x+a,y,1,4,night);
  rect(x,y+53,52,3,night);rect(x,y+53,52,1,c[3]);
  rect(x-7,y+56,66,2,c[5]);rect(x-6,y+58,64,2,c[2]);
  panel(x-1,y+60,54,12,c[0]);rect(x-1,y+72,54,1,c[4]);
  for(const u of [x-3,x+54]){
   shrub(u,y+54,6,4,true);ivy(u,y+56,8+random(7))
  }
 });
 pen=city.getContext('2d');pen.imageSmoothingEnabled=false;
}
function paint(now){
 const frozen=still.matches;
 const play=active&&voices.length>0;
 const beat=!frozen&&play?elapsed()*32/parts[0].duration:0;
 pen.drawImage(walls,0,0);
 channels.forEach((c,i)=>{
  const [x,y]=openings[i],playing=play&&c.key.classList.contains('performing');
  if(!frozen||playing!==c.lastPose)portrait(rooms[i],i,playing,frozen?0:now/1000,beat);
  c.lastPose=playing;
  pen.save();pen.beginPath();pen.rect(x,y,52,56);pen.clip();
  pen.drawImage(rooms[i],x,y);
  rect(x,y,52,56,playing?'#ffbb3812':'#44234024');
  pen.restore()
 });
 pen.drawImage(trim,0,0);
 channels.forEach((c,i)=>{
  const [x,y]=openings[i],on=audible(i),hover=c.key.matches(':hover,:focus-visible');
  if(on||hover){
   rect(x-1,y+60,54,12,on?'#1a5845':'#643a37');
   rect(x-2,y+59,56,1,light);
   lamp(x+26,y+28,47,on?'#ffbe411d':'#ffdf5222');
   for(const u of [x-3,x+53]){
    rect(u,y+15,1,32,light);rect(u-1,y+29,3,3,warm)
   }
  }
 });
 if(!frozen){
  for(let i=0;i<7;i++){
   const x=[60,106,153,205,248,330,376][i];
   const y=[6,19,8,14,19,9,13][i];
   if(Math.sin(now*.002+i*3)>.74){rect(x-1,y,3,1,warm);rect(x,y-1,1,3,warm)}
  }
 }
}
window.addEventListener('DOMContentLoaded',()=>{
 build();paint(0);
 setInterval(()=>{if(!document.hidden)paint(performance.now())},80)
});
