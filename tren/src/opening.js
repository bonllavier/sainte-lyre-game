// A single clock drives the crossing, the sound cues, the credit fades and the score.
// Keep the first station cue at index zero so old saves still point at the same lines.
//
// The film follows «Antes de cruzar» (score/pistas.py, cruce): 3/4 at 54, one bar every
// 3.333 s. Bar n starts at (n-1)*BAR. The bell rings on the beat, the gates close on bar 4,
// the locomotive meets her on bar 7, the A is left alone on bar 11 and she sets off on bar 15.
export const BAR=10/3,BEAT=BAR/3,LENGTH=60
// The MP3 opens with a two-beat pickup of silence: film time 0 is this far into it.
const PICKUP=2*BEAT
const bar=n=>(n-1)*BAR
const credits=[
  [3,9.6,'Nochebuena   ·   Zúrich','Esta es una obra de ficción creada con fines lúdicos.'],
  [11,17.6,'El tren de Sainte-Lyre','Los personajes y los sucesos de este viaje son imaginarios.'],
  [21.4,28.2,'Una aventura en seis capítulos','Una sola noche de tren, de Zúrich a Sainte-Lyre.'],
  [38.6,45.4,'De parte de la comunidad','Ojalá se diviertan un ratito con este pequeño juego.'],
  [bar(16),56.6,'El tren de Sainte-Lyre','Un juego de los Thendones para Thendo']
]
const clamp=x=>Math.max(0,Math.min(1,x))
function ease(t,a,b){
  const x=clamp((t-a)/(b-a))
  return x*x*(3-2*x)
}
// She walks in slowly, slows down while the bell rings and stands still on bar 4.
// She sets off again on bar 15, a little slower.
const walk={speed:1.06,slow:bar(3)+.33,brake:3,again:bar(15),start:1.3,after:.95}
const lights={on:bar(3),off:bar(3)+56*BEAT/2,bell:bar(5)+.2}
export const gates={down:[7.3,10.6],up:[34.6,lights.off]}
export function crossingTime(t){
  const {speed,slow,brake,again,start,after}=walk
  // Integrate both changes of pace, so the steps never slide.
  const slowing=clamp((t-slow)/brake),starting=clamp((t-again)/start)
  const before=speed*(Math.min(t,slow)+brake*slowing*(1-.5*slowing))
  const later=after*(start*starting**2/2+Math.max(0,t-again-start))
  // The lights alternate twice per beat, so every bell stroke lands on the pulse.
  const lit=t>=lights.on&&t<lights.off
  return {
    t,distance:before+later,pace:1-slowing+starting,
    closed:ease(t,...gates.down)-ease(t,...gates.up),
    signal:lit?(Math.floor((t-lights.on)/(BEAT/2))%2?1:-1):0,
    // A slow train, almost in the station. Its nose crosses the road at 20.6 s.
    nose:(t-20.6)*6.2,
    passing:ease(t,18.4,21)*(1-ease(t,29.6,32.6))
  }
}

export function startCrossing({scene,audio,story,button,add,background,next}){
  const ride=story.parentNode
  ride.classList.add('cinema','levelCrossing')
  story.replaceChildren()
  const card=add(story,'div','','openingCredit')
  const label=add(card,'b'),text=add(card,'p')
  card.setAttribute('aria-live','polite')
  const film={type:'crossing',reduced:matchMedia('(prefers-reduced-motion: reduce)').matches}
  if(scene)scene.film=film
  else background('anden-zurich')
  audio.wind(true,.17)
  const train=audio.crossing()
  const score=audio.music.cue('cruce')
  let t=0,first=true,skip=null,previous,credit
  const fadeOut=.9
  const omit=button(story,'Omitir intro',()=>{skip=fadeOut;omit.disabled=true;score.stop(fadeOut)},'omit')
  function sample(){
    const now=crossingTime(t)
    film.frame=now
    const current=credits.find(([a,b])=>t>=a&&t<b)
    if(current&&credit!==current){
      credit=current
      label.textContent=credit[2]
      text.textContent=credit[3]
      card.classList.toggle('title',credit===credits.at(-1))
    }
    card.style.opacity=current?Math.min(ease(t,current[0],current[0]+1.5),1-ease(t,current[1]-1.3,current[1])):0
    const visibility=ease(t,0,4.6)*(1-ease(t,57.2,LENGTH))
    ride.style.setProperty('--opening-light',visibility*(skip===null?1:skip/fadeOut))
    if(previous){
      // The bell rings the A of the score, on the beat, until the gates are down.
      if(now.signal===-1&&previous.signal!==-1&&t<lights.bell){
        audio.note(880,0,1.1,.2)
        audio.note(884.6,0,.8,.1)
        audio.note(1763,0,.36,.05)
      }
      const step=Math.floor(now.distance/.68+.5)
      if(step!==Math.floor(previous.distance/.68+.5))audio.footfall(true,step%2?.12:-.12)
      if((previous.t<gates.down[1]&&t>=gates.down[1])||(previous.t<gates.up[1]&&t>=gates.up[1]))audio.platformStep(false)
    }
    train.mix(now.passing,now.nose)
    if(skip===null)score.sync(t+PICKUP)
    previous=now
  }
  sample()
  return {
    press:key=>!['Escape','Tab','Enter',' '].includes(key),
    tick(dt){
      if(first){first=false;return}
      if(document.hidden)return
      const step=Math.min(dt,.5)
      t+=step
      if(skip!==null)skip=Math.max(0,skip-step)
      sample()
      if(t>=LENGTH||skip===0){
        background(null)
        audio.wind(true,.45)
        next()
        ride.classList.add('platformReveal')
      }
    },
    dispose(){
      train.stop()
      // Played to the end, the last chord rings on under the next title.
      if(skip!==null||t<LENGTH)score.stop(1.2)
      else score.release()
      ride.classList.remove('levelCrossing')
      ride.style.removeProperty('--opening-light')
    }
  }
}
