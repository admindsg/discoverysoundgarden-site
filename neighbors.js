// Original 52 x 56 pixel portraits. Each resident has an idle and a musical pose.
const neighbors=[
 ['Dev','Noodles at the counter','Drums'],
 ['June','Reading a paperback','Electric bass'],
 ['Lou','Petting a tabby','Electric piano'],
 ['Kit','Sipping tea','Acoustic guitar'],
 ['Sol','Tending the window garden','Singing'],
 ['Mina','Painting a small canvas','Flute']
];
const palettes=[
 ['#af5a3b','#e2955a','#432338','#de6150','#893344'],
 ['#9d4d36','#cb7647','#302038','#629c93','#236069'],
 ['#ba7451','#f4bb85','#aca5a0','#447cac','#274366'],
 ['#c76c49','#ffbc7a','#7d3431','#d08433','#983e34'],
 ['#7b382c','#b9643e','#321d32','#a96ca4','#692f65'],
 ['#d58460','#ffce95','#29263a','#50867a','#1b5355']
];
const still=matchMedia('(prefers-reduced-motion: reduce)');
function portrait(canvas,i,playing,time,beat){
 const ctx=canvas.getContext('2d'),[shadow,skin,hair,shirt,dark]=palettes[i];
 const ink='#241a2a',ivory='#fff0c5',gold='#ffbf52',wood='#793a30',red='#d85638',green='#34705b';
 const r=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
 function box(x,y,w,h,c,b=ink){r(x-1,y-1,w+2,h+2,b);r(x,y,w,h,c)}
 function oval(x,y,a,b,c){
  for(let k=-b;k<=b;k++){const w=Math.round(a*Math.sqrt(1-k*k/(b+.35)**2));r(x-w,y+k,2*w+1,1,c)}
 }
 function ball(x,y,a,b,c){oval(x,y,a+1,b+1,ink);oval(x,y,a,b,c)}
 function line(x,y,z,t,w,c){
  let d=Math.max(1,Math.abs(z-x),Math.abs(t-y));
  for(let a=0;a<=d;a++)r(x+(z-x)*a/d,y+(t-y)*a/d,w,w,c)
 }
 const f=playing?beat:time*.48+i*.31;
 const cycle=(freq=1,shift=0)=>Math.sin((f*freq+shift)*Math.PI*2);
 const tap=playing?Math.round(2*cycle()):Math.round(.9*cycle());
 const move=Math.round(2*cycle(.5));
 const wave=Math.round(3*cycle(.25));
 const blink=!still.matches&&(time+i*.79)%4.8<.17;
 // Lamplight, plaster, books, curtains and cabinetry.
 r(0,0,52,56,playing?'#ffc663':'#d48b56');
 r(0,0,52,4,'#94503c');r(0,4,52,1,gold);
 r(4,6,44,36,playing?'#ffda84':['#de9260','#ecab6b','#d4a589','#e6ae72','#e7985b','#e5b488'][i]);
 if(i===1||i===2||i===3){
 r(37,7,14,24,wood);
 for(let j=0;j<2;j++){
  for(let k=0;k<5;k++){
   const h=5+(k+i+j)%4;
   r(38+k*3,17+j*10-h,2,h,[green,red,gold,'#514259',ivory][(k+i+j)%5]);
   r(38+k*3,15+j*10,2,1,'#f1bc75');
  }r(36,17+j*10,16,2,ink)
 }
 }else if(i===0){
  box(35,8,12,14,wood);oval(41,15,5,5,ink);oval(41,15,2,2,gold);r(40,15,2,1,red);
  r(35,26,12,2,wood);r(39,24,5,2,ivory)
 }else if(i===4){
  line(42,0,37,13,1,wood);line(42,0,47,13,1,wood);box(37,13,10,4,red);
  for(let k=0;k<3;k++)for(let m=0;m<4-k;m++)oval(36+k*4,11+m*4,2,2,m%2?green:'#82a44c')
 }else{
  box(35,7,12,17,ivory);r(36,8,10,14,'#4f6584');oval(42,13,2,2,gold);
  for(let k=0;k<4;k++)r(36+k*2,16+k%3,2,6-k%3,ink)
 }
 if(i===0||i===1||i===5){
  r(10,0,1,11,ink);r(6,10,9,2,wood);r(5,12,11,3,red);r(4,15,13,1,wood);r(6,16,9,1,ivory);r(9,17,3,2,ivory)
 }else{
  box(5,7,9,17,ivory);r(6,8,7,14,i===3?'#509286':'#bb5031');oval(9,13,2,3,gold);r(7,19,5,1,ivory)
 }
 for(let k=0;k<2;k++){
  const x=k?51:0;
  for(let j=0;j<56;j++){
   let w=Math.floor(2+Math.abs(j-30)/5);
   r(k?52-w:x,j,w,1,dark);r(k?53-w:x+w-2,j,1,1,shirt)
  }
 }
 r(0,47,52,9,'#8b4636');r(0,47,52,1,gold);
 const x=25+(playing?Math.round(cycle(.5)):0),y=21+tap;
 const close=playing&&[1,3,4,5].includes(i)&&cycle(.25)>.05;
 // Shoulder line, shaded sleeves and neck.
 ball(25,46,15,14,dark);oval(25,46,12,13,shirt);
 r(19,39,2,15,dark);r(31,39,2,15,dark);
 if(i===0||i===2)for(let j=0;j<3;j++)r(15,42+j*5,20,1,i?ivory:'#ffb149');
 box(22,29,7,7,shadow);r(23,35,5,2,skin);
 if(i===3||i===5)oval(x,y+2,12,14,hair);
 if(i===1||i===4){
  for(let j=0;j<9;j++)ball(x+Math.round(10*Math.cos(j*.7)),y-4+Math.round(9*Math.sin(j*.7)),5,5,hair);
  if(i===4){ball(x+4,y-13,7,6,hair);r(x-3,y-10,12,2,gold)}
 }
 ball(x,y,10,11,shadow);
 oval(x+1,y,9,10,skin);r(x-11,y+2,3,4,shadow);
 if(i===0||i===2||i===3||i===5){
  ball(x,y-6,10,6,hair);r(x-10,y-6,3,8,hair);r(x+8,y-5,3,6,hair);
  for(let j=0;j<4;j++)r(x-8+4*j,y-4,4,1+(j+i)%3,hair);
 }
 if(i===0){
  oval(x,y-9,11,5,'#255c56');box(x-11,y-9,22,4,'#429386');r(x-9,y-9,15,1,'#88cab2');r(x+4,y-8,4,3,gold);
  r(x-8,y+6,3,3,hair);r(x+6,y+6,3,3,hair);r(x-5,y+9,11,2,hair)
 }
 if(i===1){r(x-9,y-9,19,3,red);r(x-8,y-8,14,1,gold);r(x+6,y-12,5,4,red);r(x+10,y-13,3,3,red)}
 if(i===2){
  r(x-8,y-9,12,2,ivory);r(x-10,y-7,5,1,ivory);r(x-6,y+6,13,2,hair);r(x-3,y+5,6,1,hair);r(x-3,y+9,7,2,hair)
 }
 if(i===3){oval(x-9,y+5,3,8,hair);r(x-10,y-6,2,14,'#be5832');r(x+6,y-8,4,2,gold)}
 if(i===4){r(x-9,y-7,18,2,'#efb449');r(x-10,y-6,20,1,red)}
 if(i===5){r(x-9,y-6,19,4,hair);r(x-6,y-9,8,1,'#50516b');r(x+5,y-6,5,2,red)}
 for(const dx of [-5,4]){
  const a=x+dx;
  r(a-1,y-2,4,1,hair);
  if(blink||close)r(a-1,y+2,4,1,ink);
  else{r(a,y,2,4,ink);r(a,y,1,1,ivory)}
  r(a-1,y+4,4,1,shadow);
  if(i===1||i===2){
   r(a-3,y-2,7,1,ink);r(a-3,y-1,1,5,ink);r(a+3,y-1,1,5,ink);r(a-2,y+4,5,1,ink);r(x-2,y,4,1,ink)
  }
 }
 if(i===1||i===4||i===5){r(x-10,y+5,2,3,gold);r(x+10,y+5,2,3,gold)}
 r(x,y+3,1,2,shadow);
 if(i===4&&playing){oval(x+1,y+7,2,cycle(1)>.2?2:1,ink);r(x,y+6,3,1,ivory)}
 else{r(x-1,y+7,4,1,ink);if(i!==5)r(x+3,y+6,1,1,ink)}
 function arm(side,u,v){
  const a=side?36:13;
  line(a-2,38,u-2,v-2,6,ink);line(a-1,39,u-1,v-1,4,shirt);
  ball(u,v,2,2,skin);r(u-1,v-1,2,1,'#ffce90')
 }
 if(!playing){
  if(i===0){
   // Chopsticks and a steaming bowl.
   ball(23,46,10,6,'#b74930');oval(23,43,11,3,ivory);oval(23,43,9,2,'#df933b');
   const t=35+wave;
   for(let k=0;k<3;k++)line(22+k*2,t,23+k*2,43,1,'#fff5b2');
   line(23,t,42,t-6,1,ink);line(23,t+1,42,t-3,1,wood);
   arm(1,38,t-3);arm(0,15,47)
  }
  if(i===1){
   for(const side of [0,1]){
    const u=side?26:10;
    box(u,38+move,14,13,side?'#377c75':'#245158');r(u,38+move,14,2,ivory);r(u+2,43+move,8,1,gold);arm(side,side?39:11,46+move)
   }
   r(24,40+move,2,12,'#103439')
  }
  if(i===2){
   oval(27,50,14,6,'#d77732');line(37,49,44,40+wave,3,wood);
   const t=42+Math.round(cycle(.25));
   for(let u of [13,23]){r(u,t-7,4,6,wood);r(u+1,t-5,2,3,'#f19860')}
   ball(20,t,7,5,'#eb923c');r(18,t-4,2,3,wood);r(21,t-4,2,3,wood);r(15,t,3,1,ink);r(22,t,3,1,ink);r(19,t+2,2,1,ivory);
   arm(1,27+wave,40);arm(0,14,49)
  }
  if(i===3){
   const t=38+Math.round(5*cycle(.25));
   box(29,t,6,5,ivory);r(30,t+1,4,3,dark);box(19,t-2,11,10,'#65b5a3');r(19,t-2,11,2,ivory);
   for(let j=0;j<3;j++)r(20+3*j+move,t-6-j%2*3,1,3,ivory);
   arm(1,34,t+3);arm(0,19,t+4)
  }
  if(i===4){
   box(8,46,11,7,'#b24930');r(7,45,13,2,'#ed8b4c');
   for(let j=0;j<4;j++){line(13,45,6+j*5,36+j%2*4,1,green);oval(6+j*5,36+j%2*4,3,2,j%2?'#496c3e':'#91a440')}
   line(30,44,20,36+move,3,'#2c7772');box(29,39,11,9,'#45988b');r(31,40,8,1,ivory);r(19,39+(Math.floor(time*8)%5),1,2,'#bafaff');arm(1,40,42)
  }
  if(i===5){
   box(6,34,18,18,ivory);r(8,36,14,9,'#78b9c1');oval(12,39,2,2,gold);r(8,45,14,5,green);r(17,41,4,8,'#355965');
   line(15+wave,41+move,35,37,1,wood);r(15+wave,41+move,3,2,red);arm(1,32,38)
  }
 }else{
  if(i===0){
   for(let j=0;j<2;j++){
    const u=j?34:16,v=37+(j?tap:-tap)*2;
    box(u-6,46,12,7,red);r(u-6,46,12,2,ivory);r(u-3,48,1,4,gold);
    line(u,v,j?24:25,v+3+(j?tap:-tap)*2,2,wood);line(u,v,j?24:25,v+3+(j?tap:-tap)*2,1,ivory);arm(j,u,v)
   }
   r(5,36,1,17,ink);oval(6,36+move,6,1,gold)
  }
  if(i===1||i===3){
   const color=i===1?'#2c908c':'#ee9736';
   ball(15,46,9,8,color);ball(23,43,6,6,color);r(14,41,9,10,color);
   line(21,44,45,31,4,ink);line(21,45,45,32,2,wood);
   if(i===3)ball(20,45,3,3,wood);else box(17,43,6,4,ivory);
   line(14,47,46,31,1,ivory);line(14,49,46,33,1,gold);
   box(43,29,6,4,color);r(44,27,1,2,ivory);r(47,27,1,2,ivory);
   arm(1,36+wave,39-Math.round(wave/2));arm(0,15,44+Math.round(cycle(2)*3))
  }
  if(i===2){
   box(4,44,44,9,ivory);for(let j=1;j<11;j++){r(4+4*j,44,1,9,ink);if(j%7!==3&&j%7!==0)r(3+4*j,44,3,5,ink)}
   arm(0,15+wave,42+tap);arm(1,34+move,42-tap)
  }
  if(i===4){
   line(28,36,19,49,3,ink);ball(29,36,3,4,'#87818d');r(28,33,3,2,ivory);r(26,37,7,1,ink);
   arm(0,23,44);arm(1,41,36+wave)
  }
  if(i===5){
   line(x+1,y+8,49,y+10,3,ink);line(x+1,y+8,49,y+10,2,'#c1d8df');
   for(let n=0;n<6;n++)r(30+3*n,y+8+Math.floor(n/3),1,1,ink);
   arm(0,29,y+10+Math.round(cycle(2)));arm(1,43,y+12+Math.round(cycle(2,.5)))
  }
  for(let j=0;j<2;j++){
   const u=j?44:6,v=25-(Math.floor(beat*5+j*9)%19);
   r(u,v-4,1,5,ivory);r(u,v-4,3,1,ivory);r(u-2,v,3,2,ivory)
  }
 }
 r(0,54,52,2,wood);r(0,53,52,1,gold)
}
