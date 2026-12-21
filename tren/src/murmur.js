// Fictional speech. Only spoken roles may trigger it, regardless of the camera target.
const roles=new Map([
  // Fundamental (Hz), duration per gesture, vocal tract scale, favourite vowel transitions
  ['Revisora',          [166,.214,.98,'oumnea']],
  ['Vale',              [262,.137,1.22,'iaeiou']],
  ['Mamá de Vale',      [192,.174,1.04,'aonemu']],
  ['Inés',              [203,.223,1.07,'ueiaom']],
  ['Mary',              [216,.158,1.10,'ienaoe']],
  ['Mateo',             [126,.191,.91,'anoume']],
  ['Señor de la corona',[104,.245,.86,'uomona']],
  ['Estudiante',        [149,.154,.96,'eianoa']],
  ['Vecina',            [211,.184,1.06,'aenioa']],
  ['Nieta',             [246,.166,1.16,'eiumae']],
  ['Megafonía',         [145,.201,.95,'omauen']],
  // The playable platform in Zürich.
  ['Señor del paquete', [117,.208,.9,'oaumen']],
  ['Chica del gorro',   [236,.142,1.18,'eaioen']],
  ['Señora del termo',  [181,.236,1.02,'aoumie']],
  ['Jefe de andén',     [109,.176,.87,'aonume']],
  ['Niño del abrigo amarillo',[292,.124,1.27,'aiueoa']],
  ['Mamá del niño',     [199,.168,1.05,'enaoim']]
])
roles.set('Voz desde la puerta',roles.get('Revisora'))
roles.set('Chica del cuaderno',roles.get('Mary'))

// Resonances of the throat and mouth. Blend adjacent shapes instead of
// switching oscillators on and off at the rate of printed characters.
const vowels={
  a:[750,1250,2610],e:[490,1880,2530],i:[295,2180,2930],
  o:[475,890,2420],u:[346,760,2220],m:[245,1040,2090],n:[285,1520,2360]
}
const rate=16000
const pitchShift=2 ** (1 / 12) // One semitone up, preserving vowel resonances and timing.
const tau=2*Math.PI
const mix=(x,y,k)=>x+(y-x)*k
export function phrase(who,raw){
  const role=roles.get(who)
  if(!role)return
  const text=raw.replace(/\([^)]*\)|\[[^\]]*\]/g,'').trim()
  if(!/\p{L}/u.test(text)||text.startsWith('…lleva mi voz'))return
  let seed=7
  for(const ch of text)seed=(Math.imul(31,seed)+ch.codePointAt(0))>>>0
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const [pitch,beat,scale,palette]=role
  const quiet=/\([^)]*(bajito|baja la voz|sin que la oigan|susurra)/i.test(raw)
  const radio=who==='Megafonía'
  const count=Math.min(5,Math.ceil(text.replace(/[^\p{L}]/gu,'').length/6))
  const asking=text.includes('?'),excited=text.includes('¡')
  const base=pitch*pitchShift*(.965+.07*random())*(excited?1.06:quiet?.94:1)
  const pcm=new Float32Array(rate*2)
  const memory=new Float32Array(6)
  let pos=0,peak=0,phase=0,previous=0,last='m',held=0
  for(let j=0;j<count;j++){
    const final=j===count-1
    const pause=j===2&&count>3&&/[,;.…]/.test(text)
    if(pause)pos+=Math.floor(.105*rate)
    const start=vowels[j===0||pause?(random()<.5?'m':'n'):last]
    let letter=palette[Math.floor(random()*palette.length)]
    if(letter===last)letter=last==='o'?'e':'o'
    last=letter
    const end=vowels[letter]
    const len=Math.floor(rate*beat*(.78+.32*random())*(final?1.17:1))
    const accent=j===1?1.1:.96+.08*random()
    const breath=random()<.38
    // A voiced pulse with a soft closure, shaped by three moving bandpass filters.
    for(let i=0;i<len;i++,pos++){
      const t=i/len
      const glide=Math.min(1,t*1.8)
      const hz=base*accent*(1+.047*Math.sin(t*3.8)+
        (final?(asking?.21:-.145)*t:0)+.009*Math.sin(pos*.002))
      phase=(phase+hz/rate)%1
      const pulse=phase<.42?Math.sin(Math.PI*phase/.42):phase<.67?-1.68*Math.sin(Math.PI*(phase-.42)/.25):0
      const noise=random()-.5
      const source=pulse+noise*(.054+(breath?.64*Math.exp(-t*14):0))
      let out=0
      for(let k=0;k<3;k++){
        const f=mix(start[k],end[k],glide)*scale
        const r=.981-k*.011
        const band=2*r*Math.cos(tau*f/rate)*memory[k]-r*r*memory[k+3]+(1-r)*(source-previous)
        memory[k+3]=memory[k];memory[k]=band
        out+=band*(k===0?1:k===1?.82:.54)
      }
      previous=source
      // Narrow digital grain restricted to the syllable, with a trace of static.
      if(pos%2===0)held=Math.round(out*90)/90
      const envelope=Math.min(1,i/190,(len-i)/(final?640:210))*(.76+.24*Math.sin(Math.PI*t))
      const sample=envelope*(Math.tanh(2*mix(out,held,radio?.62:.31))+.018*noise)
      pcm[pos]=sample
      peak=Math.max(peak,Math.abs(sample))
    }
    if(!final)pos+=Math.floor(random()*rate*.028)
  }
  const gain=(quiet?.48:radio?.75:1)/Math.max(.05,peak)
  for(let i=0;i<pos;i++)pcm[i]*=gain
  return pcm.subarray(0,pos)
}

export function murmurs(ctx){
  const level=ctx.createGain()
  const filter=ctx.createBiquadFilter()
  filter.type='lowpass'
  filter.frequency.value=3700
  filter.connect(level).connect(ctx.destination)
  let current
  function stop(immediate=false){
    if(!current)return
    const {source,gain}=current
    current=null
    const now=ctx.currentTime
    gain.gain.setValueAtTime(1,now)
    gain.gain.linearRampToValueAtTime(0,now+.021)
    source.stop(immediate?now:now+.022)
  }
  return {
    stop,
    level(value){level.gain.value=value*.26},
    speak(who,text){
      stop()
      if(!level.gain.value||ctx.state==='suspended')return
      const samples=phrase(who,text)
      if(!samples)return
      const source=ctx.createBufferSource(),gain=ctx.createGain()
      source.buffer=ctx.createBuffer(1,samples.length,rate)
      source.buffer.copyToChannel(samples,0)
      source.connect(gain).connect(filter)
      current={source,gain}
      source.onended=()=>{if(current?.source===source)current=null}
      source.start()
    }
  }
}
