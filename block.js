// Brownstone row. All architecture, interiors and residents share one pixel grid.
const openings=[[67,184],[15,94],[146,184],[279,94],[198,94],[331,184]];
const city=document.querySelector('.street'),W=396,H=332;
function layer(w=W,h=H){
 const el=document.createElement('canvas');el.width=w;el.height=h;
 el.getContext('2d').imageSmoothingEnabled=false;return el
}
const walls=layer(),trim=layer(),rooms=neighbors.map(()=>layer(52,56));
let pen=walls.getContext('2d'),seed=617;
const random=n=>Math.floor(((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)*n);
const night='#201d32',iron='#191b2f',stone='#bc704c',light='#ffcd77',golden='#fa9e45',warm='#ffeda8',shade='#372639';
const moss=['#142e32','#1d4540','#2d6648','#50804c','#8f9b4b','#c4b653'];
const facades=[
 ['#462638','#743640','#994539','#b6593d','#d17b4c','#eb9d60'],
 ['#202c39','#29404a','#34565a','#3c6a65','#538577','#8fa679'],
 ['#402439','#683138','#8a3c3e','#a84b44','#c5614b','#e28b59']
];
function rect(x,y,w,h,c){pen.fillStyle=c;pen.fillRect(Math.round(x),Math.round(y),w,h)}
function stroke(x,y,a,b,c,w=1){
 const d=Math.max(1,Math.abs(a-x),Math.abs(b-y));
 for(let j=0;j<=d;j++)rect(x+(a-x)*j/d,y+(b-y)*j/d,w,w,c)
}
function disk(x,y,a,b,c){
 for(let j=-b;j<=b;j++){
  const l=Math.floor(Math.sqrt(1-(j/(b+.24))**2)*(a+.4));rect(x-l,y+j,l*2+1,1,c)
 }
}
function panel(x,y,w,h,c,d=night){rect(x-1,y-1,w+2,h+2,d);rect(x,y,w,h,c)}
function lamp(x,y,r,color){
 const grad=pen.createRadialGradient(x,y,0,x,y,r);
 grad.addColorStop(0,color);grad.addColorStop(1,'#ff8a3600');rect(x-r,y-r,r*2,r*2,grad)
}
function shrub(x,y,a,b,flowers=false){
 disk(x,y,a,b,moss[0]);
 for(let i=0;i<a*b*.54;i++){
  const u=random(2*a)-a,v=random(2*b)-b;
  if(u*u/a/a+v*v/b/b>1.06)continue;
  const k=Math.min(4,Math.max(0,Math.floor(1.4-v/b*1.9)+random(2)));
  rect(x+u,y+v,3,2,moss[k]);rect(x+u+1,y+v-1,2,1,moss[k+1]);
  if(flowers&&random(10)===0){rect(x+u,y+v,2,2,random(2)?'#f5925c':light);rect(x+u,y+v,1,1,warm)}
 }
}
function ivy(x,y,n){
 for(let s=0;s<n;s++){
  const k=x+Math.round(Math.sin(s/6)*2);
  rect(k,y+s,1,1,moss[2]);
  if(!(s%3)){const d=random(2)?1:-1;rect(k+d,y+s,3,3,moss[0]);rect(k+d*2,y+s,3,2,moss[2+random(3)])}
 }
}
function sky(){
 const colors=['#434069','#605079','#82577c','#ad6178','#d77470','#ed8d6a','#f8a76d','#ffbf79'];
 for(let y=0;y<78;y++){
  const k=Math.min(7,Math.floor(y/8));rect(0,y,W,1,colors[k]);
  if(k<7&&y%8>4)for(let x=y%2;x<W;x+=3)rect(x,y,1,1,colors[k+1])
 }
 for(let i=0;i<57;i++){
  const x=random(W),y=random(36);rect(x,y,1,1,'#fbdba9');if(i%11===0){rect(x-1,y,3,1,warm);rect(x,y-1,1,3,warm)}
 }
 for(const [x,y] of [[17,26],[114,18],[235,30],[339,28],[76,39]]){
  for(let i=0;i<14;i++)rect(x+random(57)-25,y+random(6),random(27)+3,1+random(2),'#f5a18788')
 }
 lamp(288,21,23,'#ffcc7199');disk(288,21,12,12,'#ffdb88');disk(288,20,11,11,'#fff2bb');
 rect(282,15,3,2,'#ffe49d');rect(291,22,4,3,'#ffe49d');
 for(let j=0;j<2;j++){
  for(let x=-3;x<W;){
   const w=5+random(13),y=(j?45:33)+random(21);
   const c=j?'#473754':'#84506a';
   rect(x,y,w,70,c);rect(x+2,y-3,random(w-1),4,c);
   for(let u=x+1;u<x+w-1;u+=3)for(let t=y+2;t<70;t+=4)if(random(4)===1)rect(u,t,1,2,random(3)?'#f59b66':'#ffd786');
   x+=w+1
  }
 }
 const col='#3a3352';
 rect(183,37,19,28,col);rect(186,29,13,14,col);rect(188,23,9,13,col);rect(191,17,3,12,col);rect(192,6,1,16,col);
 rect(192,6,1,1,light);
 for(let j=0;j<4;j++)rect(189+2*j,26,1,8,j===1?warm:golden);
 for(let j=0;j<5;j++)rect(186+j*3,39,1,14,j%2?'#d98369':'#945a6d');
 // Rooftop water tank and crossed steel braces.
 for(const u of [0,19]){rect(79+u,42,2,25,iron);stroke(79+u,45,98-u,61,iron)}
 panel(77,23,24,22,'#663a40');
 for(let j=0;j<8;j++)rect(78+j*3,23,2,21,j<3?'#a45a47':'#4e3240');
 for(const y of [24,30,38,44])rect(76,y,26,2,night);
 for(let j=0;j<8;j++)rect(88-j*2,15+j,j*4+2,1,iron);
 rect(88,11,1,5,iron);
 for(const x of [38,120,224,348,370]){
  rect(x,49,8,22,shade);rect(x-1,48,10,2,night);rect(x+1,51,2,15,'#a55148')
 }
 rect(312,23,1,44,iron);
 for(let i=0;i<3;i++)rect(301+i*2,26+i*4,20-3*i,1,iron)
}
function facade(j){
 const x=132*j,c=facades[j],y=[62,56,67][j];
 rect(x,y,132,240,c[2]);
 for(let v=y;v<297;v+=4){
  for(let u=x;u<x+132;u+=12){
   const dx=u+((v-y)%8?6:0),k=random(10);
   rect(dx,v,11,3,c[k<2?2:k<9?3:4]);
   if(k===4)rect(dx,v,5,1,c[4])
  }
 }
 rect(x,y,5,236,c[1]);rect(x+127,y,5,236,c[1]);
 for(let k=0;k<2;k++)for(let a=y+13;a<289;a+=9){
  const u=x+(k?125:1);rect(u,a,6,8,c[2]);rect(u,a,5,1,c[4])
 }
 // Stepped cornice with carved brackets and recessed panels.
 rect(x,y-2,132,17,c[0]);rect(x,y-3,132,2,c[5]);rect(x,y,132,3,c[4]);
 rect(x,y+11,132,2,c[4]);rect(x,y+13,132,1,night);
 for(let u=x+3;u<x+130;u+=7){
  rect(u,y+3,4,7,c[2]);rect(u,y+4,2,5,c[4]);rect(u,y+4,3,1,c[5]);rect(u,y+9,3,1,c[1])
 }
 for(let u=x+4;u<x+132;u+=41){
  rect(u,y+2,6,14,c[0]);rect(u,y+2,4,11,c[3]);rect(u,y+3,3,2,c[5]);rect(u,y+10,4,1,c[5])
 }
 rect(x,171,132,6,c[1]);rect(x,170,132,2,c[5]);rect(x,174,132,1,c[3]);
 rect(x,261,132,38,c[1]);
 for(let t=0;t<5;t++){rect(x+2,261+7*t,128,6,c[2]);rect(x+2,261+7*t,128,1,c[4])}
 rect(x,259,132,2,c[5]);
 const a=x+(j===1?91:39);
 // Two adjoining sash windows for each unoccupied bay.
 const sx=x+(j===1?15:73);
 for(let t=0;t<2;t++){
  const u=sx+t*24;
  surround(u,94,20,56,c);
  rect(u,94,20,56,night);
  for(let s=0;s<2;s++)for(let v=0;v<2;v++){
   const k=u+1+s*10,h=95+v*28;
   rect(k,h,8,26,j===1?'#835050':'#493a51');rect(k,h+5,8,21,j===1?'#d78357':'#62506a');
   rect(k,h+15,8,11,j===1?'#fcad62':'#a0615c');
   if(v)for(let p=0;p<4;p++)rect(k+p*2,h+26-random(7),2,7,night)
  }
  rect(u,147,21,5,c[0]);rect(u,147,20,1,c[4])
 }
 shrub(sx+10,149,13,4,true);shrub(sx+31,149,12,5,true);
 // Front entrance and glazed fanlight.
 const u=a-17;
 disk(a,206,22,21,c[0]);disk(a,206,20,19,c[4]);disk(a,206,17,16,night);disk(a,206,14,13,golden);
 for(let k=-2;k<=2;k++)stroke(a,206,a+Math.round(Math.sin(k*.69)*14),206-Math.round(Math.cos(k*.69)*14),night);
 rect(u-5,205,45,75,c[0]);rect(u-1,207,36,69,night);
 for(const side of [0,1]){
  const l=u+side*17;
  rect(l+1,209,15,65,'#58323a');panel(l+3,212,10,28,'#be7048');rect(l+4,214,8,24,'#713b36');rect(l+4,214,6,19,'#ea9153');
  rect(l+6,214,1,19,light);panel(l+3,245,10,23,'#834635');rect(l+4,246,8,21,'#543139');
  rect(l+(side?2:12),242,2,3,golden);
  rect(u-4+side*39,205,4,71,c[4]);rect(u-4+side*39,205,1,68,c[5])
 }
 for(let t=0;t<8;t++){
  const w=21+t,v=275+4*t;
  rect(a-w,v,w*2,4,c[0]);rect(a-w,v,w*2,1,c[5]);rect(a-w,v+1,w*2,2,c[3])
 }
 for(const d of [-1,1]){
  stroke(a+d*21,259,a+d*30,287,iron,2);
  for(let k=0;k<4;k++)rect(a+d*(21+3*k),259+9*k,2,18,iron);
  disk(a+d*30,286,2,2,night);rect(a+d*30,284,1,1,light)
 }
 const bx=x+(j===1?39:93);panel(bx-15,269,30,18,night);
 for(let k=0;k<5;k++){rect(bx-13+k*6,271,4,12,'#ab5e40');rect(bx-13+k*6,278,4,5,golden)}
 for(const t of [-1,1])shrub(bx+t*19,285,13,10,true);
 for(let k=-32;k<=32;k+=4){rect(bx+k,282,1,17,iron);rect(bx+k-1,282,3,1,iron)}
 rect(bx-33,285,66,1,iron);rect(bx-33,294,66,1,iron);
 for(const t of [-1,1]){
  const k=a+t*25;lamp(k,215,10,'#ffb75182');panel(k-2,211,4,7,light);rect(k-1,212,2,5,warm);rect(k-3,210,6,2,iron)
 }
}
function surround(x,y,w,h,c){
 rect(x-5,y-5,w+10,h+10,c[0]);rect(x-3,y-3,w+6,h+7,night);
 for(const a of [x-5,x+w+2]){rect(a,y-2,3,h+3,c[3]);rect(a,y-1,1,h,c[5])}
 rect(x-6,y-6,w+12,4,c[4]);rect(x-7,y-7,w+14,1,c[5]);
 rect(x-5,y-3,w+10,1,c[1]);
 rect(x+w/2-4,y-8,8,6,c[2]);rect(x+w/2-3,y-8,6,4,c[5]);
 rect(x-6,y+h,w+12,4,c[1]);rect(x-7,y+h,w+14,2,c[5]);
}

