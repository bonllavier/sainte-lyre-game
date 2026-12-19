import * as T from 'three'

function paint(w,h,draw){
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  const c=canvas.getContext('2d')
  draw(c,w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=T.LinearFilter
  map.anisotropy=4
  return map
}
export const halo=paint(128,128,c=>{
  const g=c.createRadialGradient(64,64,0,64,64,64)
  g.addColorStop(0,'#fff9dd')
  g.addColorStop(.18,'#ffc58178')
  g.addColorStop(.53,'#ff9c4820')
  g.addColorStop(1,'#ff812000')
  c.fillStyle=g
  c.fillRect(0,0,128,128)
})
export function plate(text){
  const map=paint(512,128,c=>{
    c.fillStyle='#211412'
    c.fillRect(0,0,512,128)
    c.lineWidth=5
    c.strokeStyle='#bd8545'
    c.strokeRect(4,4,504,120)
    c.fillStyle='#f6d699'
    c.textAlign='center'
    c.font='bold 66px Georgia'
    c.fillText(text,256,87)
  })
  return new T.MeshBasicMaterial({map})
}
export function fabric(kind){
  return paint(256,256,(c,w,h)=>{
    c.fillStyle={walnut:'#653019',pine:'#194439',runner:'#60212d',curtain:'#68132a',plaster:'#c6aa86',silk:'#fff1d8'}[kind]
    c.fillRect(0,0,w,h)
    if(kind==='silk'){
      for(let i=0;i<64;i++){
        c.fillStyle=i%2?'#ce783b77':'#fff7cb'
        c.fillRect(i*4,0,3,256)
      }
      const light=c.createLinearGradient(0,0,0,256)
      for(const [stop,color] of [[0,'#973813a1'],[.3,'#fff9bd5e'],[.62,'#ffffcdbb'],[1,'#ad44135c']])light.addColorStop(stop,color)
      c.fillStyle=light;c.fillRect(0,0,256,256)
    }
    if(kind==='walnut'){
      for(let i=0;i<480;i++){
        c.strokeStyle=i%3?'#250e0833':'#f7ab681e'
        c.beginPath()
        c.moveTo(i*.54,0)
        c.bezierCurveTo(i*.54-8,78,i*.54+14*Math.sin(i*.07),132,i*.54,256)
        c.stroke()
      }
    }
    if(kind==='pine'){
      for(let i=0;i<12;i++){
        const g=c.createLinearGradient(i*22,0,i*22+22,0)
        g.addColorStop(0,'#01121590')
        g.addColorStop(.22,'#b9cec82b')
        g.addColorStop(1,'#01121569')
        c.fillStyle=g
        c.fillRect(i*22,0,22,256)
      }
    }
    if(kind==='runner'||kind==='curtain'){
      c.strokeStyle=kind==='runner'?'#d9a661':'#ac544a'
      for(let x=0;x<=256;x+=32) for(let y=0;y<=256;y+=32){
        c.save()
        c.translate(x,y)
        c.rotate(Math.PI/4)
        c.strokeRect(-6,-6,12,12)
        c.fillStyle='#d29155'
        c.fillRect(-2,-2,4,4)
        c.restore()
      }
      if(kind==='runner') for(const x of [6,13,20,236,243,250]){
        c.fillStyle='#e3b270'
        c.fillRect(x,0,3,256)
      }
    }
    const pixels=c.getImageData(0,0,w,h)
    for(let i=0;i<pixels.data.length;i+=4){
      const v=(Math.random()-.5)*23
      for(let j=0;j<3;j++) pixels.data[i+j]+=v
    }
    c.putImageData(pixels,0,0)
  })
}
