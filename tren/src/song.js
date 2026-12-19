// One four-second sample per slot in score/song.py. Render the same PCM for playback and WAV.
export const paths=['Volver a casa','Abrir la ventana','Dejar la puerta abierta']
export const scales=[[59,62,66,69,71],[57,61,62,64,66,69],[55,59,62,64,66,69]]
export const lyrics=['Gira, gira, zumbayllu,','lleva mi voz por el río,','súbela al tren de la nieve,','que yo no conozco el frío…','Gira, gira, zumbayllu,','ya llegó mi voz al río;','me bajé del tren de nieve','y no estaba sola en el frío.']
// Eight bars in 3/4. The high E and A change function as the bass walks down.
// Entries in a voicing are bass, two inner voices, two upper voices.
const D=[38,54,57,61,64],DoverC=[37,54,57,62,64],Bm=[47,54,57,62,64]
const A=[45,52,55,59,62],G=[43,54,57,59,62],DoverF=[42,52,57,62,64]
const Em=[40,52,55,62,66],sus=[42,52,59,61,66],dominant=[42,52,58,61,66]
const first=[D,DoverC,Bm,A,G,DoverF,Em,sus]
const tailChords=[Bm,[38,54,59,61,64],Em]
const bridges=[[Bm,A,G,A,G,DoverF],[G,A,DoverF,Bm,G,A],[G,DoverF,Em,A,G,DoverF]]
// The song turns around one note, like the top around its axis: every 'gira'
// falls back to A, and each phrase climbs a little further from it. 'Tren' stops
// on C sharp, a semitone below home. The ten-second drafts end there, one beat
// before the D. Only the complete song gets off the train.
const lines=[
  [[66,57,67,57,64,69,66], 'iaiauau', [0,2,3,5,6,7,10]],
  [[66,64,62,66,64,62,59,57], 'eaiooeio', [0,1,2,3,5,5.5,6,10]],
  [[62,64,66,73,74,71,69,66], 'ueaeeaee', [0,1,2,3,6,7,8,10]],
  [[64,66,67,66,64,62,64,61], 'eooooeio', [0,.5,1,2,3,5,6,10]],
  [[66,57,67,57,64,69,66], 'iaiauau', [0,2,3,5,6,7,10]],
  [[62,64,66,64,69,66,71,69], 'aeoioaio', [0,1,2,3,4,5,6,10]],
  [[62,64,66,69,73,74,71,69], 'eaeeeeee', [0,.5,1,2,3,6,8,10]]
]
export const rate=22050,phraseLength=4,verseLength=4*phraseLength
export const draftLength=2.5*phraseLength
export const fullLength=8*phraseLength+3,glassLength=8*4.25+3
// The last syllable and the conductor in the armchair fade together.
export function presence(seconds){
  const x=Math.max(0,Math.min(1,(seconds-7.25*phraseLength)/(.75*phraseLength)))
  return 1-x*x*(3-2*x)
}
export function render(bank,mode,path=0,notes=[],short=false,choir=false){
  const interlude=['sapins','legend','quai'].includes(mode)
  const entire=['full','glass','credits','backing'].includes(mode)
  const preview=mode==='path',comb=mode==='box'||mode==='glass'
  const phrase=mode==='glass'?4.25:phraseLength
  const sections=entire?8:['echo','call'].includes(mode)?1:4
  const draft=['old','memo','phone','spin','piano','box','attempt'].includes(mode)
  // Strings and combs ring on into the missing beat. A recording just stops.
  const duration=interlude?40:draft?draftLength+(mode==='box'||mode==='piano'?1.6:0):entire?(mode==='glass'?glassLength:short?fullLength-verseLength:fullLength):preview?4:sections*phrase
  const pcm=new Float32Array(Math.ceil(rate*duration))
  // Linger on the first notes of every phrase and recover before the next.
  const bend=x=>preview?x:x+.011*phrase*Math.sin(2*Math.PI*(x/phrase%1))
  function sample(inst,pitch,at,len,amp,from=pitch,odenht=false){
    const voice=typeof inst==='string'
    if(mode==='old'&&voice){pitch-=5;from-=5}
    const index=Math.max(0,Math.min(voice?4:12,Math.round((pitch-(voice?57:36))/4)))
    const base=(voice?57:36)+4*index
    const slot=voice?65+'aeioumAEIOUMx'.indexOf(inst)*5+index:inst*13+index
    const step=2**((pitch-base)/12),start=Math.round(bend(at)*rate),offset=slot*rate*4
    const count=Math.min(Math.floor(rate*len),Math.floor((4*rate-2)/step)-900,pcm.length-start)
    const attack=rate*(voice?.054:inst===2||inst===4?.27:.006)
    const release=rate*(voice?.118:.32)
    let p=0
    const lean=Math.max(-2.5,Math.min(2.5,from-pitch))/12
    for(let i=0;i<count;i++){
      const k=Math.floor(p),f=p-k
      const val=bank[offset+k]*(1-f)+bank[offset+k+1]*f
      // Sung notes lean out of the previous one and open towards their middle.
      const swell=voice?.88+.2*Math.sin(Math.PI*i/count):1
      const fade=odenht?presence((start+i)/rate):1
      pcm[start+i]+=fade*amp*val*swell*Math.min(1,i/attack,(count-i)/release)
      if(mode==='old'||odenht){
        p+=step*(1+.008*Math.sin(i*.00141)+.003*Math.sin(i*.00042))
        pcm[start+i]+=fade*(odenht?amp/.32:1)*.0018*Math.sin(i*134.4)*Math.sin(i*.0091)*Math.sin(Math.PI*i/count)
      }else p+=lean&&i<4000?step*2**(lean*Math.exp(-i/(.024*rate))):step
    }
  }
  const tail=tailChords[path]
  const harmony=[...first,...bridges[path],tail,tail]
  const solo=['old','memo','phone','spin','echo','call','box','glass'].includes(mode)
  function chord(c,t,d,i){
    if(comb){
      // The lower teeth of the comb: one slow arpeggio per bar.
      sample(3,c[0]+24,t,d+.5,.1)
      sample(3,c[2]+12,t+d/3,d*.9,.06)
      sample(3,c[3]+12,t+d/1.5,d*.6,.052)
      return
    }
    if(solo||i>=14&&mode==='full')return
    const inst=mode==='piano'?1:0
    // 'Gira' leans on G: leave the F sharp to the voice.
    if(i%8===0)c=c.map(n=>n===54?52:n)
    const cadence=c===sus
    const beat=d/3
    // Bass on one, a rolled third on two and a light, anticipated answer.
    sample(inst,c[0],t,d+.11,.34)
    sample(inst,c[1],t+.52*beat,beat*1.4,.128)
    sample(inst,c[2],t+beat+.012,beat*1.05,.16)
    sample(inst,c[3],t+beat+.036,beat*1.42,.135)
    if(cadence){
      sample(inst,dominant[2],t+beat*2,beat,.192)
      sample(inst,dominant[3],t+beat*2+.02,beat,.135)
    }else{
      sample(inst,c[4],t+beat*(i%2?1.78:2),beat*1.13,.113)
      if(i%2===0)sample(inst,c[2],t+beat*2.51,beat*.72,.09)
    }
    if(entire&&i>=8){
      sample(2,c[0],t,d+.18,.112)
      sample(4,c[1],t+.12,d,.049)
    }
  }
  if(interlude){
    // Opening guitar from score/pistas.py, llegada() and the question in anden().
    const arrival=[[66,1.5],[64,.5],[62,1],[69,1],[69,1],[64,2],[62,.5],[64,.5],
      [66,1.5],[64,.5],[62,1],[71,1],[69,3],[0,1],[71,1.5],[69,.5],[66,1],[62,1],
      [69,2.5],[0,.5],[66,.5],[67,.5],[67,1.5],[66,.5],[64,1],[71,1],[69,1],[64,2.5]]
    const question=[[0,1],[62,.5],[67,.5],[71,2],[69,3],[0,7],[64,.5],[67,.5],[71,1],[74,1],[69,3]]
    const beat=mode==='quai'?60/54:1.42
    let offset=.45
    for(const [note,d] of mode==='quai'?arrival:mode==='sapins'?question:question.slice(0,5)){
      if(note)sample(0,note,offset,d*beat+.6,mode==='quai'?.13:mode==='sapins'?.11:.075)
      offset+=d*beat
    }
  }else if(preview){
    chord(dominant,0,1,0);chord(bridges[path][0],1,1,1);chord(tail,2,2,2)
  }else for(let i=short?4:0;i<sections;i++){
    const t=(short?i-4:i)*phrase
    const [melody,vowels,rhythm]=i===7?[notes,['io','eaa','oae','io'],[0,2,5,8]]:lines[mode==='echo'?1:i]
    for(let j=0;j<2;j++){
      const bar=i*2+j
      // The accompaniment stops with the song, halfway through 'tren'.
      if(draft&&bar>4)break
      chord(harmony[bar],t+j*phrase/2,phrase/2,bar)
    }
    if(mode==='harmonics'){sample(0,harmony[i*2][3]+12,t+.47,2.2,.12);continue}
    melody.forEach((n,j)=>{
      if(draft&&i*phrase+rhythm[j]*phrase/12>=draftLength)return
      const at=t+rhythm[j]*phrase/12
      const length=((rhythm[j+1]??(i===7?12:11.22))-rhythm[j])*phrase/12
      const emphasis=(j===0||length>.9?1:.8)*(.86+.014*(n-57))
      if(mode==='piano'||mode==='credits')sample(mode==='piano'?1:0,n+12,at,length+.33,(mode==='piano'?.31:.24)*emphasis)
      if((entire&&mode!=='backing')||mode==='box')sample(3,n+12,at,Math.min(1.6,length+.61),emphasis*(comb?.35:.084))
      if(comb||mode==='credits'||mode==='backing')return
      const syllables=vowels[j]
      const hum=['old','memo','phone'].includes(mode)||mode==='full'&&i===0&&j<4
      const level=({call:.2,piano:.12,spin:.29,full:.235,echo:.265}[mode]??.32)*emphasis
      const together=choir&&mode==='full'&&!short
      const span=length/syllables.length
      for(let k=0;k<syllables.length;k++){
        const v=mode==='piano'?'x':hum?'m':mode==='echo'?syllables[k].toUpperCase():syllables[k]
        const onset=at+k*span
        sample(v,n,onset,span+.085,level,k||!j?n:melody[j-1])
        if(together&&i>=4)sample(v,n-12.2,onset+.06,span+.085,level*.35)
        if(together&&i===7)sample(v,n,onset,span+.085,level*.55,n,true)
      }
      if(mode==='full'&&i>=4&&i<7)sample('x',n,at+.052,length+.04,.043)
    })
  }
  if(entire)for(const [i,n] of tail.entries()){
    sample(mode==='glass'?3:0,n+(mode==='glass'?12:0),(duration-3)+.024*i,2.5,.179)
    if(mode!=='backing')sample(3,n+12,(duration-3)+.16*i,1.98,.085)
  }
  // Diffuse, short wooden room with staggered early reflections.
  let low=0
  for(let i=0;i<pcm.length;i++){
    if(entire&&i>(duration-3)*rate+4200){
      pcm[i]+=.34*pcm[i-3871]+.28*pcm[i-3121]+.27*pcm[i-2291]
    }else if(i>2911){
      pcm[i]+=.177*pcm[i-2237]+.132*pcm[i-2911]+.102*pcm[i-1303]
      if(!solo&&i>7350)pcm[i]+=.101*pcm[i-7350]
    }
    low+=(pcm[i]-low)*(mode==='glass'?.24:mode==='phone'?.36:1)
    pcm[i]=Math.tanh(1.22*low)*Math.min(1,(pcm.length-i)/5000)
  }
  return pcm
}
