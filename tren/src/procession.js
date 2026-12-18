import * as T from 'three'
import {gust} from './scarf.js'
import {person} from './people.js'

export function procession(aurora){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(47,1,.03,230)
  scene.background=new T.Color(0x15253b)
  scene.fog=new T.FogExp2(0x42506b,.022)
  const sky=aurora(scene)
  scene.add(new T.HemisphereLight(0xc5dfff,0xaba3c6,1.23))
  const moon=new T.DirectionalLight(0x9acaff,1.9)
  moon.position.set(4,3,-6);scene.add(moon)
  const light=new T.PointLight(0xffac52,9,6),fill=new T.PointLight(0xffcf8d,4,6)
  scene.add(light,fill)
  const box=(parent,x,y,z,w,h,d,c,lit=false)=>{
    const m=new T.Mesh(new T.BoxGeometry(w,h,d),lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c}))
    parent.add(m);m.position.set(x,y,z);return m
  }
  const ground=new T.Group()
  scene.add(ground)
  ground.rotation.x=-.052
  box(ground,0,-.21,40,13,.4,108,0xb2cbe6)
  for(let i=0;i<42;i++){
    const side=i%2?1:-1
    const m=new T.Mesh(new T.ConeGeometry(10+i%6,14+i%13,7),new T.MeshStandardMaterial({color:i%3?0x9caec7:0x455372,flatShading:true}))
    m.position.set(side*(26+i%7*3),-8,i*4-40)
    scene.add(m)
    if(i<34&&i>2){
      const pine=new T.Mesh(new T.ConeGeometry(1,3+i%4,8),new T.MeshStandardMaterial({color:0x1c3944}))
      pine.position.set(side*((side>0?12:4)+i%3),1.32,i*2.45)
      ground.add(pine)
    }
  }
  const snow=[]
  for(let i=0;i<3000;i++)snow.push(Math.random()*26-13,Math.random()*16,Math.random()*115-15)
  const flakes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(snow,3)),new T.PointsMaterial({size:.036,color:0xedfaff}))
  ground.add(flakes)
  for(let x=-4;x<=4;x++)box(ground,x,.51,84,.09,1,.09,0x69402d)
  for(const y of [.4,1])box(ground,0,y,84,8.2,.1,.1,0x754532)
  const train=new T.Group()
  ground.add(train)
  box(train,0,1.7,-1.1,32,3.54,2,0x5c1928)
  for(const y of [.76,2.79])box(train,0,y,-.07,32,.06,.05,0xc29755)
  for(let i=-6;i<=6;i++)if(i)box(train,i*2.3,1.96,0,1.75,1.1,.08,0xffc576,true)
  box(train,0,1.62,0,1.34,2.33,.13,0xffd59a,true)
  const door=box(train,0,1.62,.11,1.36,2.35,.07,0x631d2d)
  for(let i=0;i<3;i++)box(train,0,.38-.14*i,.29+.24*i,1.41,.13,.37,0x313b4b)
  const cast=['guide','child','clerk','author','king','player','man','man','clerk','man'].map((k,i)=>{
    const a=person(ground,0,0,k)
    if(k==='man')a.group.scale.setScalar(1.08)
    return a
  })
  cast[4].head.getObjectByName('crown').rotation.z=.1
  const book=box(cast[3].group,0,1.16,.34,.32,.03,.21,0xf0dcb0)
  book.rotation.x=.38
  box(cast[3].group,.13,1.23,.3,.085,.14,.02,0xc6faff,true)
  const blanket=box(cast[5].group,0,1.2,-.015,.54,.39,.39,0x71283c)
  for(let i=-3;i<4;i++){
    box(blanket,i*.075,0,0,.01,.394,.397,0xb78168)
    if(Math.abs(i)<3)box(blanket,0,i*.08,0,.545,.012,.4,0xb78168)
  }
  const cookie=box(cast[6].arms[0],0,-.64,.12,.127,.078,.029,0xcf8530)
  cookie.rotation.z=.38
  const actorX=[0,-.36,.36,.83,-.8,0,.77,-.35,.42,.2]
  const gaps=[0,1.65,1.8,3.55,5.1,5.2,5.45,7,7.5,8.8]
  const blow=gust(ground,cast,cam,light,fill)
  const smooth=T.MathUtils.smoothstep
  return (renderer,aspect,film)=>{
    const {t,type}=film,arrival=type==='steps'
    cam.aspect=aspect;cam.fov=aspect<1?69:45;cam.updateProjectionMatrix()
    sky(t,!arrival,false)
    cast[5].scarf.visible=!arrival
    light.color.set(0xffac52);light.intensity=9
    cast[0].lantern.material.color.set(0xffbc45)
    flakes.position.y=-(t*.55%6)
    door.position.x=1.5*smooth(t,0,1.5)
    const z=arrival?0:Math.min(80,1+Math.max(0,t-7)*1.43)
    const end=smooth(t,58,65)
    cast.forEach((a,i)=>{
      const b=a.group
      b.visible=arrival?i===5:i===1||i===2&&t>3.5||i===0&&t>6||t>8+gaps[i]*.69
      const step=arrival?Math.min(3,Math.max(0,t-1)*1.5):0
      const dz=i===1?2.3*smooth(t,1.4,2.3)*(1-smooth(t,6,10)):i===2?1.8*smooth(t,3.5,5)*(1-smooth(t,6,10)):0
      const pos=arrival?(i===5?.2+step*.26+Math.max(0,t-3)*.9:.16):Math.max(.18,z-gaps[i]+dz+end*(gaps[i]-i%3*.46))
      const jump=i===1?Math.sin(Math.PI*smooth(t,1.5,2.4))*.43:0
      b.position.set(arrival?(i===0?-.4:.16):actorX[i]+end*((i-4)*.61-actorX[i]),arrival?(i===5?.42-step*.14:.43):(pos<.55?.34:-.083)+jump,pos)
      b.rotation.y=arrival?-.15:0
      a.animate(t*.79+i,arrival?i===5&&t>1:pos>.19&&t>7&&t<63)
      a.head.rotation.x=-(end*.5)+(i===3?.33*(1-end):0)
      if(i===3)a.arms.forEach(arm=>arm.rotation.x=-1.09+end*.99)
      if(i===1||i===2)a.arms[i===1?1:0].rotation.z=i===1?.35:-.43
      if(i===4)a.arms[1].rotation.z=1.72*(smooth(t,40,43)-smooth(t,44,46))
      if(i===6)a.arms[0].rotation.x=-1.07*(smooth(t,39,41)-smooth(t,48,50))
    })
    book.visible=t<59
    blanket.visible=!arrival&&t>43
    const lead=cast[0].group.position
    light.position.set(lead.x+.25,.84+lead.z*.052,lead.z+.39)
    fill.intensity=t>65?0:5
    const aim=(x,y,d,X,Y,D)=>{
      cam.position.set(x,y+d*.052,d);cam.lookAt(X,Y+D*.052,D)
      fill.position.set(x*.65,y+1+d*.052,d)
    }
    if(arrival)aim(1.7,1.22,4.3,0,1.14,1+t*.23)
    else if(t<12)aim(-1.22,1.17,z+3.1,-.14,.98,z)
    else if(t<30)aim(aspect<1?10:6,.44,z-3.52,0,1.44,z-4)
    else if(t<59)aim(.11,1.53,z-2.26,0,1.27,z-5.24)
    else aim(-1.32,.6,z+2.53,-1.25,1.38,z-.22)
    blow(film)
    if(type==='gust'){door.position.x=1.5;blanket.visible=false}
    renderer.render(scene,cam)
  }
}
