// The same PCM is used in the game and for the local keepsake.
const rate=44100
export function cylinder(notes){
  const samples=new Float32Array(Math.ceil(rate*(notes.length*.38+2.4)))
  notes.forEach((n,i)=>{
    const f=440*2**((n-69)/12),offset=Math.round(rate*(i*.38+(i>=4?.42:0)))
    for(let j=0;j<rate*2;j++){
      const t=j/rate,p=2*Math.PI*f*t
      const vibration=Math.sin(p)*Math.exp(-3*t)+.3*Math.sin(p*2.006)*Math.exp(-5*t)+.12*Math.sin(p*3.98)*Math.exp(-15*t)
      samples[offset+j]+=.45*Math.min(1,t/.009)*vibration
    }
  })
  return samples
}
export function download(data,rate,backing=false){
  const bytes=new ArrayBuffer(44+data.length*2)
  const view=new DataView(bytes)
  const tag=(offset,s)=>Array.from(s).forEach((c,i)=>view.setUint8(offset+i,c.charCodeAt(0)))
  const num=(offset,n)=>view.setUint32(offset,n,true)
  tag(0,'RIFF');num(4,bytes.byteLength-8);tag(8,'WAVEfmt ');num(16,16)
  view.setUint16(20,1,true);view.setUint16(22,1,true)
  num(24,rate);num(28,rate*2)
  view.setUint16(32,2,true);view.setUint16(34,16,true)
  tag(36,'data');num(40,data.length*2)
  data.forEach((v,i)=>view.setInt16(44+i*2,Math.max(-1,Math.min(v,1))*32767,true))
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([bytes],{type:'audio/wav'}))
  a.download=backing?'Thendo - Para cantar.wav':'Thendo - La segunda parte.wav'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
