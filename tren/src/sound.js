import {murmurs} from './murmur.js'
import {render,rate,draftLength} from './song.js'
import {download} from './cylinder.js'
import {cylinder} from './cylinder.js'
import {soundtrack} from './ost.js'
// A short loop of filtered wheel noise and paired rail joints, under the score.
export function railway(){
  const ctx=new AudioContext()
  const dialogue=murmurs(ctx)
  const volume=ctx.createGain()
  volume.gain.value=.18
  volume.connect(ctx.destination)
  const track=ctx.createBuffer(1,Math.floor(ctx.sampleRate*3.2),ctx.sampleRate)
  const samples=track.getChannelData(0)
  let last=0
  for(let i=0;i<samples.length;i++){
    const t=(i/ctx.sampleRate)%.8
    const pulse=Math.exp(-t*39)+(t>.162?.68*Math.exp(-(t-.162)*47):0)
    last=last*.94+(.06+pulse*.2)*(Math.random()-.5)
    samples[i]=last+pulse*.23*Math.sin(2*Math.PI*t*105)
  }
  const loop=ctx.createBufferSource()
  loop.buffer=track
  loop.loop=true
  const music=soundtrack(ctx)
  const rails=ctx.createGain()
  loop.connect(rails).connect(volume)
  // Early reflections from the masonry, isolated from dialogue and music.
  const echo=ctx.createDelay(),reflection=ctx.createGain(),feedback=ctx.createGain()
  echo.delayTime.value=.094;reflection.gain.value=0;feedback.gain.value=.36
  rails.connect(echo).connect(feedback).connect(echo)
  echo.connect(reflection).connect(volume)
  loop.start()
  const voices=new Set()
  // Decode at the bank's native rate, independent of the output device.
  const decoder=new OfflineAudioContext(1,1,rate)
  const bank=fetch(import.meta.env.BASE_URL+'ost/timbres.mp3?v=2').then(r=>r.arrayBuffer())
    .then(bytes=>decoder.decodeAudioData(bytes)).then(buf=>buf.getChannelData(0)).catch(()=>null)
  let serial=0,playing
  function stopSong(){
    serial++
    if(playing){
      playing.gain.gain.setTargetAtTime(0,ctx.currentTime,.027)
      playing.src.stop(ctx.currentTime+.15)
      playing=null
    }
  }
  // offset starts the full song further in, after a deliberate stop.
  async function song(mode,state={},exportFile=false,offset=0){
    if(!exportFile)stopSong()
    const token=serial, bankData=await bank
    if(!exportFile&&token!==serial)return
    if(!bankData){console.warn('No se cargaron los timbres');return}
    const live=mode==='finale'&&!exportFile
    const pcm=render(bankData,live?'full':mode,state.path,state.notes,false,live)
    if(exportFile)return download(pcm,rate,mode==='backing')
    const buf=ctx.createBuffer(1,pcm.length,rate)
    buf.copyToChannel(pcm,0)
    const src=ctx.createBufferSource(),gain=ctx.createGain()
    src.buffer=buf
    gain.gain.value=(state.music??.61)*.68
    src.connect(gain).connect(ctx.destination)
    playing={src,gain}
    const start=ctx.currentTime
    if(live&&!offset)src.start(start,0,draftLength)
    else src.start(start,offset)
    if(live||mode==='full'||mode==='memo')return ()=>ctx.state==='running' ? ctx.currentTime-start+offset : undefined
  }

  function note(frequency,delay=0,length=.45,level=.67,type='sine'){
    const tone=ctx.createOscillator()
    voices.add(tone);tone.onended=()=>voices.delete(tone)
    const envelope=ctx.createGain()
    const at=ctx.currentTime+delay
    tone.type=type
    tone.frequency.value=frequency
    envelope.gain.setValueAtTime(.001,at)
    envelope.gain.exponentialRampToValueAtTime(level,at+.012)
    envelope.gain.exponentialRampToValueAtTime(.001,at+length)
    tone.connect(envelope).connect(volume)
    tone.start(at)
    tone.stop(at+length)
  }
  function noise(seconds,shape){
    const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*seconds),ctx.sampleRate)
    const data=buffer.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*shape(i/data.length,i)
    const source=ctx.createBufferSource()
    source.buffer=buffer
    return source
  }
  // Paper brushing glass, placed left, centre or right so the player can follow it in the dark.
  function scrape(pan=0){
    for(const delay of [0,.32]){
      const source=noise(.42,(t,i)=>Math.exp(-4*t)*(.45+.55*Math.abs(Math.sin(i/170))))
      const band=ctx.createBiquadFilter()
      band.type='bandpass';band.frequency.value=2600;band.Q.value=1.1
      const side=ctx.createStereoPanner()
      side.pan.value=pan
      const level=ctx.createGain()
      level.gain.value=2.2
      source.connect(band).connect(side).connect(level).connect(volume)
      source.start(ctx.currentTime+delay)
    }
  }
  // A spinning top on the floor: a low buzz that wobbles, placed on one side.
  function hum(pan=0){
    const at=ctx.currentTime
    const side=ctx.createStereoPanner()
    side.pan.value=pan
    const level=ctx.createGain()
    level.gain.setValueAtTime(.001,at)
    level.gain.exponentialRampToValueAtTime(1.3,at+.15)
    level.gain.exponentialRampToValueAtTime(.001,at+1.7)
    const wobble=ctx.createOscillator()
    const depth=ctx.createGain()
    wobble.frequency.value=11;depth.gain.value=.5
    const buzz=ctx.createGain()
    buzz.gain.value=.5
    wobble.connect(depth).connect(buzz.gain)
    for(const f of [146,293]){
      const tone=ctx.createOscillator()
      tone.type='triangle';tone.frequency.value=f
      tone.frequency.linearRampToValueAtTime(f*.94,at+1.7)
      tone.connect(buzz)
      tone.start(at);tone.stop(at+1.75)
    }
    buzz.connect(level).connect(side).connect(volume)
    wobble.start(at);wobble.stop(at+1.75)
  }
  // Small quick footsteps on the carriage floor.
  function steps(pan=0){
    for(let i=0;i<5;i++){
      const source=noise(.07,t=>Math.exp(-9*t))
      const low=ctx.createBiquadFilter()
      low.type='lowpass';low.frequency.value=700+i*40
      const side=ctx.createStereoPanner()
      side.pan.value=pan
      const level=ctx.createGain()
      level.gain.value=3.2
      source.connect(low).connect(side).connect(level).connect(volume)
      source.start(ctx.currentTime+i*.17)
    }
  }
  // Metal on metal while the train brakes hard.
  function brake(){
    const source=noise(1.6,t=>Math.min(1,t*12)*(1-t))
    const band=ctx.createBiquadFilter()
    band.type='bandpass';band.Q.value=9
    band.frequency.setValueAtTime(3400,ctx.currentTime)
    band.frequency.exponentialRampToValueAtTime(900,ctx.currentTime+1.5)
    const level=ctx.createGain()
    level.gain.value=3
    source.connect(band).connect(level).connect(volume)
    source.start()
  }
  // Wind over the viaduct: soft noise with a slowly moving filter.
  let gust
  function wind(on,level=1,fade=level<1?.09:.9){
    if(!gust&&!on)return
    if(!gust){
      const source=noise(6,(t,i)=>Math.min(1,t*30,(1-t)*30)*.5+.5)
      source.loop=true
      const low=ctx.createBiquadFilter()
      low.type='lowpass';low.frequency.value=520;low.Q.value=3
      const sweep=ctx.createOscillator()
      const depth=ctx.createGain()
      sweep.frequency.value=.13;depth.gain.value=260
      sweep.connect(depth).connect(low.frequency)
      const level=ctx.createGain()
      level.gain.value=0
      source.connect(low).connect(level).connect(volume)
      source.start();sweep.start()
      gust=level
    }
    gust.gain.setTargetAtTime(on?2.4*level:0,ctx.currentTime,fade)
  }
  const engineTone=ctx.createOscillator(),engineLevel=ctx.createGain()
  engineTone.frequency.value=68;engineLevel.gain.value=0
  engineTone.connect(engineLevel).connect(volume);engineTone.start()
  let speaking=false
  function say(text){
    if(!window.speechSynthesis||ctx.state!=='running'||speaking)return
    const voice=speechSynthesis.getVoices().find(v=>v.localService&&v.lang.startsWith('es'))
    if(!voice)return
    const word=new SpeechSynthesisUtterance(String(text))
    word.voice=voice;word.pitch=1.48;word.rate=1.28;word.volume=.38
    word.onend=word.onerror=()=>{speaking=false}
    speaking=true;speechSynthesis.speak(word)
  }
  let lastLaugh=-1
  const top=ctx.createOscillator(),waver=ctx.createOscillator(),depth=ctx.createGain(),buzzLevel=ctx.createGain()
  top.frequency.value=146.83;waver.frequency.value=2.2;depth.gain.value=1.7;buzzLevel.gain.value=0
  waver.connect(depth).connect(top.frequency);top.connect(buzzLevel).connect(volume)
  top.start();waver.start()
  let speech,request=0
  const clips=new Map()
  return {
    drone(on){buzzLevel.gain.setTargetAtTime(on?.105:0,ctx.currentTime,.04)},
    async voice(id){
      const token=++request
      speech?.stop();speech=null
      if(!id)return
      if(!clips.has(id))clips.set(id,fetch(import.meta.env.BASE_URL+'recuerdos/'+id+'.mp3').then(r=>r.arrayBuffer()).then(data=>ctx.decodeAudioData(data)))
      const clip=await clips.get(id).catch(()=>null)
      if(token!==request||!clip)return
      speech=ctx.createBufferSource();speech.buffer=clip;speech.connect(ctx.destination);speech.start()
    },
    dialogue,note,say,song,stopSong,
    // Midnight in Sainte-Lyre: twelve slow strokes on D, under the voice.
    bells(count=12,gap=1.9){
      for(let k=0;k<count;k++)for(const [ratio,level,length] of [[.5,.3,4.2],[1,.42,3.4],[2,.17,2.3],[2.4,.12,1.8],[3,.07,1.2],[4.2,.04,.8]])
        note(293.66*ratio,k*gap,length,level)
    },
    songLevel(v){if(playing)playing.gain.gain.setTargetAtTime(v*.68,ctx.currentTime,.06)},
    count(n){say(n);note(n%2?640:750,0,.085,.145)},
    engine(on){engineLevel.gain.setTargetAtTime(on?.13:0,ctx.currentTime,.25)},
    hiss(len=.76){
      const n=noise(len,t=>.22*(1-t)**2)
      n.connect(volume);n.start()
    },
    porcelain(){note(1540,0,.23,.34);note(2180,.052,.39,.18)},
    giggle(side){
      if(ctx.currentTime-lastLaugh<.61)return
      lastLaugh=ctx.currentTime
      const pan=ctx.createStereoPanner()
      pan.pan.value=side;pan.connect(volume)
      for(const delay of [0,.13]){
        const v=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+delay
        v.frequency.setValueAtTime(560,at);v.frequency.linearRampToValueAtTime(390,at+.12)
        g.gain.setValueAtTime(.001,at);g.gain.linearRampToValueAtTime(.11,at+.034)
        g.gain.linearRampToValueAtTime(.001,at+.118)
        v.connect(g).connect(pan);v.start(at);v.stop(at+.13)
      }
    },
    scrape,
    hum,
    steps,
    depart(){
      const now=ctx.currentTime
      rails.gain.setTargetAtTime(.29,now,1.55)
      loop.playbackRate.setValueAtTime(.32,now)
      loop.playbackRate.setTargetAtTime(.9,now,3.7)
    },
    // Muffled by the carriage glass. The last contact is cloth on snow.
    platformStep(landing){
      const source=noise(landing?.27:.12,t=>Math.exp(-6*t))
      const filter=ctx.createBiquadFilter(),gain=ctx.createGain()
      filter.frequency.value=landing?1050:690
      gain.gain.value=landing?1.04:.78
      source.connect(filter).connect(gain).connect(volume)
      source.start()
    },
    // Passing train heard from the street. Keep it separate from the in-car loop.
    crossing(){
      const wheels=ctx.createBufferSource(),rush=noise(3,()=>1)
      wheels.buffer=track
      // The night train is almost in the station: slow joints.
      wheels.playbackRate.value=1.08
      const filter=ctx.createBiquadFilter(),gain=ctx.createGain(),pan=ctx.createStereoPanner()
      filter.frequency.value=260
      gain.gain.value=0
      rush.connect(filter).connect(gain)
      wheels.connect(gain)
      gain.connect(pan).connect(volume)
      wheels.loop=rush.loop=true
      wheels.start();rush.start()
      return {
        mix(level,nose){
          gain.gain.setTargetAtTime(level*1.6,ctx.currentTime,.08)
          filter.frequency.setTargetAtTime(210+level*560+150*Math.cos(nose*.503),ctx.currentTime,.09)
          pan.pan.setTargetAtTime(.72*Math.tanh((nose-22)/23),ctx.currentTime,.12)
        },
        stop(){
          gain.gain.setTargetAtTime(0,ctx.currentTime,.025)
          wheels.stop(ctx.currentTime+.15);rush.stop(ctx.currentTime+.15)
        }
      }
    },
    footfall(snow,pan){
      const length=snow?.34:.14
      const source=noise(length,t=>Math.exp(-5*t)*(snow?.5+.5*Math.sin(19*t)**2:1))
      const filter=ctx.createBiquadFilter()
      filter.frequency.value=snow?3200:510
      filter.frequency.exponentialRampToValueAtTime(snow?740:170,ctx.currentTime+length)
      const gain=ctx.createGain(),side=ctx.createStereoPanner()
      gain.gain.value=snow?1.26:2.5;side.pan.value=pan
      source.connect(filter).connect(gain).connect(side).connect(volume)
      source.start()
      note(snow?97:126,0,.16,snow?.25:.45,'triangle')
    },
    slide(){
      const source=noise(.65,t=>Math.sin(Math.PI*t)**2)
      const filter=ctx.createBiquadFilter()
      filter.type='bandpass';filter.Q.value=2
      filter.frequency.setValueAtTime(420,ctx.currentTime)
      filter.frequency.exponentialRampToValueAtTime(1180,ctx.currentTime+.6)
      source.connect(filter).connect(volume);source.start()
      note(945,0,.074,.25,'triangle');note(154,.6,.17,.57,'triangle')
    },
    brake,
    wind,
    cancelNotes(){for(const tone of voices)tone.stop();voices.clear()},
    melody(notes,mode){
      const pcm=cylinder(notes)
      const buffer=ctx.createBuffer(1,pcm.length,44100)
      buffer.copyToChannel(pcm,0)
      const source=ctx.createBufferSource()
      source.buffer=buffer
      if(mode){
        const filter=ctx.createBiquadFilter(),level=ctx.createGain()
        filter.frequency.value=mode==='glass'?1150:1850;level.gain.value=mode==='glass'?.84:.52
        source.connect(filter).connect(level).connect(volume)
        if(mode==='memo'){
          const delay=ctx.createDelay(),echo=ctx.createGain()
          delay.delayTime.value=.275;echo.gain.value=.34
          level.connect(delay).connect(echo).connect(delay);echo.connect(volume)
        }
      }else source.connect(volume)
      voices.add(source)
      source.onended=()=>voices.delete(source)
      source.start()
    },
    shutter(){
      note(148,0,.058,.48,'square')
      note(86,.064,.064,.41,'triangle')
    },
    music,
    play(enabled){if(enabled)ctx.resume();else {dialogue.stop(true);ctx.suspend();if(speaking)window.speechSynthesis?.cancel()}},
    tunnel(active,arrived){
      reflection.gain.setTargetAtTime(active?.63:0,ctx.currentTime,.25)
      rails.gain.setTargetAtTime(arrived?0:active?.54:.41,ctx.currentTime,.42)
      loop.playbackRate.setTargetAtTime(active?.57:1,ctx.currentTime,.8)
    }
  }
}
