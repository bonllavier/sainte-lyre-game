import {timed} from './finale.js'

// A quarter past eight, on the bench. There is no objective. She may stay as long as she likes.
// Bar 7 of score/pistas.py · ratito, in seconds.
const noteAt=20.04,beat=1.113
const shots=['prints','prints','open','cups','side','side','side','side','side','stay','stay']
export function morning({s,part,scene,story,add,audio,sound,next,stage}){
  const {type}=part
  if(type==='postcards'){
    audio.wind(false)
    audio.music.switchTo(null,3)
    scene?.roll('dawn','stay')
    return null
  }
  audio.wind(true,.18,.6)
  // Silence while she finds the footprints. «Un ratito más» comes in with the sun, from its
  // first bar, and goes on for as long as she stays.
  if(stage<2){sound(null);audio.music.prefetch('ratito')}
  else{
    if(type==='dawn')audio.music.rewind('ratito')
    sound('ratito')
  }
  scene?.roll('dawn',shots[stage])
  if(type==='dawn'||type==='linger')document.getElementById('ride').classList.add('wordless')
  if(type==='dawn'){
    story.replaceChildren()
    if(!scene)return timed(6,()=>{},next)
    // The train is already leaving. It takes the four notes that were hers to choose, one on
    // each beat of bar 7. That bar leaves them room and any of them is at home in it.
    const cues=(s.notes.length===4?s.notes:[59,62,66,69]).map((n,i)=>[noteAt+i*beat,n+12])
    let time=0,played=0,near=false
    return {press:()=>false,tick(dt){
      time+=Math.min(dt,.1)
      for(;played<4&&time>=cues[played][0];played++)audio.note(440*2**((cues[played][1]-69)/12),0,3.6,.3)
      if(!near&&time>=30){near=true;scene.roll('dawn','face')}
      if(time>=part.seconds)next()
    }}
  }
  if(type==='linger'){
    let wait=2.5,shown=false
    story.replaceChildren()
    const offer=()=>{
      shown=true
      const card=add(story,'article','','dialogue lingering')
      const stay=add(card,'button','Quedarse un ratito más','ticket')
      stay.onclick=()=>{story.replaceChildren();shown=false;wait=20}
      add(card,'button','Volver','').onclick=next
    }
    return {press:()=>false,tick(dt){if(!shown&&(wait-=dt)<=0)offer()}}
  }
  return null
}
