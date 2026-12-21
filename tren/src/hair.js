import * as T from 'three'

// The same seamless fibre texture follows the local direction of every lock.
function fibres(){
  const size=256, data=new Uint8Array(size*size*4)
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const v=j*Math.PI/128
    const u=i+1.4*Math.sin(v+.1*Math.sin(i*.19))+.5*Math.sin(2*v+i*.06)
    const a=u*Math.PI/128
    const value=177+23*Math.sin(13*a)+19*Math.cos(29*a+v)+28*Math.sin(65*a)+16*Math.sin(102*a-v)
    data.set([value,value,value,255],4*(j*size+i))
  }
  const tex=new T.DataTexture(data,size,size)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true
  tex.minFilter=T.LinearMipMapLinearFilter
  tex.magFilter=T.LinearFilter
  tex.anisotropy=4
  tex.needsUpdate=true
  return tex
}
const surface=new T.MeshStandardMaterial({map:fibres(),vertexColors:true,roughness:.59})

// Cecilia's hair moves on the GPU: one spring offset (head space, metres) bends every lock,
// nothing at the scalp and fully at the ends, plus a fine flutter in the wind. The roots
// never move, and the locks over her chest and back cannot sink into the coat or the bag.
function swayingHair(){
  const uniforms={hairSway:{value:new T.Vector3()},hairFlutter:{value:0},hairTime:{value:0}}
  const material=surface.clone()
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,uniforms)
    shader.vertexShader='uniform vec3 hairSway;uniform float hairFlutter;uniform float hairTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      float hang=smoothstep(.13,-.2,position.y);
      float bend=hang*hang;
      vec3 sway=hairSway*bend;
      // A lock swept back rises on its arc instead of stretching.
      sway.y+=max(0.,-sway.z)*.9*hang+abs(sway.x)*.35*hang;
      float phase=hairTime*6.3+position.x*47.+position.y*29.+position.z*21.;
      sway+=hairFlutter*hang*vec3(.011*sin(phase),.004*sin(phase*1.7+1.),.008*cos(phase*1.3));
      if(position.z>.07)sway.z=max(sway.z,-.012);
      if(position.z<-.02&&position.y<-.1)sway.z=max(sway.z,-.022-.25*max(0.,sway.y));
      if(position.z<-.02)sway.z=min(sway.z,.004);
      transformed+=sway;`)
  }
  material.customProgramCacheKey=()=>'swayingHair'
  return {material,uniforms}
}

// Drives the spring from the head's real motion: inertia when she starts, stops, turns or
// bounces on each step, gravity when she tilts her head, and drag against the air she
// moves through. A few vector operations per frame.
export function hairMotion(head){
  const u=head.userData.hair
  if(!u)return ()=>{}
  const pos=new T.Vector3(),last=new T.Vector3(),vel=new T.Vector3(),lastVel=new T.Vector3()
  const acc=new T.Vector3(),force=new T.Vector3(),air=new T.Vector3(),grav=new T.Vector3(),drag=new T.Vector3()
  const quat=new T.Quaternion(),inv=new T.Quaternion()
  const offset=new T.Vector3(),speed=new T.Vector3()
  let ready=false,time=0
  return (dt,{breeze=.3,wind=[1.6,0,.8],gust=1}={})=>{
    if(!(dt>0))return
    head.updateWorldMatrix(true,false)
    head.matrixWorld.decompose(pos,quat,air)
    // A camera cut can teleport her: start from rest instead of feeling a 30 m jump.
    if(!ready||pos.distanceToSquared(last)>.25){last.copy(pos);lastVel.set(0,0,0);ready=true}
    const h=Math.min(dt,.05)
    vel.subVectors(pos,last).divideScalar(h)
    acc.subVectors(vel,lastVel).divideScalar(h).clampLength(0,14)
    last.copy(pos);lastVel.copy(vel)
    time+=dt
    // Relative air: the breeze minus her own velocity. Drag grows with its square.
    air.set(wind[0],wind[1],wind[2]).normalize().multiplyScalar(breeze*gust).sub(vel)
    const rel=air.length()
    inv.copy(quat).invert()
    force.copy(acc).multiplyScalar(-.42).applyQuaternion(inv)
    // The air streams the hair back; it hardly pulls it down when she leans into a run.
    drag.copy(air).multiplyScalar(.24*rel).applyQuaternion(inv)
    drag.y*=.3
    force.add(drag)
    // Gravity seen from the head, compared with the upright pose the hair was styled in.
    grav.set(0,-9.8,0).applyQuaternion(inv);grav.y+=9.8
    force.addScaledVector(grav,.55)
    for(let n=Math.ceil(h/.0167),i=0;i<n;i++){
      const k=h/n
      speed.addScaledVector(offset,-46*k).addScaledVector(speed,-5.2*k).addScaledVector(force,k)
      offset.addScaledVector(speed,k)
    }
    offset.x=T.MathUtils.clamp(offset.x,-.06,.06)
    offset.y=T.MathUtils.clamp(offset.y,-.035,.035)
    offset.z=T.MathUtils.clamp(offset.z,-.075,.04)
    u.hairSway.value.copy(offset)
    u.hairFlutter.value+=(T.MathUtils.clamp(.25+rel/3.2,0,1.25)-u.hairFlutter.value)*Math.min(1,dt*3)
    u.hairTime.value=time
  }
}

// One indexed mesh per hairstyle. Paths are measured in mm from the neck pivot.
export function styleHair(head,kind,base,accent){
  const player=kind==='player',mary=kind==='author',vale=kind==='child'
  const guide=kind==='guide',ines=kind==='singer',man=kind==='man'
  const cropped=guide||ines||man
  const pos=[],colors=[],uv=[],indices=[],distant=[]
  let seed=872
  function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
  const mix=t=>new T.Color(base).lerp(new T.Color(accent),t)
  function lock(path,radius,tone=.12,flat=.78){
    const fine=radius<3, sides=fine?4:9
    const curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
    const count=path.length*(fine?2:3)
    // Transport a local frame along the curve without twisting at inflections.
    const axis=new T.Vector3(0,0,1)
    const shade=mix(tone),start=rand(),shine=.24+.33*rand()
    const first=pos.length/3
    // Skip flyaways and use every third ring beyond conversational distance.
    if(!fine)for(let i=0;i<count;i+=3)for(let j=0;j<sides;j++){
      const a=first+i*sides+j,b=first+i*sides+(j+1)%sides
      const step=Math.min(3,count-i)*sides
      distant.push(a,b,a+step,a+step,b,b+step)
    }
    for(let i=0;i<=count;i++){
      const t=i/count,center=curve.getPoint(t),dir=curve.getTangent(t)
      const across=new T.Vector3().crossVectors(axis,dir).normalize()
      axis.crossVectors(dir,across).normalize()
      const width=radius*Math.pow(Math.sin(Math.PI*(.12+.88*t)),fine?.61:.35)
        * (1-.94*T.MathUtils.smoothstep(t,.67,1))
      for(let j=0;j<sides;j++){
        const a=2*Math.PI*j/sides
        const p=center.clone().addScaledVector(across,width*Math.cos(a)).addScaledVector(axis,width*flat*Math.sin(a))
        // Compress the hair gradually where it meets the hat band.
        if((player||guide||ines)&&p.y>80){
          const limit=(guide?102:106)+Math.max(0,(ines?156:171)-p.y)*.74
          const r=Math.hypot(p.x,p.z)
          const excess=Math.max(0,r-limit+10)
          const scale=1-.86*excess*excess/((excess+7)*Math.max(1,r))
          p.x*=scale
          p.z*=scale
        }
        pos.push(p.x*.001,p.y*.001,p.z*.001)
        const light=(.81+.38*Math.exp(-100*(t-shine)**2)+.18*Math.sin(t*15+start))*(.83+.25*Math.abs(Math.sin(a)))
        colors.push(shade.r*light,shade.g*light,shade.b*light)
        uv.push(start+Math.cos(a)*(fine?.035:.32),t)
        if(i){
          const v=first+i*sides+j,n=first+i*sides+(j+1)%sides
          indices.push(v-sides,n-sides,v,v,n-sides,n)
        }
      }
    }
  }
  // Dark foundation below the parted crown and the back layers.
  function core(x,y,z,w,h,d){
    const g=new T.SphereGeometry(1,32,24),v=g.attributes.position
    const offset=pos.length/3,c=mix(.035)
    for(let i=0;i<v.count;i++){
      pos.push((x+w*v.getX(i))/1000,(y+h*v.getY(i))/1000,(z+d*v.getZ(i))/1000)
      colors.push(c.r*.8,c.g*.8,c.b*.8)
      uv.push(4*g.attributes.uv.getX(i),g.attributes.uv.getY(i))
    }
    for(const k of g.index.array){indices.push(offset+k);distant.push(offset+k)}
    g.dispose()
  }
  core(0,128,-38,94,108,player||guide?73:87)
  core(0,179,player||guide?-7:-16,93,60,104)
  const part=mary?34:vale?-32:player?23:man?36:-17
  for(const side of [-1,1]){
    const long=part*side<0
    // Broad overlapping sections wrap over the crown, following the side part.
    if(!guide&&!ines)for(let j=0;j<15;j++){
      const t=j/14,s=side,drop=long?(vale?43:mary?35:player?23:16):7
      const rootZ=84-172*t
      const rootY=180+51*Math.sin(Math.PI*t)-9*t
      const path=[[part-s*9,rootY-8,rootZ-10],
        [part+s*(long?38:22),rootY+4-drop*(1-t)**4,rootZ+(long?14:6)*(1-t)],
        [s*67,154+53*Math.sin(t*Math.PI)-drop*.62*(1-t),72-167*t],
        [s*91,113+49*Math.sin(t*Math.PI),39-134*t],
        [s*89,89,4-101*t],[s*68,71,-83]]
      lock(path,14+rand()*5,.06+rand()*.29)
    }
    // Sweep out from the part to the temples, then tuck the ends behind the ear.
    for(let j=0;j<12;j++){
      const t=j/11,s=side,lift=long?(mary||vale?30:12):1
      const path=[[part,179+53*t,84-110*t],[s*37,180+45*t-lift*(1-t),83-106*t],
        [s*72,149+50*t-lift*.75*(1-t),60-104*t],[s*(86+9*t),120+35*t,41-113*t],
        [s*92,92+16*t,4-87*t],[s*79,67,-58-42*t],[s*36,45,-117]]
      if(!long)path[1][0]=s*52
      lock(path,13+rand()*5,.06+rand()*.3)
      if(j<4)lock(path.map(([x,y,z])=>[x+s*2,y-7,z+10]),.55,.56)
    }
    if(cropped){
      for(let j=0;j<11;j++){
        const t=j/10,s=side,w=ines?14:0
        lock([[s*42,201,6],[s*82,164,39-115*t],[s*92,112,26-120*t],
          [s*(95+w*Math.sin(t*8)),69,14-112*t],[s*80,ines?30:62,-45-63*t],
          [s*43,ines?17:65,-111]],16,.05+rand()*.38)
      }
      if(!man)for(let j=0;j<5;j++){
        const x=side*(76+j*2)
        lock([[x,143,61],[x,116,57],[x*1.16,89,37],[x*1.08,67,29],
          [x*1.22,ines?34:54,21],[x*1.1,ines?15:44,27]],j<2?.75:3+j,rand()*.6)
      }
      continue
    }
    // Vary the waves and length independently to break up the outline.
    for(let j=0;j<14;j++){
      const t=j/13, x=side*(101-95*t*t),z=-16-102*Math.sin(t*1.57)
      const end=(vale?157:mary?202:player?241:122)+rand()*36-30*(1-t)
      const swing=(mary?19:vale?12:7)*Math.sin(8*t+side)
      const path=[[x*.36,222,-56],[x*.82,170,z*.94-11],[x,102,z-6],[x+8*side,51,z-10],
        [x+swing,3,z-20],[x*1.1+side*13,-54,z-55],[x*1.18+swing,-94,z-58],
        [x*1.16-side*5,-end*.83,z-78],[x*1.24+swing,-end,z-81]]
      lock(path,22+rand()*6,.02+rand()*.24)
      for(let k=0;k<2;k++)lock(path.map(([x,y,z])=>[x+side*(6+rand()*6),y+rand()*7,z-13]),k?.77:4,.1+rand()*.42)
    }
    const tucked=player?side===1:vale?side===-1:kind==='clerk'&&side===1
    for(let j=0;j<9;j++){
      const t=j/8,s=side,x=s*(80+25*t),wave=mary?20:vale?14:7
      const end=(player?226:mary?187:vale?168:120)-rand()*39-(player?38*t:0)
      const bend=s*wave*Math.cos(t*3+side),fan=player?32*t:0
      const path=tucked?
        [[s*52,182,67],[s*81,134,51],[s*90,104,24],[x,91,-21],[x,49,-49],
         [x+s*18,0,-64],[x+s*24,-68,-91],[x+s*14,-end,-88]]:
        [[s*47,185,70],[s*79,140,63-28*t],[x+s*6,99,55-32*t],
          [x+bend,53,60-31*t],[x+s*wave,11,74-22*t],
          [x-bend,-35,player?131-25*t:108-20*t],[x+s*(wave+fan),-81,player?150-34*t:122-20*t],
          [x+bend+s*fan,-end*.8,player?145-40*t:122],[x-s*12+bend+s*fan,-end,player?136-38*t:126]]
      lock(path,11+rand()*6,.08+rand()*.38)
      for(let k=0;k<3;k++){
        const off=rand()*10-5
        lock(path.map(([x,y,z],i)=>[x+off+Math.sin(i+j)*3,y+rand()*5,z+9+k]),k===0?3.1:.62,.17+rand()*.54)
      }
    }
    if(player&&!tucked)for(let j=0;j<8;j++){
      const u=j/7
      lock([[-59,160,74],[-84,104,65],[-91-u*13,48,57],[-85-u*21,12,80],
        [-75-u*23,-34,146],[-80-u*15,-89,161],[-64-u*12,-147+u*22,163],
        [-77+u*14,-177+u*39,150]],j%2?.64:4+rand()*4,.19+rand()*.35)
    }
    for(let j=0;j<4;j++){
      const x=side*(76+j*2)
      lock([[x,138,62],[x*.96,105,55],[x*1.05,75,48],[x*.99,39,57],
        [x*1.13,19-j*6,62],[x*1.18,10-j*9,58]],j===2?2.3:.58,.2+rand()*.45)
    }
  }
  if(guide){
    core(0,68,-121,68,60,54)
    for(let j=0;j<22;j++){
      const a=j*Math.PI/11
      lock([0,.7,1.36,2,2.68,3.24].map(t=>[64*Math.cos(a+t*.52)*Math.sin(t),
        68+55*Math.sin(a+t*.52)*Math.sin(t),-121+56*Math.cos(t)]),14,rand()*.47)
    }
  }
  if(man)for(let j=-12;j<=12;j++){
    const x=j/12
    lock([[x*13,20,103],[x*34,17,105-10*x*x],[x*53,7-4*x*x,98-27*x*x],
      [x*48,-3,93-25*x*x]],4,.06+rand()*.26)
  }
  if(man)for(let j=-16;j<=16;j++){
    const x=j/16
    lock([[64*x,28*x*x+11,86-38*x*x],[56*x,-2,97-40*x*x],
      [43*x,-24,84-35*x*x],[29*x,-50+rand()*12,67-20*x*x]],8,rand()*.3)
  }
  const g=new T.BufferGeometry()
  for(const [name,data,size] of [['position',pos,3],['color',colors,3],['uv',uv,2]])
    g.setAttribute(name,new T.Float32BufferAttribute(data,size))
  g.setIndex(indices)
  g.computeVertexNormals()
  const simple=new T.BufferGeometry()
  for(const [name,attr] of Object.entries(g.attributes))simple.setAttribute(name,attr)
  simple.setIndex(distant)
  let material=surface
  if(player){
    const sway=swayingHair()
    material=sway.material
    head.userData.hair=sway.uniforms
  }
  const lod=new T.LOD()
  lod.addLevel(new T.Mesh(g,material),0)
  lod.addLevel(new T.Mesh(simple,material),2.85,.09)
  head.add(lod)
}
