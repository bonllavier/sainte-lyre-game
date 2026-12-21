import {stationPhone} from './stationPhone.js'
import {stationCrowd,trainWindow} from './stationCrowd.js'
import * as T from 'three'
import {stationHall} from './stationHall.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {person} from './people.js'
import {gait} from './stride.js'
import {scarfCloth} from './scarf.js'
import {hairMotion} from './hair.js'
import {halo} from './materials.js'
import {kit,texture,paving,skyPanel,enamel} from './railwayArt.js'

const enamelBlue=0x14344a,gold=0xcd9142,steel=0x1c2b3a,snow=0x99b5d7,black=0x0b1422
const halfTurn=Math.PI/2
export function station(){
  const scene=new T.Scene(),cam=new T.PerspectiveCamera(48,1,.035,108)
  scene.background=new T.Color(0x192e4d)
  scene.fog=new T.Fog(0x192e4d,12,83)
  const parts=kit(scene)
  const {part,beam,pipe,box,bulb,detail,finish}=parts
  const dummy=new T.Object3D()
  const face=new T.PlaneGeometry().rotateY(halfTurn)
  const windowMat=enamel('cover/coach')
  const panes=new T.MeshPhongMaterial({color:0x6f92be,transparent:true,opacity:.35,side:T.DoubleSide,depthWrite:false})
  const roof=new T.CylinderGeometry(.5,.5,1,20,1,false).rotateX(halfTurn)
  const globe=new T.SphereGeometry(.5,10,7)
  const clockFace=new T.CircleGeometry(.5,40)
  const lattice=new T.TorusGeometry(.5,.045,5,16)
  const signs=new Map()
  const signFaces=[0,halfTurn,Math.PI].map(angle=>new T.PlaneGeometry().rotateY(angle))
  function label(text,w,h){
    const c=document.createElement('canvas')
    c.width=text.length>15?1024:text.length>3?512:128;c.height=Math.round(c.width*h/w)
    const a=c.getContext('2d')
    a.fillStyle='#0b2034';a.fillRect(0,0,c.width,c.height)
    a.strokeStyle='#dfa95a';a.lineWidth=7;a.strokeRect(6,6,c.width-12,c.height-12)
    a.textAlign='center';a.textBaseline='middle';a.fillStyle='#ffdfaa'
    a.font='bold '+Math.min(c.height*.68,1.54*c.width/text.length)+'px Georgia'
    a.fillText(text,c.width/2,c.height*.54,c.width-32)
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    return new T.MeshBasicMaterial({map})
  }
  function sign(text,x,y,z,w,h,ry=0,draw=part){
    if(!signs.has(text))signs.set(text,label(text,w,h))
    draw(signFaces[ry/halfTurn],0xffffff,x,y,z,ry===halfTurn?1:w,h,ry===halfTurn?w:1,0,signs.get(text))
  }
  function clockMaterial(){
    const c=document.createElement('canvas');c.width=c.height=256
    const a=c.getContext('2d')
    a.fillStyle='#ffdeb0';a.fillRect(0,0,256,256)
    a.translate(128,128);a.fillStyle='#1f1a22'
    for(let i=0;i<60;i++){
      a.fillRect(i%5?-1.6:-4,-120,i%5?3:8,i%5?10:23)
      a.rotate(Math.PI/30)
    }
    for(const [time,w,h] of [[8.6/12,10,69],[.6,6,99]]){
      a.save();a.rotate(time*Math.PI*2);a.fillRect(-w/2,-h,w,h+13);a.restore()
    }
    a.fillStyle='#c02016';a.beginPath();a.arc(0,0,8,0,Math.PI*2);a.fill()
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
    return new T.MeshBasicMaterial({map,side:T.DoubleSide})
  }
  const dial=clockMaterial()
  function clock(x,y,z){
    part(clockFace,0xffffff,x,y,z,.97,.97,1,0,dial)
    part(lattice,gold,x,y,z,1.04,1.04,1)
    box(steel,x,y+.75,z,.066,.54,.07)
  }
  const glow=new T.SpriteMaterial({map:halo,color:0xffb86b,blending:T.AdditiveBlending,depthWrite:false,opacity:.85})
  const halos=[]
  function bloom(x,y,z,size){
    const lamp=new T.Sprite(glow)
    lamp.position.set(x,y,z);lamp.scale.setScalar(size);scene.add(lamp);halos.push(lamp);return lamp
  }
  scene.add(new T.HemisphereLight(0x98baf4,0x635065,1.24))
  const key=new T.DirectionalLight(0xb4d3ff,1.76)
  key.position.set(-3,7,-4);scene.add(key)
  const fill=new T.PointLight(0xffe1b7,4.1,4)
  const pool=new T.PointLight(0xffb565,14,6)
  scene.add(fill,pool)
  paving(scene)
  box(0x415374,0,-1.4,-100,200,.3,290)
  box(steel,4.7,-.58,-100,9.4,1.12,272)
  for(const x of [-2.1,-6.9,-11.7]){
    box(black,x,-1.23,-101,4.24,.16,272)
    for(const side of [-1,1]){
      box(0x8a92a3,x+side*.74,-1.06,-101,.092,.13,272)
      box(steel,x+side*.74,-1.12,-101,.18,.07,272)
    }
    for(let j=0;j<370;j++)box(0x56463b,x,-1.13,29-j*.71,2.7,.08,.22)
  }
  for(const x of [.08,.26,.49])box(x===.49?gold:snow,x,.006,-100,x===.49?.07:.145,.009,272)
  for(let i=0;i<1000;i++)box(0xaebccc,.67,.009,24-i*.255,.175,.011,.046)
  // The opposite concourse and the waiting rooms share the same masonry.
  stationHall(scene,parts)
  for(const x of [9.28,-15.4]){
    const side=Math.sign(x)
    for(let i=0;i<14;i++){
      const z=26-20*i
      box(steel,x+side*4.4,2.64,z,7.5,7.42,20)
      for(const [y,w,col] of [[6.42,8.68,steel],[6.55,8.79,snow]]){
        box(col,x+side*4,y,z,w,.135,20)
      }
      for(const k of [-1,1])box(snow,x+side*4+k*2,7.55,z,4.65,.21,20,-k*.46)
      for(const dz of [-6,2,6]){
        box(steel,x+side*4,8.6,z+dz,.6,1.84,.65)
        box(snow,x+side*4,9.53,z+dz,.76,.16,.82)
      }
    }
  }
  const carriages=new T.Group()
  scene.add(carriages)
  let doorGlow
  const cullCars=buildTrain()
  function buildTrain(){
    const {part,box,pipe,bulb,detail,finish}=kit(carriages)
    // The rear vestibule is the first thing visible above the tracks.
    for(const y of [.18,.91,2.56,2.78])box(gold,-2.1,y,11.313,3.29,.026,.028)
    for(const x of [-2.74,-1.46])box(gold,x,1.39,11.451,.023,2.49,.029)
    for(const y of [.29,1.02,2.47])box(gold,-2.1,y,11.451,1.28,.025,.028)
    for(const x of [-3.08,-1.12]){
      box(steel,x,-.23,11.51,.26,.26,.41)
      box(black,x,-.23,11.74,.49,.31,.08)
    }
    box(steel,-2.1,.03,11.57,1.62,.08,.44)
    box(snow,-2.1,.08,11.57,1.64,.031,.45)
    for(const x of [-2.26,-1.94])box(steel,x,1.57,11.54,.023,.78,.023)
    box(steel,-2.1,1.74,11.54,.85,.034,.023)
    // A roof with a curved crown and a clerestory over each carriage.
    const windows=Array.from({length:8},(_,i)=>{
      const geo=face.clone(),uv=geo.attributes.uv
      for(let k=0;k<uv.count;k++)uv.setX(k,(74+94*i+uv.getX(k)*94)/900)
      return geo
    })
    // Thirteen inset windows with different painted interiors, one draw per batch.
    const coachSkin=Array.from({length:3},(_,i)=>mergeGeometries(
      Array.from({length:13},(_,j)=>windows[(j+3*i)%8].clone().scale(1,2.88,1.482).translate(0,0,(6-j)*1.48))
    ))
    const redGlow=glow.clone();redGlow.color.set(0xff2912)
    for(const x of [-3.36,-.84]){
      box(steel,x,.68,11.38,.305,.3,.17)
      bulb(0xff2105,x,.68,11.48,.18,.18,.05)
      bloom(x,.68,11.55,1.2).material=redGlow
    }
    box(steel,-2.1,1.35,11.37,1.47,2.68,.145)
    box(gold,-2.1,1.57,11.46,.93,.86,.06)
    bulb(0xffac54,-2.1,1.57,11.51,.84,.78,.04)
    for(const x of [-3.09,-1.11])box(gold,x,1.31,11.35,.035,1.68,.042)
    const flange=new T.TorusGeometry(.392,.047,6,24).rotateY(halfTurn)
    for(let i=0;i<10;i++){
      const z=-23*i
      box(enamelBlue,-2.1,1.34,z,3.31,3.04,22.6)
      box(steel,-2.1,-.13,z,3.39,.44,22.55)
      part(roof,0x35415a,-2.1,2.84,z,3.41,.89,22.6)
      part(roof,snow,-2.1,2.9,z,3.42,.83,22.59)
      box(steel,-2.1,1.2,z-11.5,2.92,2.8,.54)
      for(const dx of [-1,1])box(steel,-2.1+dx*.63,3.26,z,.18,.074,21.7)
      for(const dz of [-8,-3,2,7]){
        box(steel,-2.1,3.32,z+dz,.82,.16,1.17)
        box(snow,-2.1,3.41,z+dz,.86,.052,1.22)
      }
      for(const y of [.09,.88,2.61,2.8])box(gold,-.392,y,z,.04,y===.88?.042:.021,22.58)
      for(const end of [-1,1]){
        const bz=z+end*8
        box(steel,-2.1,-.45,bz,2.5,.4,3.92)
        for(const k of [-1,1]){
          for(const [x,r,col] of [[-1.3,.99,0x151c22],[-1.16,.75,steel],[-1.03,.24,0x8695a6]]){
            pipe(col,x,-.53,bz+k*1.21,r,.19,r,halfTurn)
          }
          box(snow,-1.08,-.12,bz+k*1.21,.36,.075,.86)
        }
        box(0x323947,-.909,-.402,bz,.12,.14,3.1)
        for(let k=0;k<6;k++)pipe(0x617084,-.94,-.656+.062*k,bz,.39,.036,.39)
        // Only the rear bogies pass the rail-height dolly camera.
        if(i===0){
          for(const k of [-1,1]){
            const wheel=bz+k*1.21
            part(flange,0x626671,-1.065,-.536,wheel,1,1,1)
            pipe(0x344459,-.95,-.527,wheel,.32,.261,.32,halfTurn)
            pipe(0xa58865,-.801,-.527,wheel,.206,.064,.206,halfTurn)
            for(let n=0;n<6;n++)pipe(steel,-.763,-.527+.072*Math.sin(n*Math.PI/3),wheel+.072*Math.cos(n*Math.PI/3),.032,.028,.032,halfTurn)
            for(const dir of [-1,1])box(0x1e2936,-.881,-.468,wheel+dir*.195,.068,.337,.056)
            box(steel,-.88,-.66,wheel,.11,.062,.449)
            box(0x6f6359,-.89,-.247,wheel,.116,.086,.543)
          }
          for(const y of [-.704,-.30])box(steel,-.936,y,bz,.51,.074,.56)
        }
      }
      if(i===9){
        part(face,0xffffff,-.42,1.34,z,1,3,22.57,0,enamel('cover/engine'))
        continue
      }
      part(coachSkin[i%3],0xffffff,-.417,1.43,z,1,1,1,0,windowMat)
      for(let j=0;j<13;j++){
        const wz=z+(6-j)*1.48
        box(steel,-.38,.965,wz,.095,.053,1.26)
        box(snow,-.38,1,wz,.096,.022,1.24)
        detail(true)
        for(const side of [-1,1])box(gold,-.39,1.703,wz+side*.614,.038,1.32,.018)
        box(gold,-.39,2.415,wz,.042,.027,1.2)
        box(enamelBlue,-.39,2.094,wz,.049,.027,1.21)
        detail(false)
      }
      const door=z-10.4
      for(const end of [-1,1]){
        const dz=z+end*10.4
        box(black,-.418,1.36,dz,.093,2.76,1.57)
        box(0x14344a,-.36,1.4,dz,.034,2.56,1.38)
        for(const side of [-1,1]){
          box(gold,-.294,1.41,dz+side*.705,.048,2.61,.045)
          box(gold,-.238,1.22,dz+side*.762,.047,.95,.047)
        }
        if(i===8&&end===-1)continue
        box(gold,-.335,1.78,dz,.044,1.04,.85)
        bulb(0xfcbb67,-.303,1.78,dz,.034,.97,.78)
        for(const y of [.31,1.09])box(gold,-.321,y,dz,.039,.021,.86)
        for(const a of [-1,1])box(gold,-.321,.70,dz+a*.42,.039,.79,.021)
      }
      sign('0'+(9-i),-.24,2.57,z-9.39,.47,.29,halfTurn,part)
      if(i===8){
        part(face,0xffffff,-.30,1.46,door,1,2.36,1.39,0,new T.MeshBasicMaterial({map:texture('interior'),toneMapped:false}))
        for(let k=0;k<3;k++){
          box(steel,.37-k*.25,.07+.15*k,door,.32,.12,1.36)
          box(snow,.37-k*.25,.14+.15*k,door,.32,.024,1.36)
          box(gold,.54-k*.25,.12+.15*k,door,.025,.056,1.37)
        }
        doorGlow=bloom(.03,1.3,door,2)
      }
    }
    return finish()
  }
  // Glazed canopy with paired cast-iron ribs. Leave the track and the edge of
  // the platform open to falling snow, especially in the first crane shot.
  const glazing=new T.PlaneGeometry().rotateX(-halfTurn)
  const warm=new T.MeshBasicMaterial({color:0xffeac0})
  const bench=0x83402b
  for(let i=0;i<24;i++){
    const z=4-i*10
    pipe(steel,5.9,2.3,z,.21,4.6,.21)
    for(const [y,r,h,col] of [[.32,.42,.64,steel],[.67,.37,.08,gold],[.81,.28,.2,steel],[3.11,.27,.066,gold],[4.47,.37,.16,steel],[4.61,.42,.07,gold]]){
      pipe(col,5.9,y,z,r,h,r)
    }
    box(steel,5.54,4.76,z,7.95,.17,.24)
    for(const dir of [-1,1]){
      const left=dir===-1
      const w=left?4.24:3.42
      const angle=left?.24:-.29
      const point=k=>[5.9+dir*w*k,5.96-1.02*k]
      part(glazing,0x57719d,5.9+dir*w/2,5.45,z-5,w+.12,1,10,angle,panes)
      beam(steel,5.9,5.96,z,...point(1),.13,.2)
      for(let j=0;j<=4;j++){
        const [x,y]=point(j/4)
        box(steel,x,y,z-5,.075,.09,10)
        box(snow,x,y+.05,z-5,.084,.025,10)
        beam(steel,5.9+dir*w*(j-.5)/4,4.8,z,x,y,.067,.08)
      }
      for(let k=0;k<8;k++){
        const a=k*Math.PI/16,b=a+Math.PI/16
        beam(steel,5.9+dir*2.57*(1-Math.cos(a)),2.89+1.8*Math.sin(a),z,
          5.9+dir*2.57*(1-Math.cos(b)),2.89+1.8*Math.sin(b),.094,.115)
      }
      detail(true)
      for(const [off,h,d] of [[.39,4.28,.64],[.96,4.47,.29],[1.26,4.55,.146]]){
        part(lattice,0x996535,5.9+dir*off,h,z,d,d,d)
      }
      detail(false)
    }
    // Pendant with a frosted globe, copper shade and wire cage.
    const x=2.64
    pipe(steel,x,4.45,z,.048,.63,.048)
    pipe(gold,x,4.18,z,.23,.14,.23)
    pipe(steel,x,4.08,z,.63,.08,.63)
    pipe(gold,x,4.028,z,.6,.029,.6)
    part(globe,0xffffff,x,3.81,z,.45,.56,.45,0,warm)
    pipe(gold,x,3.52,z,.147,.095,.147)
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3
      pipe(steel,x+.19*Math.cos(a),3.8,z+.19*Math.sin(a),.016,.48,.016)
    }
    bloom(x,3.78,z,3.65)
    for(const dz of [-1,1]){
      box(steel,6.75,.22,z-3+dz,.088,.44,.53)
      box(steel,7.02,.74,z-3+dz,.069,.74,.108,-.12)
      box(steel,6.7,.69,z-3+dz,.67,.067,.082)
    }
    for(let j=0;j<5;j++){
      box(bench,6.46+j*.123,.46,z-3,.112,.082,2.84)
      box(bench,7+.012*j,.6+.108*j,z-3,.088,.095,2.83,-.12)
    }
    box(snow,7.05,1.115,z-3,.111,.035,2.86)
    // Fairy lights along the inner rail of the canopy.
    box(steel,1.79,4.84,z-5,.13,.19,10)
    for(let k=0;k<24;k++){
      const y=4.7-.38*Math.sin(k/24*Math.PI)
      box(0x102d29,1.8,y,z-k*10/24,.13,.128,.45)
      bulb(k%6?0xffbb53:0xfe3421,1.789,y-.08,z-k*10/24,.067,.085,.067)
    }
    if(i%3===0){
      box(steel,4.52,3.82,z,1.55,.56,.11)
      for(const dx of [-.61,.61])box(steel,4.52+dx,4.4,z,.03,.63,.036)
      sign('Zürich HB',4.52,3.82,z+.062,1.55,.56)
      sign('Zürich HB',4.52,3.82,z-.062,1.55,.56,Math.PI)
    }
    if(i%4===0)clock(6.96,3.68,z+.15)
  }
  box(steel,3.49,3.51,-160.1,5.98,.92,.18)
  for(const x of [1.26,5.71])box(steel,x,4.56,-160.1,.044,1.29,.044)
  sign('NOCTURNO 026 · SAINTE-LYRE · 20:40 · VÍA 7',3.49,3.51,-160,5.86,.81)
  const cull=finish()
  const backdrop=new T.Mesh(new T.PlaneGeometry(146,61),
    skyPanel('valle',0x849abd,scene.background))
  backdrop.material.depthWrite=false
  backdrop.renderOrder=-10
  scene.add(backdrop)
  const accent=new T.PointLight(0xffba76,5,4)
  scene.add(accent)
  const girl=person(scene,1.87,9,'player')
  const lamp=bloom(.1,1.59,-194,1.32)
  const flakes=new T.BufferGeometry(),coords=new Float32Array(4000*3)
  for(let i=0;i<coords.length;i++)coords[i]=Math.random()*32
  flakes.setAttribute('position',new T.BufferAttribute(coords,3))
  const snowMat=new T.PointsMaterial({color:0xe0efff,size:.054,transparent:true,opacity:.84,depthWrite:false})
  snowMat.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 snowUV=(gl_PointCoord-.5)*vec2(1.14,1.);
      snowUV.x-=snowUV.y*.33;
      diffuseColor.a*=1.-smoothstep(.04,.47,length(snowUV));
      #include <opaque_fragment>
    `)
  }
  const snowfield=new T.Points(flakes,snowMat)
  scene.add(snowfield)
  const shadows=new T.Mesh(new T.PlaneGeometry(1.2,1.8),new T.MeshBasicMaterial({map:halo,color:0x132437,opacity:.94,transparent:true,depthWrite:false}))
  shadows.rotation.x=-Math.PI/2;scene.add(shadows)
  const footprints=new T.InstancedMesh(new T.CylinderGeometry(.5,.5,1,8),new T.MeshBasicMaterial({color:0x344153}),24)
  scene.add(footprints)
  const people=stationCrowd(scene),windowShot=trainWindow(scene),phone=stationPhone(girl)
  let t=0
  // The playable platform: the controller (platformWalk.js) moves Cecilia and the camera.
  const stride=gait(girl),wool=scarfCloth(girl),locks=hairMotion(girl.head)
  const prints=[]
  let printIndex=0
  function walkFrame(renderer,aspect,dt,low,memo,walk){
    const {x,z,yaw}=walk
    const cecilia=girl.group
    // Her head turns towards whatever the controller asks her to look at.
    let look=null
    if(walk.look){
      const [lx,ly,lz]=walk.look
      const angle=Math.atan2(lx-x,lz-z)
      const yawOff=T.MathUtils.euclideanModulo(angle-yaw+Math.PI,2*Math.PI)-Math.PI
      look={yaw:yawOff,pitch:-Math.atan2(ly-1.5,Math.hypot(lx-x,lz-z))}
    }
    const phoneMemo=memo||walk.phone
    const step=stride(dt,{speed:walk.speed,turn:walk.turn,time:t,look,busy:!!phoneMemo||!!walk.talking,climb:walk.climb})
    cecilia.visible=true
    // While she climbs the steps of coach 01 her body moves ahead of the controller.
    const fx=Math.sin(yaw),fz=Math.cos(yaw)
    cecilia.position.set(x+fx*step.advance,-step.drop,z+fz*step.advance)
    cecilia.rotation.y=yaw
    phone(phoneMemo)
    stride.show(true,!phoneMemo)
    if(step.footfall&&walk.climb!=null)walk.onStep?.(step.footfall)
    else if(step.footfall){
      // A print in the snow under the foot that just landed.
      const side=step.footfall
      walk.onStep?.(side)
      prints[printIndex]=[x-Math.cos(yaw)*.09*side,z+Math.sin(yaw)*.09*side,yaw]
      printIndex=(printIndex+1)%24
    }
    girl.group.updateMatrixWorld(true)
    wool(dt,{breeze:.3+.12*walk.speed,time:t,move:[fx*walk.speed,fz*walk.speed]})
    locks(dt,{breeze:.5,gust:1+.45*Math.sin(t*1.7)+.3*Math.sin(t*4.3)})
    shadows.visible=true
    shadows.position.set(cecilia.position.x,.02,cecilia.position.z)
    footprints.visible=true
    for(let i=0;i<24;i++){
      const mark=prints[i]
      dummy.position.set(mark?.[0]??0,mark?.024:-5,mark?.[1]??0)
      dummy.rotation.set(0,mark?.[2]??0,0)
      dummy.scale.set(.096,.005,.176);dummy.updateMatrix();footprints.setMatrixAt(i,dummy.matrix)
    }
    footprints.instanceMatrix.needsUpdate=true
    lamp.position.z=-194+Math.sin(3*t)*.13
    const gust=Math.pow(Math.max(0,Math.cos(t*.73)),8)
    scene.fog.far=79-gust*10
    cam.aspect=aspect
    cam.fov=walk.view.fov+(aspect<1?20:0)
    cam.updateProjectionMatrix()
    cam.position.set(...walk.view.from)
    cam.lookAt(...walk.view.at)
    carriages.visible=true
    windowShot(cam,3,0,girl)
    people(cam,t,3,0,low,walk)
    if(!walk.spots){walk.spots=people.spots;walk.talkers=people.talkers;walk.attend=people.attend}
    fill.position.set(x+.6,2.04,z-1.29)
    pool.position.set(2.5,3.55,z-.88)
    accent.position.set(x+.8,2.26,z+1.26)
    snowfield.position.copy(cam.position).subScalar(16)
    for(let i=0;i<coords.length;i+=3){
      coords[i]=(coords[i]+dt*(.87+gust*3))%32
      coords[i+1]=(coords[i+1]+32-dt*(1.1+i%7*.19))%32
    }
    flakes.attributes.position.needsUpdate=true
    backdrop.position.set(0,-3,cam.position.z-62)
    for(const sprite of halos)sprite.visible=Math.abs(sprite.position.z-cam.position.z)<scene.fog.far
    cull(cam.position.z,low,true)
    cullCars(cam.position.z,low,true)
    renderer.render(scene,cam)
  }
  return (renderer,aspect,shot,u,dt,low,memo,walk)=>{
    t+=dt
    if(walk)return walkFrame(renderer,aspect,dt,low,memo,walk)
    const ease=u*u*(3-2*u)
    const distances=[12,8,-4,-78,-146,-146,-193,-193,-194,-194]
    const z=T.MathUtils.lerp(distances[shot-1],distances[shot],u)
    const walking=shot<7&&shot!==5&&u<1
    girl.group.position.set(shot>=7?.83:1.87,shot===7?.11:0,z)
    girl.group.rotation.y=shot>=7?-1.57:Math.PI
    girl.animate(t*(shot===6?1.45:1),walking,shot===7?'step':'')
    girl.body.rotation.x=0;girl.head.rotation.z=0
    phone(shot===5?memo:null)
    stride.show(false)
    girl.group.updateMatrixWorld(true)
    wool(dt,{breeze:shot===9?0:.35,time:t})
    locks(dt,{breeze:shot===9?0:.5,gust:1+.45*Math.sin(t*1.7)})
    girl.group.visible=shot<8
    shadows.visible=girl.group.visible
    shadows.position.set(girl.group.position.x,.02,z)
    lamp.position.z=-194+Math.sin(3*t)*.13
    const gust=Math.pow(Math.max(0,Math.cos(t*.73)),8)
    scene.fog.far=79-gust*10
    for(let i=0;i<24;i++){
      dummy.rotation.set(0,0,0)
      dummy.position.set(1.87+(i%2?.09:-.09),.024,-Math.floor(-z/.56)*.56+i*.56+.4)
      dummy.scale.set(.096*(1-i/26),.005,.176);dummy.updateMatrix();footprints.setMatrixAt(i,dummy.matrix)
    }
    footprints.instanceMatrix.needsUpdate=true
    cam.aspect=aspect;cam.fov=aspect<1?68:48;cam.updateProjectionMatrix()
    function aim(x,y,d,X,Y,Z){cam.position.set(x,y,d);cam.lookAt(X,Y,Z)}
    if(shot===1)aim(4.46-1.92*ease,10.24-6.55*ease,24-10*ease,-.92+ease,1.33,5.1-3.6*ease)
    if(shot===2){
      const lift=T.MathUtils.smoothstep(u,.28,.62)
      const railZ=10.88-u*8.5
      aim(-.19+.74*T.MathUtils.smoothstep(lift,.5,1),-.57+1.20*lift,railZ,-1.06+1.16*lift,-.67+1.76*lift,railZ-1.7-3*lift)
      fill.position.set(-.11,.04,railZ-1.35)
    }
    if(shot===3)aim(2.62,1.58,z+2.64,.66,1.23,z-2)
    if(shot===4)aim(.88,1.59,z-2.45,2.67,1.33,z)
    if(shot===5){
      const wide=T.MathUtils.smoothstep(aspect,1.15,1.34)
      // Leave room on the right for the waveform, or underneath on phones.
      const close=memo?memo.take:0
      const distance=1.88-.52*close-.09*ease+.11*(1-wide)
      aim(1.87+.64*distance,1.51,z-.77*distance,
        1.87-.29*wide,1.24+.185*close-.13*(1-wide),z-.23*wide)
    }
    if(shot===6){
      if(u<.23)aim(3,1.15,-153,3.5,3.35,-160)
      else aim(2.72,1.65,z+3,1,1.5,z-3.7)
    }
    if(shot===7)aim(2.4,1,-191.3,.22,1.28,-193.86)
    if(shot===8)aim(.88,1.36,-193.7,0,1.3,-194)
    carriages.visible=footprints.visible=shot!==9
    windowShot(cam,shot,u,girl)
    people(cam,t,shot,u,low)
    if(shot!==2)fill.position.set(1.42,2.04,z-1.29)
    pool.position.set(2.5,3.55,z-.88)
    if(shot===9){
      fill.position.set(-.98,2.23,cam.position.z+.88)
      pool.position.set(2.6,3.5,-194.7)
    }
    snowfield.position.copy(cam.position).subScalar(16)
    if(shot===9)snowfield.position.x=0
    for(let i=0;i<coords.length;i+=3){
      coords[i]=(coords[i]+dt*(.87+gust*3))%32
      coords[i+1]=(coords[i+1]+32-dt*(1.1+i%7*.19))%32
    }
    flakes.attributes.position.needsUpdate=true
    backdrop.position.set(0,-3,cam.position.z-62)
    accent.position.set(2.65,2.26,z+1.26)
    for(const sprite of halos)sprite.visible=Math.abs(sprite.position.z-cam.position.z)<scene.fog.far
    cull(cam.position.z,low,shot<4||shot===6||shot===7)
    if(carriages.visible)cullCars(cam.position.z,low,shot<4||shot===6||shot===7)
    else lamp.visible=doorGlow.visible=false
    renderer.render(scene,cam)
  }
}
