import * as T from 'three'
import {person} from './people.js'
import {halo} from './materials.js'

const navy=0x14344a,gold=0xe2af65,steel=0x2a3849,snow=0xc4d6ec
export function station(){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.035,320)
  scene.background=new T.Color(0x233754)
  scene.fog=new T.FogExp2(0x435573,.017)
  const batches=new Map(),cube=new T.BoxGeometry(),wheel=new T.CylinderGeometry(.5,.5,1,18)
  const dummy=new T.Object3D()
  function part(geo,color,x,y,z,w,h,d,angle=0,lit=false){
    const key=[geo.id,color,lit].join('-')
    if(!batches.has(key))batches.set(key,{geo,mat:lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,roughness:.62,metalness:.16}),items:[]})
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,0,angle);dummy.updateMatrix()
    batches.get(key).items.push(dummy.matrix.clone())
  }
  const box=(...args)=>part(cube,...args)
  const light=(...args)=>part(cube,...args,0,true)
  function sign(text,x,y,z,w,h,ry=0){
    const c=document.createElement('canvas')
    c.width=1024;c.height=Math.round(1024*h/w)
    const a=c.getContext('2d')
    a.fillStyle='#0b2034';a.fillRect(0,0,c.width,c.height)
    a.strokeStyle='#dfb774';a.lineWidth=6;a.strokeRect(4,4,1016,c.height-8)
    a.textAlign='center';a.textBaseline='middle';a.fillStyle='#ffd997'
    a.font='bold '+Math.min(c.height*.74,1670/text.length)+'px monospace'
    a.fillText(text,512,c.height*.52,972)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}))
    mesh.position.set(x,y,z);mesh.rotation.y=ry;scene.add(mesh)
  }
  function bloom(x,y,z,size){
    const lamp=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xffbd68,blending:T.AdditiveBlending,depthWrite:false}))
    lamp.position.set(x,y,z);lamp.scale.setScalar(size);scene.add(lamp);return lamp
  }
  scene.add(new T.HemisphereLight(0xd3e8ff,0x61728e,1.92))
  const key=new T.DirectionalLight(0xffdca3,2.3)
  key.position.set(2,7,-4);scene.add(key)
  const fill=new T.PointLight(0xfff6ec,6,5)
  scene.add(fill)
  const pool=new T.PointLight(0xffb468,18,7)
  scene.add(pool)
  box(snow,0,-1.38,-105,135,.28,350)
  box(snow,4,-.21,-105,8,.42,254)
  box(steel,-2.1,1.35,11.37,1.47,2.68,.145)
  box(gold,-2.1,1.57,11.46,.93,.86,.06)
  light(0xffc168,-2.1,1.57,11.51,.84,.78,.04)
  for(const x of [-3.36,-.84]){
    light(0xff2105,x,.74,11.41,.23,.21,.1)
    const rear=bloom(x,.74,11.54,.95)
    rear.material.color.set(0xff240a)
  }
  for(let i=0;i<28;i++){
    const h=3+Math.sin(i*97)*2
    box(steel,-10,h/2,-i*9,5,h,7)
    for(let j=0;j<3;j++)light(0xffd499,-7.41,1.14,-i*9-2+j*1.6,.12,.86,.78)
  }
  box(steel,-3,-1.2,-105,10,.16,260)
  for(const x of [-2.93,-1.47])box(0x8695a6,x,-1.06,-105,.092,.13,258)
  for(let j=0;j<350;j++)box(0x554945,-2.2,-1.13,18-j*.71,2.7,.08,.22)
  box(gold,.44,.009,-105,.08,.012,254)
  for(let i=0;i<10;i++){
    const z=-23*i
    box(navy,-2.1,1.35,z,3.31,3.04,22.6)
    box(steel,-2.1,.02,z,3.39,.44,22.55)
    box(snow,-2.1,2.93,z,3.38,.15,22.6)
    box(steel,-2.1,1.2,z-11.5,2.92,2.8,.54)
    for(const y of [.84,2.53])box(gold,-.422,y,z,.04,.054,22.58)
    for(const end of [-1,1]){
      const bz=z+end*8
      box(steel,-2.1,-.45,bz,2.5,.4,3.92)
      for(const k of [-1,1]){
        for(const [x,r,col] of [[-1.3,.99,0x151c22],[-1.16,.75,steel],[-1.03,.24,0x8695a6]]){
          part(wheel,col,x,-.53,bz+k*1.21,r,.19,r,Math.PI/2)
        }
        box(snow,-1.08,-.12,bz+k*1.21,.36,.075,.86)
      }
      for(let k=0;k<6;k++)part(wheel,0x617084,-1,-.68+.077*k,bz,.47,.043,.47)
    }
    if(i===9){
      light(0xffddaa,-.39,1.9,z-7,.07,.66,2)
      for(let k=0;k<14;k++)box(0x0c1b2c,-.39,1.46,z-3+k*.47,.03,1.2,.19)
      bloom(-1.8,1,z-11.4,8)
      continue
    }
    for(let j=0;j<9;j++){
      const wz=z+8.7-j*2
      box(steel,-.401,1.72,wz,.07,1.23,1.7)
      light(j%4?0xffcf83:0xffaa57,-.35,1.72,wz,.03,1.11,1.58)
      box(steel,-.32,2.02,wz,.04,.03,1.59)
      for(let n=0;n<2;n++){
        const pos=wz+(n?.48:-.48)
        const lean=i===0&&j===6&&n===1
        part(wheel,0x613e33,-.31,lean?1.48:1.63,pos,.246,.28,.246)
        box(0x553633,-.31,1.29,pos,.06,.34,.34)
        if(lean)for(let a=-1;a<=1;a++)box(gold,-.285,1.64,pos+a*.08,.04,.12,.065)
        else box(0x573933,-.298,1.43,pos+(n?-.22:.22),.04,.095,.42,(n?-1:1)*.44)
      }
      for(const side of [-1,1]){
        box(0x6e3033,-.28,1.72,wz+side*.744,.072,1.15,.12)
        box(gold,-.224,1.72,wz+side*.744,.016,.076,.129)
      }
      box(steel,-.29,1.19,wz,.07,.16,1.65)
    }
    sign('0'+(9-i),-.28,1.76,z-8.68,.88,.79,Math.PI/2)
    const door=z-10
    if(i===8){
      light(0xffce88,-.38,1.31,door,.15,2.64,1.62)
      for(let k=0;k<3;k++){
        box(steel,.37-k*.25,.07+.15*k,door,.32,.12,1.36)
        box(snow,.37-k*.25,.14+.15*k,door,.32,.024,1.36)
      }
      bloom(.03,1.3,door,3)
    }else{
      box(steel,-.37,1.38,door,.06,2.56,1.44)
      light(0xffce88,-.31,1.8,door,.05,.8,.81)
    }
  }
  for(let i=0;i<250;i++){
    const z=16-i*.98
    box(0x64778a,3.96,.002,z,7.9,.005,.012)
    for(let j=0;j<3;j++)box(0x879eb6,.71+j*.114,.009,z,.07,.015,.10)
  }
  for(let i=0;i<10;i++){
    const z=-23*i
    for(let j=0;j<30;j++)box(0x344e60,-.395,.32+j*.014,z,.018,.006,22.58)
  }
  box(steel,6.39,5.57,-130,4.1,.15,197)
  for(let i=0;i<25;i++){
    const z=14-i*10
    box(steel,5.9,2.75,z,.2,5.5,.18)
    box(steel,5.14,5.35,z,6.52,.18,.25)
    box(steel,4.9,4.69,z,2.66,.127,.18,-.58)
    box(steel,3.9,2.14,z,.08,4.28,.08)
    box(steel,3.14,4.23,z,1.61,.075,.085)
    light(0xffd292,2.43,4.04,z,.4,.34,.39)
    bloom(2.43,4.04,z,3.8)
    box(0x654030,6.6,.45,z-3,.62,.12,2.8)
    box(0x654030,6.89,.74,z-3,.09,.6,2.8)
    for(const dz of [-1,1])box(steel,6.6,.22,z-3+dz,.18,.45,.14)
    const h=4+Math.random()*14
    box(steel,26,h/2-2,z,10,h,9)
    for(let k=1;k<h-3;k+=2.8)for(let l=-3;l<4;l+=2)light(0xffca83,20.95,k,z+l,.1,1,1)
  }
  sign('NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7',3.49,3.51,-160,5.86,.81)
  for(const {geo,mat,items} of batches.values()){
    const mesh=new T.InstancedMesh(geo,mat,items.length)
    items.forEach((m,i)=>mesh.setMatrixAt(i,m));scene.add(mesh)
  }
  const girl=person(scene,1.87,9,'player')
  const lamp=bloom(.1,1.59,-194,1)
  const flakes=new T.BufferGeometry(),coords=new Float32Array(4000*3)
  for(let i=0;i<coords.length;i++)coords[i]=Math.random()*32
  flakes.setAttribute('position',new T.BufferAttribute(coords,3))
  const snowfield=new T.Points(flakes,new T.PointsMaterial({color:0xf2f6ff,map:halo,size:.078,transparent:true,opacity:.86,depthWrite:false}))
  scene.add(snowfield)
  const shadows=new T.Mesh(new T.PlaneGeometry(1.2,1.8),new T.MeshBasicMaterial({map:halo,color:0x132437,opacity:.94,transparent:true,depthWrite:false}))
  shadows.rotation.x=-Math.PI/2;scene.add(shadows)
  const footprints=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0x879eb6}),24)
  scene.add(footprints)
  let t=0
  return (renderer,aspect,shot,u,dt)=>{
    t+=dt
    const ease=u*u*(3-2*u)
    const distances=[12,8,-4,-78,-146,-146,-193,-193,-194,-194]
    const z=T.MathUtils.lerp(distances[shot-1],distances[shot],u)
    const walking=shot<7&&shot!==5&&u<1
    girl.group.position.set(shot>=7?.83:1.87,shot===7?.11:0,z)
    girl.group.rotation.y=shot>=7?-1.57:Math.PI
    girl.animate(t*(shot===6?1.45:1),walking,shot===7?'step':'')
    girl.group.visible=shot<8
    shadows.position.set(girl.group.position.x,.02,z)
    lamp.position.z=-194+Math.sin(3*t)*.13
    const gust=Math.pow(Math.max(0,Math.cos(t*.73)),8)
    scene.fog.density=.015+gust*.009
    for(let i=0;i<24;i++){
      dummy.rotation.set(0,0,0)
      dummy.position.set(1.87+(i%2?.09:-.09),.014,-Math.floor(-z/.56)*.56+i*.56+.4)
      dummy.scale.set(.115*(1-i/26),.008,.244);dummy.updateMatrix();footprints.setMatrixAt(i,dummy.matrix)
    }
    footprints.instanceMatrix.needsUpdate=true
    cam.aspect=aspect;cam.fov=aspect<1?68:48;cam.updateProjectionMatrix()
    function aim(x,y,d,X,Y,Z){cam.position.set(x,y,d);cam.lookAt(X,Y,Z)}
    if(shot===1)aim(11-8*ease,25-19*ease,28,-1,1,-5)
    if(shot===2){
      const lift=T.MathUtils.smoothstep(u,.32,.76)
      const railZ=10.9-u*16.4
      aim(-.135+.69*lift,-.38+.97*lift,railZ,-1.06+1.16*lift,-.45+1.54*lift,railZ-1.7-3*lift)
      fill.position.set(-.11,.04,railZ-1.35)
    }
    if(shot===3)aim(2.62,1.58,z+2.64,.66,1.23,z-2)
    if(shot===4)aim(.88,1.59,z-2.45,2.67,1.33,z)
    if(shot===5)aim(2.9,1.59,z-1.76+.38*ease,1.87,1.37,z)
    if(shot===6){
      if(u<.23)aim(3,1.15,-153,3.5,3.35,-160)
      else aim(2.72,1.65,z+3,1,1.5,z-3.7)
    }
    if(shot===7)aim(2.4,1,-191.3,.22,1.28,-193.86)
    if(shot===8)aim(.88,1.36,-193.7,0,1.3,-194)
    if(shot===9)aim(.35,1.66,z-8*ease,5,1.45,z-8*ease)
    if(shot!==2)fill.position.set(1.42,2.04,z-1.29)
    pool.position.set(2.5,3.55,z-.88)
    snowfield.position.copy(cam.position).subScalar(16)
    for(let i=0;i<coords.length;i+=3){
      coords[i]=(coords[i]+dt*(.87+gust*3))%32
      coords[i+1]=(coords[i+1]+32-dt*(1.1+i%7*.19))%32
    }
    flakes.attributes.position.needsUpdate=true
    renderer.render(scene,cam)
  }
}
