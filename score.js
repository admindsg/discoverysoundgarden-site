// All recordings must have the same downbeat, duration and sample rate.
const song={title:'Stoop at Dusk',files:[
 'audio/drums.wav','audio/bass.wav','audio/keys.wav',
 'audio/guitar.wav','audio/choir.wav','audio/melody.wav'
]};
const tracks=['Drums','Bass','Keys','Guitar','Choir','Melody'];
let loading;
function preload(){
 if(!loading)loading=Promise.all(song.files.map(async url=>{
  const response=await fetch(url);
  if(!response.ok)throw Error('Missing stem');
  return response.arrayBuffer();
 })).catch(()=>{loading=null;return null});
 return loading
}
preload();
async function makeParts(audio){
 const bytes=await preload();
 if(!bytes||bytes.length!==6)throw Error('Six stems required');
 const out=await Promise.all(bytes.map(data=>audio.decodeAudioData(data.slice(0))));
 loading=null;
 if(out.some(b=>b.length!==out[0].length))throw Error('Stem lengths differ');
 return out
}
