import * as T from 'three'

const cache=new Map()
export function texture(kind){
  if(cache.has(kind)) return cache.get(kind)
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const c=canvas.getContext('2d')
  c.fillStyle='#eee'
  c.fillRect(0,0,128,128)
  if(kind==='rug'){
    c.strokeStyle='#c68d46'
    for(const n of [2,4,10,12]) c.strokeRect(n,n,128-2*n,128-2*n)
    for(let x=16;x<128;x+=16) for(let y=16;y<128;y+=16){
      c.fillStyle='#bf8548'
      c.fillRect(x-1,y-1,2,2)
    }
    c.translate(64,64)
    c.rotate(Math.PI/4)
    for(const r of [19,22,28,30]) c.strokeRect(-r,-r,r*2,r*2)
    c.rotate(Math.PI/4)
    c.strokeRect(-20,-20,40,40)
  }
  if(kind==='teal'){
    c.fillStyle='#b6b5a5'
    for(let x=0;x<144;x+=16) for(let y=0;y<144;y+=16){
      c.beginPath()
      c.moveTo(x,y-6); c.lineTo(x+4,y); c.lineTo(x,y+6); c.lineTo(x-4,y); c.fill()
    }
  }
  if(['wood','darkWood','tile'].includes(kind)){
    for(let i=0;i<170;i++){
      c.strokeStyle='rgba(55,34,25,'+(.04+(i%7)*.025)+')'
      c.beginPath()
      c.moveTo(0,i*.77)
      c.bezierCurveTo(53,i*.77+Math.sin(i)*7,70,i*.77-6,128,i*.77)
      c.stroke()
    }
    if(kind==='tile'){
      for(let i=0;i<128;i+=32){
        c.fillStyle='#66594e'
        c.fillRect(0,i,128,2)
      }
    }
  }
  const data=c.getImageData(0,0,128,128)
  for(let i=0;i<data.data.length;i+=4){
    const noise=(Math.random()-.57)*42
    for(let j=0;j<3;j++) data.data[i+j]+=noise
  }
  c.putImageData(data,0,0)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.magFilter=T.NearestFilter
  map.minFilter=T.NearestMipmapLinearFilter
  if(kind==='teal'){
    map.wrapS=map.wrapT=T.RepeatWrapping
    map.repeat.set(5,2)
  }
  cache.set(kind,map)
  return map
}
