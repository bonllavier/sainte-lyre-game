let context, bus, timer
let enabled=false
const notes={ DO:261.63, RE:293.66, MI:329.63, FA:349.23, SOL:392 }
function sound(frequency, at, duration, volume=.11, type='sine'){
  const oscillator=context.createOscillator()
  const gain=context.createGain()
  oscillator.type=type
  oscillator.frequency.value=frequency
  gain.gain.setValueAtTime(.0001,at)
  gain.gain.exponentialRampToValueAtTime(volume,at+.035)
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration)
  oscillator.connect(gain)
  gain.connect(bus)
  oscillator.start(at)
  oscillator.stop(at+duration)
}
function ambient(){
  if(!enabled) return
  const t=context.currentTime+.04
  ;[110,130.81,164.81,207.65].forEach((n,i)=>sound(n,t+i*.3,6.7,.034))
  ;[329.63,293.66,261.63,207.65].forEach((n,i)=>sound(n,t+1.7+i*1.21,2.2,.028,'triangle'))
}
export const audio={
  set(value){
    const Audio=window.AudioContext || window.webkitAudioContext
    if(!Audio) return false
    if(value && !context){
      context=new Audio()
      bus=context.createGain()
      bus.connect(context.destination)
    }
    enabled=value
    if(!context) return false
    bus.gain.setTargetAtTime(value?.62:0,context.currentTime,.07)
    clearInterval(timer)
    if(value){
      context.resume().catch(()=>{})
      ambient()
      timer=setInterval(ambient,8600)
    }
    return enabled
  },
  note(note){
    if(enabled && notes[note]) sound(notes[note],context.currentTime,.73,.11,'triangle')
  },
  ending(){
    if(!enabled) return
    const t=context.currentTime+.12
    ;[392,329.63,0,293.66,261.63,293.66,329.63,392,440,392,329.63,261.63].forEach((n,i)=>{
      if(n) sound(n,t+i*.48,1.31,.11,'triangle')
    })
    ;[130.81,110,98,130.81].forEach((n,i)=>sound(n,t+i*1.44,2,.065))
  }
}
