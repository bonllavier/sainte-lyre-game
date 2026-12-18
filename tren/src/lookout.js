import * as T from 'three'

// The viewpoint is stationary. Keep the same snow, rooftops and crags in every print.
export function lookout(group){
  let seed=261224
  const rand=()=> (seed=seed*16807%2147483647)/2147483647
  const {sin,cos,PI}=Math
  const vertices=[],colors=[]
  const tint=new T.Color()
  function triangle(a,b,c,color,gain=1){
    vertices.push(...a,...b,...c)
    tint.set(color).multiplyScalar(gain)
    for(let j=0;j<3;j++)colors.push(tint.r,tint.g,tint.b)
  }
  const cube=new T.BoxGeometry().toNonIndexed().attributes.position
  function box(x,y,z,w,h,d,color,yaw=0,roll=0){
    const v=new T.Vector3(),rot=new T.Euler(0,yaw,roll,'YXZ')
    for(let i=0;i<cube.count;i+=3){
      const points=[]
      for(let j=i;j<i+3;j++){
        v.set(cube.getX(j)*w,cube.getY(j)*h,cube.getZ(j)*d).applyEuler(rot)
        points.push([x+v.x,y+v.y,z+v.z])
      }
      triangle(...points,color,[.73,.6,1,.34,.83,.75][Math.floor(i/6)])
    }
  }
  // A soft horizon behind the mountain pass, below the aurora curtains.
  const haze=new T.SphereGeometry(126,48,48)
  const gradient=[]
  for(let i=0;i<haze.attributes.position.count;i++){
    const y=haze.attributes.position.getY(i)
    tint.set(0x0a162b).lerp(new T.Color(0x35507a),Math.exp(-((y-8)**2)/520))
    gradient.push(tint.r,tint.g,tint.b)
  }
  haze.setAttribute('color',new T.Float32BufferAttribute(gradient,3))
  group.add(new T.Mesh(haze,new T.MeshBasicMaterial({side:T.BackSide,vertexColors:true,fog:false,depthWrite:false})))
  const moon=new T.Mesh(new T.CircleGeometry(2.15,64),new T.MeshBasicMaterial({color:0xfff7d6,fog:false}))
  moon.position.set(-17,15,-43)
  group.add(moon)

  // Two concentric skylines. Run rock folds from the peaks down to the valley floor.
  for(const layer of [0,1]){
    let previous
    for(let i=0;i<=320;i++){
      const a=(i-160)*.016
      const r=layer?36:56
      const crest=.5+.24*sin(9*a+layer)+.17*cos(26*a)+.09*sin(61*a)+rand()*.08
      const height=r*((.09+.24*crest)*Math.min(1,.43+Math.abs(a)*.87)-layer*.14)
      const row=[]
      for(let j=0;j<=8;j++){
        const h=j/8,angle=a+sin(a*11)*h*.065+rand()*.005
        const radius=r-8*h+rand()*1.7
        row.push([radius*sin(angle),height*(1-h)-10*h+rand()*.48,-radius*cos(angle)])
        if(!previous||!j)continue
        const color=layer?(j<3?0x364e70:0x192e4b):(j<=2+crest*2?0x718bab:0x445c80)
        const light=.39+.44*(1+sin(a*39+h*2))+rand()*.14
        triangle(previous[j-1],previous[j],row[j],color,light)
        triangle(previous[j-1],row[j],row[j-1],color,light*.83)
      }
      previous=row
    }
  }

  const floor=-1.45
  box(0,floor-.07,0,78,.14,78,0x364e6b)
  // A winding lane between little snow-covered chalets.
  for(let i=0;i<95;i++){
    const z=-12-rand()*18, x=(i%2?1:-1)*(1.7+rand()*20)+2*sin(.38*z)
    const s=.42+.55*rand()
    box(x,floor+.33*s,z,s,.66*s,.8*s,0x322937)
    for(const side of [-1,1]){
      box(x+side*.3*s,floor+.8*s,z,.75*s,.12*s,s,0x91accd,0,-side*.53)
      box(x+side*.24*s,floor+.39*s,z+.41*s,.17*s,.22*s,.025,rand()<.7?0xffbe63:0xffebaf)
    }
  }
  for(let i=0;i<43;i++){
    const z=-10-i*.46
    box(2*sin(.38*z),floor+.11,z,.07,.09,.07,0xffb05b)
  }
  // Firs flank the overlook, leaving the middle open for the long exposure.
  for(let i=0;i<210;i++){
    const x=(i%2?1:-1)*(6+rand()*16),z=5-rand()*23
    const h=Math.min(Math.abs(x)*.64,1.8+rand()*5)
    for(let j=0;j<4;j++){
      const y=floor+h*(.1+j*.18),w=h*(.17-j*.021)
      const point=a=>[x+w*cos(a),y+.04*cos(3*a),z+w*sin(a)]
      for(let k=0;k<8;k++){
        const a=point(k*PI/4),b=point((k+1)*PI/4)
        const tip=[x,y+h*.36,z]
        triangle(a,b,tip,0x18293d)
        const snow=p=>p.map((n,l)=>T.MathUtils.lerp(n,tip[l],.22)+Number(l===1)*.075)
        triangle(snow(a),snow(b),[x,tip[1]+.08,z],0x364e68,.5+rand()*.6)
      }
    }
  }

  // Broad terrace with a continuous low timber parapet and fresh snow on the rail.
  const radius=6,step=PI/16
  for(let i=0;i<32;i++){
    const a=i*step,x=radius*sin(a),z=-radius*cos(a),w=2*radius*Math.tan(step/2)
    triangle([0,0,0],[x-w*cos(a)/2,0,z-w*sin(a)/2],[x+w*cos(a)/2,0,z+w*sin(a)/2],0x758eac)
    const beam=(y,h,d,c)=>box(x,y,z,w+.018,h,d,c,-a)
    beam(.12,.24,.32,0x30394a)
    beam(.25,.05,.34,0x94aaca)
    beam(.73,.12,.21,0x573831)
    beam(.81,.052,.23,0xb3c9dc)
    box(x-w*cos(a)/2,.45,z-w*sin(a)/2,.125,.52,.14,0x3f2d2b,-a)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  group.add(new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})))
}
