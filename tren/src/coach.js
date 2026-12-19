import {lookout} from './lookout.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {fabric,plate,halo} from './materials.js'

export const bays=6
export const spacing=2.64
export const length=bays*spacing
export function coach(scene,room,doorHaze){
  const dining=room==='dining'
  const music=room==='music'
  const mats={}
  for(const key of ['walnut','pine','runner','curtain','plaster']){
    mats[key]=new T.MeshLambertMaterial({map:fabric(key)})
  }
  const brass=new T.MeshPhongMaterial({color:0xb2804a,specular:0xffd893,shininess:34})
  const ebony=new T.MeshLambertMaterial({color:0x25150f})
  const cloth=new T.MeshLambertMaterial({color:0xe2d2aa})
  const shade=new T.MeshBasicMaterial({color:0xffda94,map:fabric('silk')})
  const light=new T.MeshBasicMaterial({color:0xffedbd,map:shade.map})
  const gleam=new T.MeshBasicMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,opacity:.56,depthWrite:false})
  const green=new T.MeshLambertMaterial({color:0x10332a})
  const berry=new T.MeshLambertMaterial({color:0x9f1525})
  // In the mirror coach the windows hold a pale reflection instead of clear glass.
  const glass=room==='night'?new T.MeshBasicMaterial({color:0xb9cfe0,opacity:.34,transparent:true,depthWrite:false}):new T.MeshBasicMaterial({color:0x84bad1,opacity:.083,transparent:true,depthWrite:false})
  const iron=new T.MeshLambertMaterial({color:0x111319})
  const glow=new T.SpriteMaterial({map:halo,blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:.54})
  const batches=new Map()
  function add(geo,mat,x,y,z,tilt=0){
    geo.rotateX(tilt)
    geo.translate(x,y,z)
    if(!batches.has(mat)) batches.set(mat,[])
    batches.get(mat).push(geo)
  }
  function box(mat,x,y,z,w,h,d,r=0,tilt=0){
    add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),mat,x,y,z,tilt)
  }
  function cylinder(mat,x,y,z,top,bottom,h,n=12,tilt=0){
    add(new T.CylinderGeometry(top,bottom,h,n),mat,x,y,z,tilt)
  }
  function haloAt(x,y,z,size){
    const sprite=new T.Sprite(glow)
    sprite.scale.setScalar(size)
    sprite.position.set(x,y,z)
    scene.add(sprite)
    return sprite
  }
  function lamp(x,z){
    cylinder(brass,x,.835,z,.045,.104,.05)
    cylinder(brass,x,1.02,z,.016,.022,.35)
    cylinder(shade,x,1.244,z,.098,.162,.21,16)
    cylinder(brass,x,1.14,z,.164,.164,.014,16)
    cylinder(brass,x,1.35,z,.106,.106,.014,16)
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      const ray=new T.CylinderGeometry(.003,.004,.223,4)
      ray.rotateZ(-.294)
      ray.translate(-.13,0,0)
      ray.rotateY(a)
      add(ray,brass,x,1.244,z)
    }
    for(const [y,r] of [[.886,.056],[.918,.032],[1.103,.036],[1.377,.018]])
      cylinder(brass,x,y,z,r*.74,r,.028)
    haloAt(x*.96,1.21,z+.09,1.06)
    if(!music){
      const cast=new T.PlaneGeometry(.65,.58).rotateX(-Math.PI/2)
      add(cast,gleam,x*.932,dining?.84:.815,z)
    }
  }
  function seat(x,z,dir){
    // Keep the two marked seats at the height of the ticket and coat.
    const drop=room==='coach'&&x>0&&Math.abs(z+3.96)<1?0:.399
    box(ebony,x,.25,z,.99,.4,.65,.06)
    box(mats.pine,x,.47,z,1.014,.16,.74,.065)
    box(ebony,x,.955-drop/2,z-dir*.327,1.056,1.21-drop,.175,.078,-dir*.093)
    box(mats.pine,x,.952-drop/2,z-dir*.25,1.018,1.16-drop,.195,.091,-dir*.093)
    box(mats.pine,x,1.45-drop,z-dir*.233,1.036,.23,.25,.092)
    box(cloth,x,1.455-drop,z-dir*.096,.46,.216,.019,.008,-dir*.11)
    for(const sign of [-1,1]){
      box(ebony,x+sign*.499,.606,z,.065,.32,.57,.028)
      box(mats.walnut,x+sign*.499,.755,z,.084,.075,.62,.035)
      box(brass,x+sign*.499,.708,z,.072,.012,.58)
    }
  }
  function luggage(x,z,i){
    const leather=i%2?mats.walnut:ebony
    box(leather,x,2.156,z,.335,.251,.63,.045)
    for(const dz of [-.196,.196]) box(brass,x,2.156,z+dz,.342,.255,.027)
    box(ebony,x*.85,2.16,z,.065,.04,.19,.012)
  }
  if(room==='bridge'){
    lookout(scene)
    return {light,shade,glow}
  }
  if(music){
    box(ebony,0,.76,-5.94,2.14,1.52,.62,.069)
    box(mats.walnut,0,.835,-5.5,2.1,.16,.49,.02)
    for(let i=0;i<36;i++){
      box(cloth,-.944+i*.054,.935,-5.44,.051,.042,.308)
      if(![2,6].includes(i%7)) box(iron,-.918+i*.054,.975,-5.49,.031,.059,.197)
    }
    box(cloth,0,1.225,-5.58,.62,.4,.048,.015,-.12)
    // The first two phrases of Cecilia's draft, in steps from the bottom E.
    const phrases=[[1,-4,2,-4,0,3,1],[1,0,-1,1,0,-1,-3,-4]]
    phrases.forEach((notes,row)=>{
      const y=1.26-row*.16
      for(let i=0;i<5;i++)box(iron,0,y+i*.02,-5.53,.54,.002,.002)
      notes.forEach((step,i)=>{
        const x=-.226+i*.06
        for(let k=-2;k>=step;k-=2)box(iron,x,y+k*.01,-5.53,.037,.002,.002)
        add(new T.SphereGeometry(.012,8,4).scale(1,.74,.25).rotateZ(.32),iron,x,y+step*.01,-5.528)
        box(iron,x+.01,y+step*.01+.027,-5.528,.003,.054,.002)
      })
    })
    for(const side of [-1,1]) lamp(side*.84,-5.4)
    box(mats.curtain,0,.54,-4.73,.86,.11,.42,.042)
    for(const x of [-.34,.34])for(const z of [-4.88,-4.58])
      box(ebony,x,.25,z,.058,.5,.058)
  }
  box(ebony,0,-.047,0,3.55,.09,length)
  box(mats.plaster,0,2.765,0,3.55,.1,length)
  for(const side of [-1,1]){
    const x=side*1.724
    box(mats.walnut,x,.4,0,.12,.8,length)
    box(mats.walnut,x,2.31,0,.12,.81,length)
    box(ebony,x*.96,.8,0,.19,.07,length)
    box(brass,x*.95,.837,0,.18,.014,length)
    box(mats.walnut,x*.885,1.986,0,.43,.052,length)
    box(brass,x*.754,2.032,0,.024,.074,length)
    box(mats.walnut,x*.877,2.54,0,.54,.36,length)
    box(brass,x*.71,2.436,0,.026,.041,length)
    for(const dx of [.43,.54]) box(brass,side*dx,2.7,0,.03,.04,length)
  }
  for(let i=0;i<bays;i++){
    const z=(i+.5)*spacing-length/2
    for(let k=-1;k<=1;k++) box(mats.runner,0,.006,z+k*spacing/3,.99,.012,spacing/3)
    box(mats.walnut,0,2.68,z-spacing/2,3.5,.1,.123)
    box(brass,0,2.622,z-spacing/2,3.5,.014,.07)
    // Shallow barrel vault with dark ribs and inset brass fillets.
    for(const side of [-1,1]){
      for(let n=0;n<4;n++){
        const angle=(n+.5)*.188
        const x=side*(.51+1.12*Math.sin(angle)),y=1.588+1.12*Math.cos(angle)
        const strip=new T.BoxGeometry(.219,.033,spacing).rotateZ(-side*angle)
        add(strip,mats.plaster,x,y,z)
        add(new T.BoxGeometry(.219,.078,.145).rotateZ(-side*angle),ebony,x,y,z-spacing/2)
        add(new T.BoxGeometry(.219,.083,.035).rotateZ(-side*angle),brass,x,y,z-spacing/2)
      }
    }
    cylinder(ebony,0,2.68,z,.36,.31,.068,20)
    cylinder(brass,0,2.63,z,.32,.243,.06,20)
    cylinder(light,0,2.531,z,.234,.116,.162,24)
    cylinder(brass,0,2.437,z,.13,.097,.036,16)
    cylinder(light,0,2.402,z,.087,.054,.042)
    cylinder(brass,0,2.37,z,.061,.017,.039)
    for(let k=0;k<12;k++){
      const a=k*Math.PI/6
      const rib=new T.CylinderGeometry(.005,.005,.20,5).rotateZ(-.606)
      rib.translate(.178,0,0);rib.rotateY(a);add(rib,brass,0,2.531,z)
    }
    haloAt(0,2.43,z,1.6)
    for(const side of [-1,1]){
      const x=side*1.724
      box(mats.walnut,x,1.35,z-spacing/2,.141,1.14,.52)
      box(glass,x,1.37,z,.016,1.1,2.12)
      box(brass,x*.966,1.7,z,.026,.022,2.2)
      for(const sign of [-1,1]){
        box(ebony,x*.978,1.373,z+sign*1.061,.089,1.116,.08)
        for(let n=0;n<7;n++){
          const offset=n*.058
          cylinder(mats.curtain,x*.916+side*(n%2)*.026,1.397,z+sign*(.891+offset),.046,.045,1.12,8,sign*(n-3)*.029)
        }
        box(brass,x*.9,1.204,z+sign*1.084,.118,.055,.414)
        if(music){
          if(i===3&&side===-1)continue
          if(i>=1&&i<=4){
            seat(side*1.074,z+sign*.886,-sign)
            continue
          }
          box(mats.curtain,side*1.48,1.31,z+sign*.71,.16,2.62,1.41)
          for(let n=0;n<6;n++) cylinder(brass,side*1.26,1.06,z+sign*(.29+n*.17),.073,.073,1.5+n*.18)
        }else if(dining){
          box(mats.curtain,side*1.085,.5,z+sign*.886,.57,.165,.56,.061)
          box(ebony,side*1.085,.248,z+sign*.886,.38,.496,.4,.054)
          box(mats.curtain,side*1.085,.75,z+sign*1.14,.57,.755,.11,.049)
          cylinder(cloth,side*1.01,.861,z+sign*.264,.164,.152,.034)
          cylinder(brass,side*.8,.854,z+sign*.257,.009,.009,.254,6,Math.PI/2)
          cylinder(berry,side*1.319,.963,z+sign*.301,.05,.029,.078)
          cylinder(brass,side*1.319,.896,z+sign*.301,.006,.014,.089)
        }else seat(side*1.074,z+sign*.886,-sign)
      }
      if(music) continue
      if(dining){
        box(cloth,side*1.155,.809,z,1.008,.054,1.07,.024)
        box(cloth,side*.673,.605,z,.052,.442,1.073)
        box(mats.walnut,side*1.113,.388,z,.212,.776,.24)
      }
      box(mats.walnut,x*.82,.788,z,.62,.049,.608,.02)
      box(brass,x*.82,.757,z,.61,.018,.596)
      lamp(side*1.493,z)
      cylinder(cloth,side*1.25,.83,z+.115,.088,.088,.011)
      cylinder(cloth,side*1.25,.875,z+.115,.061,.042,.084)
      cylinder(ebony,side*1.25,.914,z+.115,.052,.052,.007)
      cylinder(brass,side*1.25,.916,z+.115,.062,.061,.004)
      cylinder(ebony,side*1.25,.919,z+.115,.056,.056,.003)
      add(new T.TorusGeometry(.027,.006,5,12),cloth,side*1.312,.881,z+.115)
      if((i+side)%3) luggage(x*.873,z+.284,i)
      for(let j=0;j<18;j++){
        const t=j/18
        const y=2.419-.111*Math.sin(Math.PI*t)
        const pos=z+(t-.5)*spacing
        add(new T.IcosahedronGeometry(.086,0),green,side*1.187,y,pos)
        if(j%2===0) add(new T.IcosahedronGeometry(.024,0),j%4?berry:light,side*1.113,y-.024,pos)
      }
    }
  }
  // The leaves run between the two faces of each end wall.
  const doors={}
  const sign=plate(dining?'COMEDOR':music?'SALÓN':room==='night'?'COCHE 03':'COCHE 01')
  const frost=new T.MeshPhongMaterial({color:0x93b0ce,transparent:true,opacity:.26,depthWrite:false})
  // Project the sightline through either end pane onto the distant landscape.
  // A fixed stripe on the glass would drift off the rails as the camera moves.
  if(doorHaze)frost.onBeforeCompile=shader=>{
    shader.uniforms.doorHaze=doorHaze.horizon
    shader.uniforms.condensation=doorHaze.condensation
    shader.fragmentShader='uniform vec4 doorHaze; uniform float condensation;\n'+shader.fragmentShader.replace('#include <fog_fragment>',`
      #include <fog_fragment>
      if (doorHaze.w > 0.0) {
        vec3 ray = -vViewPosition * mat3(viewMatrix);
        float depth = doorHaze.w - sign(ray.z) * cameraPosition.z;
        float height = cameraPosition.y + depth * ray.y / max(abs(ray.z), 0.001);
        // Clear the foreground sooner than the hills above the track.
        float haze = smoothstep(-2.22, -0.47, height) * (1.0 - smoothstep(-0.12, 4.3, height));
        gl_FragColor = mix(gl_FragColor, vec4(doorHaze.rgb, 1.0), haze);
      }
      // Briefly frost the panes as the adjacent car takes the place of the track.
      vec3 ice = doorHaze.rgb + .055 + .08 * normal.y;
      gl_FragColor = mix(gl_FragColor, vec4(ice, 1.), condensation);
    `)
  }
  for(const end of [-1,1]){
    const z=end*length/2
    const door=new T.Group()
    doors[end]=door
    door.position.z=z
    scene.add(door)
    function panel(mat,x,y,d,w,h,depth,r=.005){
      const m=new T.Mesh(new RoundedBoxGeometry(w,h,depth,1,r),mat)
      m.position.set(x,y,d);door.add(m)
    }
    box(mats.walnut,0,2.49,z,3.55,.6,.24)
    panel(mats.walnut,0,.535,0,1.08,1.07,.07)
    panel(mats.walnut,0,2.09,0,1.08,.205,.07)
    panel(frost,0,1.529,0,.67,.925,.016)
    for(const side of [-1,1]){
      for(const face of [-1,1]){
        box(mats.walnut,side*1.132,1.1,z+face*.101,1.285,2.2,.041)
        box(ebony,side*.518,1.115,z+face*.134,.064,2.23,.045)
        box(brass,side*.486,1.115,z+face*.145,.012,2.23,.029)
      }
      panel(mats.walnut,side*.436,1.53,0,.212,.936,.07)
      panel(brass,side*.334,1.53,0,.022,.958,.08)
      panel(brass,0,1.53+side*.46,0,.665,.023,.08)
      panel(brass,0,.543+side*.363,0,.676,.016,.076)
      panel(brass,side*.331,.543,0,.015,.73,.076)
      panel(brass,.414,1.093,side*.068,.029,.32,.029,.012)
      for(const h of [.954,1.232])panel(brass,.414,h,side*.05,.038,.039,.05)
      box(sign,0,2.38,z+side*.13,.704,.176,.025)
      for(const h of [.25,.95,1.095,1.985]){
        box(ebony,side*1.147,h,z-end*.149,1.023,.045,.032)
        box(brass,side*1.147,h,z-end*.17,1.023,.009,.008)
      }
      for(const x of [.65,1.64])box(ebony,side*x,1.109,z-end*.148,.043,1.78,.026)
      box(ebony,side*1.05,1.39,z-end*.153,.53,.787,.05)
      box(plate('026'),side*1.05,1.44,z-end*.187,.412,.124,.031)
    }
  }
  finish()
  function finish(){
  for(const [mat,parts] of batches){
    const mesh=mergeGeometries(parts.map(g=>g.index?g.toNonIndexed():g))
    scene.add(new T.Mesh(mesh,mat))
  }
  }
  return {light,shade,glow,glass,doors,gleam}
}
