import {lyrics} from './song.js'

// Each round uses the real lyric and two near misses. The clue works without sound.
export const napkin={
  type:'napkin',title:'La servilleta de Vale',opening:lyrics[0],
  rounds:[
    {
      image:'rio',alt:'Un barquito de papel con notas musicales baja entre dos orillas.',
      clue:'Mi barquito va al mar, pero todavía no llega. Lleva algo que se oye y no se ve.',
      choices:['lleva mi carta por el río',lyrics[1].slice(0,-1),'lleva mi voz por el mar'],
      replies:['¿Y cómo se canta un sobre? En mi barco van notas musicales.',null,'¡Todavía no! Mira las dos orillas. El mar queda más allá.']
    },
    {
      image:'tren',alt:'Un tren cruza un puente entre montañas nevadas.',
      clue:'Para seguir viaje, la voz se sube a algo que silba. ¡Y tiene azúcar en el techo! Bueno… parece azúcar.',
      choices:['súbela al tren de la noche','súbela al barco de la nieve',lyrics[2].slice(0,-1)],
      replies:['También viaja de noche, pero fíjate en lo blanco que se derrite en el techo.','¡Pobre barco! ¿Cómo va a andar sobre rieles?',null]
    },
    {
      image:'verano',alt:'Un sol, una playa y una bufanda de lana tachada.',
      clue:'La inventaste en Perú, en Navidad, cuando era verano. ¿Qué no conocías todavía? Tiene que rimar con «río».',
      choices:[lyrics[3].slice(0,-1),'que yo no conozco el mar','que el tren no viaje vacío'],
      replies:[null,'El mar sí lo conocías. ¡Si hasta te dibujé la playa! Y «mar» no rima con «río».','«Vacío» rima, pero ¿para qué te pondrías la bufanda?']
    }
  ],
  finish:'¡Ya me la sé! Ahora tapa la servilleta. A ver si me sale sin mirar.'
}

export function playNapkin(part,{panel,add,button,audio,next}){
  const card=panel(part.title,'Elige el verso que encaja con el dibujo y la pista de Vale.','task napkin')
  const paper=add(card,'div','','napkinPaper')
  const pictures=add(paper,'div','','sketches')
  const drawings=part.rounds.map(r=>{
    const img=add(pictures,'img')
    img.alt=r.alt
    img.src=import.meta.env.BASE_URL+'vale/'+r.image+'.svg'
    return img
  })
  const verse=add(paper,'div',part.opening,'verse')
  const round=add(card,'div','','riddle')
  round.setAttribute('aria-live','polite')
  const buttons=add(card,'div','','verseChoices')
  const feedback=add(card,'div','','valeReply')
  feedback.setAttribute('role','status')
  function show(index){
    const current=part.rounds[index]
    drawings.forEach((img,i)=>{
      img.style.visibility=i>index?'hidden':'visible'
      img.classList.toggle('drawing',i===index)
    })
    round.replaceChildren()
    buttons.replaceChildren()
    feedback.textContent=''
    add(round,'b',current?'Vale · '+(index+1)+' de 3':'Vale')
    audio.dialogue.speak('Vale',current?.clue??part.finish)
    add(round,'p',current?.clue??part.finish)
    if(!current){
      button(buttons,'Tapar la servilleta →',next,'advance')
      return
    }
    current.choices.forEach((answer,i)=>{
      const choice=button(buttons,answer,()=>{
        const reply=current.replies[i]
        if(reply){
          audio.dialogue.speak('Vale',reply)
          feedback.textContent='Vale — '+reply
          choice.disabled=true
          card.scrollTop=card.scrollHeight
          return
        }
        const pitch=[659.26,739.99,587.33][index]
        audio.note(pitch,0,.45,.16)
        audio.note(pitch*1.5,.11,.48,.082)
        add(verse,'div',lyrics[index+1])
        show(index+1)
        card.scrollTop=0
      })
    })
  }
  show(0)
}
