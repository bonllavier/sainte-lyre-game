import * as T from 'three'
import {fabric,halo} from './materials.js'
import {batchStatic,texture} from './railwayArt.js'
import {person} from './people.js'
import {sleeve} from './sleeve.js'
import {hairMotion} from './hair.js'
import {lens} from './lens.js'

// The workshop window at midnight. On the other side it is six in the evening: the patio
// where the song began, with the washing out and the kitchen lit. The light has to cross
// the glass, the table and the room before it reaches her hands.
const {smoothstep:smooth,lerp:mix,clamp}=T.MathUtils
const {sin,cos,PI,max,min,sqrt,abs}=Math
const W=2.6,H=1.45,sill=.9,top=sill+H
let seed=20261224
const rand=()=>(seed=seed*16807%2147483647)/2147483647

function paint(w,h,draw,repeat=true){
  const canvas=document.createElement('canvas')
  canvas.width=w;canvas.height=h
  draw(canvas.getContext('2d'),w,h)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
  if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}
function speckle(c,w,h,n,colors,r=2){
  for(let i=0;i<n;i++){
    c.fillStyle=colors[i%colors.length]
    c.beginPath();c.ellipse(rand()*w,rand()*h,rand()*r+.4,rand()*r+.4,0,0,7);c.fill()
  }
}
// Lime plaster painted over many times: brush marks, damp and a few old layers.
const plaster=(base,old,shade)=>paint(512,512,(c,w,h)=>{
  c.fillStyle=base;c.fillRect(0,0,w,h)
  for(let i=0;i<420;i++){
    c.strokeStyle=i%2?'rgba(255,240,200,.05)':'rgba(70,30,10,.045)'
    c.lineWidth=4+rand()*16;c.beginPath()
    const x=rand()*w,y=rand()*h;c.moveTo(x,y);c.quadraticCurveTo(x+40-rand()*80,y+40,x+60-rand()*120,y+90*rand());c.stroke()
  }
  for(let i=0;i<9;i++){
    const x=rand()*w,y=rand()*h
    c.fillStyle=i%3?shade:old;c.globalAlpha=i%3?.2:.7;c.beginPath()
    for(let k=0;k<13;k++){const a=k/13*PI*2,r=8+rand()*26;c.lineTo(x+cos(a)*r*1.4,y+sin(a)*r)}
    c.fill();c.globalAlpha=1
  }
  speckle(c,w,h,900,['rgba(60,25,8,.14)','rgba(255,245,215,.16)'])
})
const tiles=()=>paint(512,512,(c,w,h)=>{
  const n=4,q=w/n
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const x=i*q,y=j*q,v=rand()*16-8
    c.fillStyle='rgb('+((i+j)%2?[172+v,78+v*.7,52+v*.5]:[205+v,142+v,86+v*.8]).map(Math.round)+')'
    c.fillRect(x,y,q,q)
    // A cement tile with a star, worn where people walk.
    c.save();c.translate(x+q/2,y+q/2);c.globalAlpha=.34
    c.fillStyle=(i+j)%2?'#e6b478':'#8d3e2b'
    for(let k=0;k<8;k++){c.rotate(PI/4);c.beginPath();c.moveTo(0,0);c.lineTo(9,24);c.lineTo(0,45);c.lineTo(-9,24);c.fill()}
    c.restore()
    c.strokeStyle='rgba(70,36,24,.75)';c.lineWidth=2.5;c.strokeRect(x,y,q,q)
  }
  speckle(c,w,h,1500,['rgba(60,25,12,.17)','rgba(255,225,180,.15)'],3)
})
const brick=()=>paint(256,256,(c,w,h)=>{
  c.fillStyle='#b9a28a';c.fillRect(0,0,w,h)
  for(let j=0;j<16;j++)for(let i=-1;i<8;i++){
    const v=rand()*30
    c.fillStyle='rgb('+[165+v,86+v*.6,58+v*.5].map(Math.round)+')';c.fillRect(i*34+(j%2?17:0),j*16+1.5,31,13)
  }
})

const moonGLSL=`
  float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){return vn(p)*.52+vn(p*2.1+3.)*.26+vn(p*4.3+9.)*.14+vn(p*8.7+1.)*.08;}
  // q is measured in moon radii. Both windows show the same face.
  vec3 moon(vec2 q,vec3 sky){
    float r=length(q),face=.98-.3*smoothstep(.42,.68,fbm(q*1.5+4.2))-.07*vn(q*7.);
    float disc=smoothstep(1.02,.965,r);
    vec3 c=sky+vec3(.42,.55,.85)*(.34*exp(-r*.62)+.5*exp(-r*r*.38))*(1.-disc);
    return mix(c,vec3(1.5,1.44,1.26)*face*(1.-.16*r*r),disc);
  }`

// Night, snow and frost live in the glass. When it thaws there is another country behind.
function windowGlass(){
  return new T.ShaderMaterial({transparent:true,depthWrite:false,
    uniforms:{time:{value:0},melt:{value:0},moonlit:{value:0},valley:{value:texture('rail/aldeas')}},
    vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 p;uniform float time,melt,moonlit;uniform sampler2D valley;${moonGLSL}
      float flakes(vec2 q,float s,float v){
        q*=s;q.y+=time*v;q.x+=.35*sin(time*.5+floor(q.y)*1.7);
        vec2 i=floor(q),f=fract(q)-.5;float a=h1(i);
        f-=vec2(a-.5,h1(i+7.)-.5)*.62;
        return step(.66,a)*smoothstep(.05+.14*fract(a*7.),.0,length(f))*(.45+.55*fract(a*13.));
      }
      void main(){
        vec2 cell=vec2(${(W/3).toFixed(4)},${(H/2).toFixed(4)});
        vec2 e=abs(fract((p+vec2(${(W/2).toFixed(3)},${(H/2).toFixed(3)}))/cell)-.5)*2.;
        float corner=max(e.x,e.y)+.55*e.x*e.y,fern=fbm(mat2(.8,.6,-.6,.8)*p*13.+2.2*vec2(fbm(p*7.),fbm(p*7.+5.)))*.72+.28*fbm(mat2(.6,.8,-.8,.6)*p*41.);
        float up=clamp(p.y/${H}+.5,0.,1.);
        vec3 col=mix(vec3(.028,.062,.155),vec3(.006,.016,.055),up);
        col+=vec3(.05,.1,.2)*pow(fbm(p*1.7+vec2(time*.02,0.)),2.);
        if(moonlit>.5){
          // The same painted valley that ran past the coach, with the moon that is over Lima.
          vec2 at=vec2(.33+p.x*.225,.565+p.y*.585);
          vec3 view=texture2D(valley,at).rgb*1.25;
          float open=smoothstep(.0,.12,p.y+.03)*(1.-smoothstep(.06,.16,view.g));
          vec2 q=(p-vec2(.2,.41))/.098;
          col=mix(view,moon(q,view),max(open,smoothstep(1.5,1.,length(q))));
        }else{
          // A street lamp or two, lost in the storm.
          col+=vec3(.62,.27,.075)*(.55*exp(-14.*dot(p-vec2(-.84,-.36),p-vec2(-.84,-.36)))+.34*exp(-20.*dot(p-vec2(.63,-.25),p-vec2(.63,-.25))));
          float s=flakes(p,7.,1.3)*.75+flakes(p+3.7,13.,1.8)*.62+flakes(p+9.1,22.,2.4)*.5+flakes(p+5.3,36.,3.)*.36;
          col+=vec3(.62,.74,.98)*s;
        }
        float frost=smoothstep(moonlit>.5?1.3:.8,moonlit>.5?1.75:1.46,corner+(fern-.5)*1.1);
        vec3 ice=mix(vec3(.13,.22,.4),vec3(.52,.66,.92),fern);
        col=mix(col,ice*(.35+.75*fern),frost*.82);
        // The thaw opens from the middle, along the ferns of the frost.
        float d=length((p-vec2(-.02,-.12))*vec2(.72,1.05));
        float edge=melt*2.05-d-(fern-.5)*.62-(corner-1.)*.1;
        float open=smoothstep(0.,.13,edge)*step(.001,melt);
        float rim=smoothstep(-.16,.02,edge)*(1.-smoothstep(.02,.3,edge))*step(.001,melt);
        vec3 gold=vec3(1.7,.92,.34);
        col=mix(col,gold*(.35+.8*fern),rim*.75);
        float left=smoothstep(1.15,1.75,corner+(fern-.5)*1.2)*open*.6;
        gl_FragColor=vec4(mix(col,gold*(.4+.8*fern),open),max(1.-open,left)+rim*.12*open);
      }`})
}

function skyDome(sunDir,moonDir){
  const u={sunDir:{value:sunDir},moonDir:{value:moonDir},night:{value:0},time:{value:0}}
  const mesh=new T.Mesh(new T.SphereGeometry(60,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:u,
    vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec3 d;uniform vec3 sunDir,moonDir;uniform float night,time;${moonGLSL}
      void main(){
        vec3 v=normalize(d);float s=max(0.,dot(v,sunDir)),h=max(0.,v.y);
        vec3 day=mix(vec3(1.12,.5,.2),vec3(.2,.36,.6),smoothstep(0.02,.5,h));
        day=mix(day,vec3(.74,.42,.42),smoothstep(.02,.2,h)*(1.-smoothstep(.2,.55,h))*.6);
        day+=vec3(1.9,1.05,.42)*(pow(s,7.)*.32+pow(s,60.)*1.2);
        vec2 q=v.xz/(h+.12);float c=smoothstep(.44,.7,fbm(q*vec2(1.3,2.9)+vec2(time*.012,2.)));
        day=mix(day,vec3(1.5,.78,.42),c*.75);
        vec3 dark=mix(vec3(.1,.13,.27),vec3(.008,.02,.075),smoothstep(0.,.75,h));
        dark=mix(dark,vec3(.17,.23,.4),c*.34);
        vec3 right=normalize(cross(vec3(0,1,0),moonDir)),upw=cross(moonDir,right);
        if(dot(v,moonDir)>0.)dark=moon(vec2(-dot(v,right),dot(v,upw))/.052,dark);
        float st=h1(floor(v.xy*90.+v.z*31.));dark+=vec3(.8)*step(.9965,st);
        gl_FragColor=vec4(mix(day,dark,night),1.);
      }`}))
  mesh.frustumCulled=false
  return {mesh,u}
}

export function patioFilm(){
  const world=new T.Scene(),room=new T.Group(),yard=new T.Group()
  world.add(room,yard)
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(1,1,1,18),ball=new T.SphereGeometry(1,18,12)
  const mats=new Map()
  const tint=(c,roughness=.85,metalness=0)=>{
    const k=c+'/'+roughness+'/'+metalness
    if(!mats.has(k))mats.set(k,new T.MeshStandardMaterial({color:c,roughness,metalness}))
    return mats.get(k)
  }
  function put(parent,geo,m,x,y,z,w=1,h=1,d=1){
    const o=new T.Mesh(geo,m.isMaterial?m:tint(m))
    o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=o.receiveShadow=true;parent.add(o)
    return o
  }
  const box=(parent,m,...a)=>put(parent,cube,m,...a)
  // Boxes whose texture keeps its size in metres.
  function slab(parent,map,x,y,z,w,h,d,scale=2,extra={}){
    const g=new T.BoxGeometry(w,h,d),uv=g.attributes.uv
    ;[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]].forEach(([a,b],f)=>{for(let i=0;i<4;i++)uv.setXY(f*4+i,uv.getX(f*4+i)*a/scale,uv.getY(f*4+i)*b/scale)})
    return put(parent,g,new T.MeshStandardMaterial({map,roughness:.9,...extra}),x,y,z)
  }
  function glow(parent,x,y,z,size,color,opacity=1){
    const o=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
    o.position.set(x,y,z);o.scale.setScalar(size);parent.add(o)
    return o
  }
  const sunDir=new T.Vector3(),moonDir=new T.Vector3(.16,.6,-.78).normalize()
  const sky=skyDome(sunDir,moonDir)
  yard.add(sky.mesh)

  // ---- The patio ----
  const still=new T.Group();yard.add(still)
  const ochre=plaster('#dba04a','#c9c2a2','#7d4b22'),green=plaster('#3f8f86','#d8b06a','#1d4a48'),lime=plaster('#e9d3a5','#b5673c','#8a6a44')
  slab(still,tiles(),0,-.06,-6,11,.12,12,1.6)
  // Right wall, in full sun: ochre above and a painted dado below.
  slab(still,ochre,4.1,1.65,-6,.24,3.3,11.6);slab(still,green,3.955,.5,-6,.06,1,11.6)
  box(still,0xe8d9b0,3.95,1.02,-6,.05,.045,11.6)
  // Left wall, low, with the bougainvillea over it.
  slab(still,lime,-4.5,.75,-6,.24,1.5,11.6)
  // The house at the back, the kitchen door and its window.
  slab(still,lime,-2.5,1.55,-10.6,4.5,3.1,.3);slab(still,lime,.55,2.65,-10.6,2,.9,.3);slab(still,lime,.55,.45,-10.6,2,.9,.3)
  slab(still,lime,1.75,1.55,-10.6,.44,3.1,.3);slab(still,lime,2.5,2.65,-10.6,1.1,.9,.3);slab(still,lime,3.6,1.55,-10.6,1.1,3.1,.3)
  slab(still,green,-2.5,.45,-10.43,4.5,.9,.05);slab(still,green,.55,.42,-10.43,2,.84,.05)
  box(still,0xc97b46,0,3.16,-10.55,9,.13,.62)
  const kitchen=paint(512,384,(c,w,h)=>{
    const g=c.createRadialGradient(256,90,10,256,160,420);g.addColorStop(0,'#fff0b8');g.addColorStop(.5,'#f3b75c');g.addColorStop(1,'#a65a2a')
    c.fillStyle=g;c.fillRect(0,0,w,h)
    c.fillStyle='#fff6da66';for(let y=230;y<384;y+=26)for(let x=0;x<w;x+=26)c.fillRect(x+1,y+1,23,23)
    c.fillStyle='#6b3a1d';c.fillRect(20,150,470,11);c.fillRect(20,72,200,9)
    for(const [x,r,q] of [[60,30,'#8e2f25'],[134,24,'#2f6e74'],[202,34,'#c9c4b4'],[300,27,'#2f5d3a'],[372,33,'#b98a3a'],[448,23,'#8e2f25']]){
      c.fillStyle=q;c.fillRect(x-r,150-r*1.35,r*2,r*1.35);c.fillStyle='#3b1d10';c.fillRect(x-r*1.25,150-r*1.4,r*2.5,5);c.fillRect(x-4,150-r*1.62,8,8)
    }
    for(let i=0;i<5;i++){c.strokeStyle='#4a2614';c.lineWidth=5;c.beginPath();c.moveTo(292+i*42,20);c.lineTo(292+i*42,54);c.stroke();c.fillStyle=['#7a7468','#b46a34','#8a8377','#a5552c','#6e685e'][i];c.beginPath();c.arc(292+i*42,72,14+i%3*4,0,7);c.fill()}
    c.fillStyle='#fffbe0';c.beginPath();c.arc(256,34,15,0,7);c.fill()
  },false)
  const lit=new T.MeshBasicMaterial({map:kitchen})
  const pane=put(yard,new T.PlaneGeometry(2,1.3),lit,.55,1.55,-10.72);pane.castShadow=false
  const hall=put(yard,new T.PlaneGeometry(1.1,2.3),lit,2.5,1.15,-10.74);hall.castShadow=false
  for(const x of [-.45,.05,.55,1.05,1.55])box(still,0x2d6f6d,x,1.55,-10.42,.06,1.32,.06)
  for(const y of [.9,1.55,2.2])box(still,0x2d6f6d,.55,y,-10.42,2.06,.06,.06)
  box(still,0xe6d2a4,.55,.86,-10.3,2.3,.08,.34)
  for(const x of [1.96,3.04])box(still,0x7d3c22,x,1.15,-10.42,.09,2.34,.12)
  box(still,0x7d3c22,2.5,2.33,-10.42,1.17,.1,.12)
  // Bead curtain. Somebody has just gone through.
  const beads=Array.from({length:15},(_,i)=>{
    const g=new T.Group();g.position.set(2.02+i*.069,2.27,-10.36);yard.add(g)
    put(g,rod,[0xd8662f,0xe9b64a,0x2f8c87,0xb93a3a][i%4],0,-1.02,0,.013,2.04,.013)
    return g
  })
  // Roof: water tank, aerial, the rods of a second floor that will be built one day.
  const tank=put(still,rod,0x3f4650,-2.9,3.9,-11.3,.62,1.15,.62);put(still,new T.ConeGeometry(1,1,18),0x353b44,-2.9,4.62,-11.3,.62,.3,.62)
  for(const [x,z] of [[-4.1,-10.7],[-.7,-10.7],[1.3,-10.7],[3.8,-10.7]])for(const d of [-.06,.06]){put(still,rod,0x7c4a35,x+d,3.75,z,.014,1.15+d*2,.014)}
  put(still,rod,0x6d7078,.4,4.1,-11,.018,1.9,.018);for(let i=0;i<5;i++)box(still,0x6d7078,.4,4.35+i*.15,-11,.85-i*.13,.018,.018)
  const bricks=brick()
  for(const [x,z,w,h] of [[-7,-15,4,4.4],[-3.1,-17,3.4,3.7],[2.2,-16,4.2,4.9],[6.5,-14,3.6,4.1],[-9.5,-8,3,3.6]])slab(still,x<0&&w>3.8||x>6?bricks:x>0?green:ochre,x,h/2,z,w,h,2.6)
  for(const [x,y,z] of [[-6.4,3.2,-13.65],[1.5,3.4,-14.65],[3,3.4,-14.65],[-3.2,2.8,-15.65]])put(yard,cube,new T.MeshBasicMaterial({color:0xffc873}),x,y,z,.6,.7,.02)
  // Radio on a crate against the ochre wall, still warm from the sun.
  box(still,0x9a6233,3.2,.27,-4.7,.62,.54,.5);for(const y of [.12,.3,.48])box(still,0xb67a43,3.2,y,-4.44,.66,.1,.03)
  const radio=new T.Group();radio.position.set(3.18,.54,-4.66);radio.rotation.y=-.42;still.add(radio)
  box(radio,0x8c2f22,0,.15,0,.46,.3,.16);box(radio,0xe5cf9b,-.08,.15,.084,.25,.22,.01)
  for(let i=0;i<6;i++)box(radio,0x5d3a20,-.08,.07+i*.032,.091,.23,.008,.006)
  put(radio,cube,new T.MeshBasicMaterial({color:0xffdf8e}),.135,.21,.085,.13,.05,.01)
  for(const x of [.1,.17])put(radio,rod,0xe0c07a,x,.1,.09,.024,.02,.024).rotation.x=PI/2
  put(radio,rod,0xcfd2d6,.17,.52,-.02,.005,.55,.005).rotation.z=-.42
  // Geraniums in tins, a fern, a watering can.
  const leafy=[],bloom=[]
  function pot(x,z,r,h,color,flower){
    put(still,rod,color,x,h/2,z,r,h,r);put(still,rod,color,x,h,z,r*1.12,.05,r*1.12)
    for(let i=0;i<34;i++){const a=rand()*PI*2,q=sqrt(rand())*r*1.75;leafy.push([x+cos(a)*q,h+.08+rand()*r*2.1*(1-q/r/2.4),z+sin(a)*q,.05+rand()*.06])}
    if(flower)for(let i=0;i<15;i++){const a=rand()*PI*2,q=sqrt(rand())*r*1.6;bloom.push([x+cos(a)*q,h+.16+r*2.1*(1-q/r/3)*(.75+rand()*.4),z+sin(a)*q,.03+rand()*.03,flower])}
  }
  pot(3.45,-6.2,.21,.38,0xb5562f,0xd42a33);pot(3.5,-7.1,.18,.32,0x3f7b82,0xff6a78);pot(3.42,-8,.24,.44,0xb5562f,0xe23b2f)
  pot(-3.95,-5,.23,.42,0xb5562f,0xf2a02e);pot(-3.9,-6.1,.19,.34,0xc9a13d,0xd42a33);pot(-3.9,-8.8,.26,.5,0x9e4a2b,0xff7a52);pot(1.2,-10.05,.15,.26,0xc9a13d,0xd42a33);pot(-1,-10.05,.17,.3,0xb5562f,0xff6a78)
  for(let i=0;i<950;i++){
    const u=rand(),z=-1.2-u*8.2,h=1.45+.5*sin(z*1.3)*rand()-(rand()**2)*.95
    const list=i%4===0?leafy:bloom
    list.push([-4.4+rand()*.62-.15*(1.5-h),h+rand()*.24,z,.05+rand()*.045,i%5===1?0xff5fa8:i%5===2?0xc0206f:0xe22a86])
  }
  for(let i=0;i<300;i++){const z=-1-rand()*4.6;(i%4===0?leafy:bloom).push([3.98-rand()*.42,3.42-rand()**2*1.15,z,.05+rand()*.045,i%3?0xe22a86:0xff5fa8])}
  function scatter(list,material){
    const petal=new T.PlaneGeometry(1.7,1.7,1,1),m=new T.InstancedMesh(petal,material,list.length),o=new T.Object3D(),c=new T.Color()
    list.forEach(([x,y,z,r,color],i)=>{o.position.set(x,y,z);o.rotation.set(rand()*6,rand()*6,rand()*6);o.scale.setScalar(r);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,c.set(color||[0x3e7a35,0x5c9440,0x2e6233][i%3]))})
    m.castShadow=true;m.receiveShadow=false;yard.add(m)
    return m
  }
  const disc=paint(64,64,c=>{c.fillStyle='#fff';c.beginPath();c.ellipse(32,32,20,30,0,0,7);c.fill()},false)
  const sheer=()=>new T.MeshStandardMaterial({alphaMap:disc,map:disc,alphaTest:.5,side:T.DoubleSide,roughness:.8,emissive:0xffffff,emissiveIntensity:0})
  const foliage=sheer(),blossom=sheer()
  foliage.emissive.set(0x2c4a16);blossom.emissive.set(0x7a1238)
  scatter(leafy,foliage);scatter(bloom,blossom)

  // Washing: the light comes through it.
  const lineAt=x=>2.62-.2*(1-((x+.2)/4.2)**2),lineZ=x=>-6.7-.09*x
  for(let i=0;i<16;i++){const a=-4.3+i*.52,b=a+.52,pa=new T.Vector3(a,lineAt(a),lineZ(a)),pb=new T.Vector3(b,lineAt(b),lineZ(b)),s=put(still,rod,0xe8dcc0,0,0,0,.008,pa.distanceTo(pb)*1.02,.008);s.position.lerpVectors(pa,pb,.5);s.quaternion.setFromUnitVectors(T.Object3D.DEFAULT_UP,pb.sub(pa).normalize())}
  put(still,rod,0x7a4a2a,-4.2,1.35,-6.35,.045,2.7,.045)
  const cloths=[
    [-3.35,1.15,1.35,(c,w,h)=>{c.fillStyle='#f4e6d2';c.fillRect(0,0,w,h);c.fillStyle='#d9787a';for(let i=0;i<w;i+=32)for(let j=(i/32%2)*16;j<h;j+=32){c.beginPath();c.arc(i+8,j+8,4.6,0,7);c.fill()}}],
    [-2.1,.62,.66,'shirt'],
    [-1.2,.78,1.02,(c,w,h)=>{c.fillStyle='#4a8fa3';c.fillRect(0,0,w,h);c.fillStyle='#f3e3bd';for(let j=8;j<h;j+=30)c.fillRect(0,j,w,9)}],
    [1.32,.56,.72,'dress'],
    [2.42,1.3,1.2,(c,w,h)=>{c.fillStyle='#f8efdc';c.fillRect(0,0,w,h);c.fillStyle='#6fa58f';c.fillRect(0,h-34,w,8);c.fillRect(0,h-20,w,4)}]
  ].map(([x,w,h,art],n)=>{
    const map=paint(256,256,(c,cw,ch)=>{
      if(typeof art==='function')return art(c,cw,ch)
      if(art==='shirt'){
        c.beginPath();c.moveTo(62,8);c.lineTo(100,2);c.quadraticCurveTo(128,26,156,2);c.lineTo(194,8);c.lineTo(254,62);c.lineTo(216,100);c.lineTo(194,84);c.lineTo(194,252);c.lineTo(62,252);c.lineTo(62,84);c.lineTo(40,100);c.lineTo(2,62);c.closePath()
        c.fillStyle='#fffaf0';c.fill();c.save();c.clip();c.strokeStyle='#d3202b';c.lineWidth=44;c.beginPath();c.moveTo(50,30);c.lineTo(212,240);c.stroke();c.restore()
      }else{
        c.beginPath();c.moveTo(92,4);c.lineTo(108,4);c.quadraticCurveTo(128,40,148,4);c.lineTo(164,4);c.lineTo(168,96);c.lineTo(238,244);c.quadraticCurveTo(128,262,18,244);c.lineTo(88,96);c.closePath()
        c.fillStyle='#f0b93f';c.fill();c.save();c.clip();c.fillStyle='#fff3d2';for(let i=0;i<9;i++)for(let j=0;j<9;j++){c.beginPath();c.arc(i*30+(j%2)*15,j*30,4,0,7);c.fill()}c.fillStyle='#c4433a';c.fillRect(0,92,256,10);c.restore()
      }
    },false)
    const g=new T.PlaneGeometry(w,h,10,10),m=new T.Mesh(g,new T.MeshStandardMaterial({map,emissiveMap:map,emissive:0xffffff,emissiveIntensity:0,side:T.DoubleSide,roughness:.9,alphaTest:.5}))
    m.position.set(x,lineAt(x)-h/2+.02,lineZ(x));m.castShadow=true;yard.add(m)
    for(const d of [-.42,.42])box(still,0xb98a4e,x+d*w*.86,lineAt(x)+.01,lineZ(x)+.012,.018,.085,.022)
    return {m,h,rest:g.attributes.position.array.slice(),phase:n*1.9}
  })
  // Coloured bulbs over the patio. In the daylight they are only little glass beads.
  const bulbs=[]
  for(let k=0;k<2;k++)for(let i=0;i<17;i++){
    const a=i/16,x=mix(-4.4,3.95,a),z=k?mix(-9.9,-4.2,a):mix(-3.6,-9.6,a),y=3.15-.62*sin(PI*a)+.1*k,c=[0xff5a3c,0xffc24a,0x58c878,0x5aa8ff,0xff7ac0][i%5]
    bulbs.push({b:put(yard,ball,new T.MeshBasicMaterial({color:c}),x,y,z,.033,.045,.033),g:glow(yard,x,y,z,.42,c,0),c:new T.Color(c)})
    bulbs.at(-1).b.castShadow=false
  }

  // The girl, from behind. Everything she is looking at is spinning.
  const girl=new T.Group();girl.position.set(.24,0,-3.45);girl.rotation.y=PI+.24;yard.add(girl)
  const kid=person(new T.Group(),0,0,'player',{bag:false})
  const small=kid.head;girl.add(small);small.scale.setScalar(.86);small.position.set(0,.93,0)
  small.getObjectByName('beret').visible=false
  const skin=tint(0xc98d6c,.7),dress=new T.MeshStandardMaterial({map:paint(128,128,(c,w,h)=>{c.fillStyle='#e9b23f';c.fillRect(0,0,w,h);c.fillStyle='#fff2cc';for(let i=0;i<8;i++)for(let j=0;j<8;j++){c.beginPath();c.arc(i*16+(j%2)*8,j*16,2.2,0,7);c.fill()}}),roughness:.85,emissive:0xe9a23f,emissiveIntensity:0,side:T.DoubleSide})
  const skirt=new T.LatheGeometry([[.235,.44],[.21,.52],[.16,.64],[.112,.71],[.108,.76],[.122,.86],[.1,.93],[.045,.955]].map(a=>new T.Vector2(...a)),28),sp=skirt.attributes.position
  for(let i=0;i<sp.count;i++){const y=sp.getY(i),a=Math.atan2(sp.getZ(i),sp.getX(i)),k=1+.075*sin(a*9)*smooth(.68-y,0,.2);sp.setX(i,sp.getX(i)*k);sp.setZ(i,sp.getZ(i)*k*.82)}
  skirt.computeVertexNormals();put(girl,skirt,dress,0,0,0)
  put(girl,rod,0xc4433a,0,.735,0,.112,.032,.094);for(const d of [-1,1]){const b=put(girl,ball,0xc4433a,d*.045,.735,-.1,.045,.026,.014);b.rotation.z=d*.4;const tail=box(girl,0xc4433a,d*.022,.66,-.108,.02,.13,.006);tail.rotation.z=d*.14}
  put(girl,rod,skin,0,.96,0,.034,.09,.034)
  for(const d of [-1,1]){
    put(girl,rod,skin,d*.066,.3,0,.034,.36,.036);put(girl,rod,skin,d*.066,.17,0,.03,.2,.03)
    put(girl,rod,0xf6ecd8,d*.066,.1,0,.034,.1,.035);put(girl,ball,0x5b2a20,d*.066,.035,.03,.043,.036,.08)
    put(girl,ball,dress,d*.118,.88,0,.055,.06,.055)
  }
  const armGeo=new T.CylinderGeometry(.021,.026,1,10);armGeo.translate(0,-.5,0)
  const arms=[-1,1].map(d=>{
    const a=new T.Group();a.position.set(d*.135,.875,0);girl.add(a)
    put(a,armGeo,skin,0,0,0,1,.19,1);const f=new T.Group();f.position.y=-.19;a.add(f);put(f,armGeo,skin,0,0,0,.86,.18,.86);put(f,ball,skin,0,-.2,0,.024,.036,.02)
    return {a,f}
  })
  const string=put(girl,rod,0xf3e6c6,.17,.45,.16,.004,.34,.004);string.rotation.x=.1
  const locks=hairMotion(small)
  const ribbonKnot=put(small,ball,0xd8343a,0,.13,-.135,.05,.03,.02);ribbonKnot.castShadow=false

  // One top on the tiles and one on the table: the same grandfather made them.
  const topGeo=new T.LatheGeometry([[0,0],[.012,.027],[.081,.10],[.085,.12],[.065,.14],[.019,.15],[.015,.18],[0,.18]].map(a=>new T.Vector2(...a)),28)
  function spinner(parent,x,y,z,size,worn){
    const g=new T.Group(),i=new T.Group();g.position.set(x,y,z);g.scale.setScalar(size);g.add(i);parent.add(g)
    put(i,topGeo,worn?0xa9623a:0xc9622d,0,0,0)
    for(const [h,c] of [[.109,0x13595b],[.122,0xffd669]]){const b=put(i,new T.TorusGeometry(.083,.006,6,28),worn?new T.Color(c).multiplyScalar(.7).getHex():c,0,h,0);b.rotation.x=PI/2}
    box(i,0x573023,0,.146,.033,.015,.008,.053)
    return (t,sway)=>{i.rotation.y=t*31;g.rotation.set(sway*cos(t*2.3),0,sway*sin(t*2.3));g.position.set(x+.05*sway*8*sin(t*.5),y,z+.05*sway*8*cos(t*.43))}
  }
  const yardTop=spinner(yard,-.36,0,-4.35,1.25),deskTop=spinner(room,-.22,.77,.52,.95,true)

  // Steam from the kitchen, petals over the patio.
  const steam=Array.from({length:9},(_,i)=>{const s=glow(yard,.1,2.2,-10.1,1,0xffd9a0,.2);s.material.blending=T.NormalBlending;s.material.map=halo;s.userData.p=i/9;return s})
  const petals=new T.InstancedMesh(new T.PlaneGeometry(.055,.075),new T.MeshStandardMaterial({color:0xff7fb8,emissive:0xc02a6a,emissiveIntensity:.35,side:T.DoubleSide}),70),fall=Array.from({length:70},()=>[rand(),rand(),rand(),rand()])
  petals.frustumCulled=false;yard.add(petals)

  // ---- The workshop ----
  const wood=fabric('walnut'),wall=plaster('#8a6a4c','#6d4a30','#3a2416')
  const shell=new T.Group();room.add(shell)
  slab(shell,wall,-2.8,1.4,.02,3,3.4,.26);slab(shell,wall,2.8,1.4,.02,3,3.4,.26)
  slab(shell,wall,0,sill/2-.05,.02,W,sill+.1,.26);slab(shell,wall,0,top+.45,.02,W,.9,.26)
  slab(shell,wood,0,sill+.012,.1,W+.24,.05,.42,1);slab(shell,wood,0,-.05,2,8,.1,5,1.4);slab(shell,wood,0,2.95,2.2,8,.1,4.6)
  slab(shell,wood,-4,1.4,2.1,.1,3.4,4.9);slab(shell,wood,4,1.4,2.1,.1,3.4,4.9);slab(shell,wood,0,1.4,4.4,8,3.4,.1)
  const frame=new T.MeshStandardMaterial({map:wood,color:0xd8b48c,roughness:.6})
  for(const x of [-W/2,-W/6,W/6,W/2])box(shell,frame,x,sill+H/2,.03,abs(x)>1?.1:.055,H+.06,.09)
  for(const y of [sill,sill+H/2,top])box(shell,frame,0,y,.03,W+.06,y===sill+H/2?.045:.085,.09)
  // Workbench.
  slab(shell,wood,0,.74,.6,2.7,.06,.82,1.1);for(const x of [-1.25,1.25])box(shell,0x4a2817,x,.36,.6,.09,.7,.6)
  put(shell,rod,0xd8cdb6,-.98,.78,.62,.17,.012,.17);put(shell,rod,0xb5651f,-.98,.85,.62,.105,.13,.105);put(shell,ball,0x8a4214,-.98,.915,.62,.128,.07,.128)
  for(let i=0;i<7;i++)put(shell,ball,i%2?0x5d8a2a:0xb8322a,-.98+.09*cos(i*2.4),.965-.01*(i%3),.62+.09*sin(i*2.4),.012,.009,.012)
  put(shell,rod,0xe8dfcf,.98,.82,.42,.05,.1,.05);put(shell,rod,0x3a1c10,.98,.868,.42,.044,.004,.044)
  const lamp=new T.Group();lamp.position.set(-.62,.77,.3);room.add(lamp)
  put(lamp,rod,0xc99a4a,0,.02,0,.09,.04,.09);put(lamp,rod,0xc99a4a,0,.2,0,.085,.035,.085)
  const signal=put(lamp,rod,new T.MeshBasicMaterial({color:0x4dff8a}),0,.11,0,.068,.14,.068);signal.castShadow=false
  const hoop=put(lamp,new T.TorusGeometry(.055,.006,8,20),0xc99a4a,0,.26,0);hoop.castShadow=false
  const signalGlow=glow(lamp,0,.11,.03,.5,0x3dff86,.5),signalLight=new T.PointLight(0x4dff8a,.35,1.6);signalLight.position.set(0,.2,.12);lamp.add(signalLight)
  batchStatic(still);batchStatic(shell)
  // Merged pieces lose their shadow flags.
  for(const g of [still,shell])g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
  const pane2=windowGlass(),glass=new T.Mesh(new T.PlaneGeometry(W,H),pane2)
  glass.position.set(0,sill+H/2,.0);glass.renderOrder=5;room.add(glass)

  // The shafts. Every point of the air asks whether it can see the sun through a pane.
  const inPane=`
    uniform vec3 sunDir;
    float lit(vec3 q){
      vec2 a=(q+sunDir*(q.z/max(.05,-sunDir.z))).xy-vec2(0.,${(sill+H/2).toFixed(3)});
      vec2 cell=vec2(${(W/3).toFixed(4)},${(H/2).toFixed(4)}),e=abs(fract((a+vec2(${(W/2).toFixed(3)},${(H/2).toFixed(3)}))/cell)-.5)*2.;
      vec2 o=smoothstep(vec2(${(W/2).toFixed(3)},${(H/2).toFixed(3)}),vec2(${(W/2-.05).toFixed(3)},${(H/2-.05).toFixed(3)}),abs(a));
      return o.x*o.y*smoothstep(1.,.86,e.x)*smoothstep(1.,.88,e.y);
    }`
  const air={sunDir:{value:sunDir},gain:{value:0},time:{value:0},pixel:{value:1}}
  const shafts=new T.Mesh(new T.PlaneGeometry(6,3.6),new T.ShaderMaterial({uniforms:air,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:'varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}',
    fragmentShader:`varying vec3 w;uniform float gain,time;${inPane}${moonGLSL}
      void main(){
        vec3 r=normalize(w-cameraPosition),q=w;float len=w.z/max(.05,-r.z),st=len/18.,sum=0.;
        q+=r*st*h1(gl_FragCoord.xy*.71);
        for(int i=0;i<18;i++){sum+=lit(q)*(.55+.9*vn(q.xy*3.+vec2(q.z*3.-time*.08,time*.05)));q+=r*st;}
        gl_FragColor=vec4(vec3(1.,.64,.27)*sum*st*gain*.15,1.);
      }`}))
  shafts.position.set(0,1.4,1.18);shafts.renderOrder=7;room.add(shafts)
  const specks=new Float32Array(420*3);for(let i=0;i<specks.length;i+=3){specks[i]=rand()*3-1.5;specks[i+1]=.75+rand()*1.7;specks[i+2]=.05+rand()*1.7}
  const motes=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(specks,3)),new T.ShaderMaterial({uniforms:air,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`uniform float time,pixel;varying float a;${inPane}
      void main(){vec3 q=position;float n=q.x*37.+q.z*51.;q+=vec3(.05*sin(time*.23+n),.07*sin(time*.17+n*1.7),.05*cos(time*.2+n));a=lit(q)*(.45+.55*sin(time*.9+n*3.));vec4 v=viewMatrix*vec4(q,1.);float near=-v.z;a*=smoothstep(.35,1.1,near);gl_PointSize=min(pixel*.012,pixel*(.006+.005*fract(n))/near);gl_Position=projectionMatrix*v;}`,
    fragmentShader:'varying float a;uniform float gain;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(vec3(2.6,1.7,.75)*smoothstep(.5,.0,d)*a*gain,1.);}'}))
  motes.frustumCulled=false;motes.renderOrder=8;room.add(motes)

  // Cecilia, by the window, with the guitar.
  const ceci=person(room,0,0,'player',{bag:false}),tresses=hairMotion(ceci.head)
  ceci.head.getObjectByName('beret').visible=false
  ceci.group.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
  const hands=[-1,1].map(d=>sleeve(ceci,d,0x802732,false))
  const guitar=new T.Group();ceci.body.add(guitar)
  const outline=new T.Shape();outline.moveTo(-.245,0)
  outline.bezierCurveTo(-.25,.2,-.03,.2,.02,.125);outline.bezierCurveTo(.07,.09,.19,.165,.215,.05);outline.lineTo(.215,-.05)
  outline.bezierCurveTo(.19,-.165,.07,-.09,.02,-.125);outline.bezierCurveTo(-.03,-.2,-.25,-.2,-.245,0)
  const bodyGeo=new T.ExtrudeGeometry(outline,{depth:.085,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2,curveSegments:20});bodyGeo.translate(0,0,-.0425)
  put(guitar,bodyGeo,[tint(0xcf8a3e,.42),tint(0x5a2813,.4)][0],0,0,0).material=[tint(0xd69547,.42),tint(0x5a2813,.4)]
  put(guitar,rod,0x24100a,.055,0,.05,.045,.004,.045).rotation.x=PI/2;box(guitar,0x35190e,-.12,0,.052,.028,.13,.012)
  box(guitar,0x3a1c10,.34,0,.045,.34,.047,.026);box(guitar,0x5a2813,.565,0,.034,.13,.066,.022).rotation.y=.18
  for(let i=0;i<6;i++){box(guitar,0xf6e6c0,.2,(i-2.5)*.0068,.064,.64,.0011,.0011);put(guitar,rod,0xd8b36a,.525+(i%3)*.038,(i<3?1:-1)*.044,.03,.007,.02,.007)}
  const fret=new T.Group();fret.position.set(.375,0,.05);guitar.add(fret)
  for(let i=0;i<4;i++){const f=put(fret,new T.CapsuleGeometry(.0105,.05,4,8),0xd59d77,-.036+i*.024,.004-i*.003,.012);f.rotation.z=-.12+i*.05;f.rotation.x=.35}
  put(fret,ball,0xd59d77,.004,-.038,-.012,.05,.026,.034)
  guitar.position.set(-.06,.045,.235);guitar.rotation.set(-.14,.1,.27)
  // At six in the morning she holds up the phone instead, with the cap on.
  const cap=person(new T.Group(),0,0,'guide').head.getObjectByName('cap');ceci.head.add(cap)
  const screenRT=new T.WebGLRenderTarget(420,860,{type:T.HalfFloatType,samples:4}),phone=new T.Group();room.add(phone)
  box(phone,tint(0x14161d,.35,.4),0,0,0,.104,.212,.011)
  const screen=put(phone,new T.PlaneGeometry(.095,.194),new T.MeshBasicMaterial({map:screenRT.texture,toneMapped:false}),0,0,.0065);screen.castShadow=false
  const badge=put(phone,new T.PlaneGeometry(.082,.0205),new T.MeshBasicMaterial({map:paint(512,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(8,14,34,.62)';c.beginPath();c.roundRect(0,8,w,112,54);c.fill();c.fillStyle='#fff';c.font='600 56px system-ui,sans-serif';c.textAlign='center';c.fillText('Abuelita ❤️',256,83)},false),transparent:true}),0,.078,.0072);badge.castShadow=false
  const fingers=[-1,0,1,2].map(i=>put(phone,ball,0xd59d77,.054,-.03+i*.023,-.002,.013,.012,.021));put(phone,ball,0xd59d77,-.04,-.082,.012,.016,.034,.012).rotation.z=-.5

  // ---- Light ----
  const sun=new T.DirectionalLight(0xffb45e,0);sun.castShadow=true;world.add(sun,sun.target)
  sun.target.position.set(0,1,-3.6);sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.025;sun.shadow.radius=2.4
  Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-7,near:1,far:44})
  const ambient=new T.HemisphereLight(0x8fa8ff,0x4a2a18,.3);world.add(ambient)
  const stove=new T.PointLight(0xff8a3c,3,8,1.5);stove.position.set(-1.7,1,2.75);room.add(stove)
  const bounce=new T.PointLight(0xffb866,0,4.5,1.5);bounce.position.set(0,1.05,.85);room.add(bounce)
  const kitchenLight=new T.PointLight(0xffb45a,0,7,1.6);kitchenLight.position.set(1.3,1.6,-9.7);yard.add(kitchenLight)
  const phoneLight=new T.PointLight(0x9fc0ff,0,1.2);room.add(phoneLight)
  const picture=lens({cut:.95,strength:.5}),cam=new T.PerspectiveCamera(42,1,.05,120),far=new T.PerspectiveCamera(54,420/860,.05,120)
  far.position.set(-.2,1.35,-3.4);far.lookAt(far.position.clone().add(new T.Vector3(.12,.43,-.88)))
  const o=new T.Object3D(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  let now=0

  function yardAt(night,t,dt){
    sky.u.night.value=night;sky.u.time.value=t
    for(const c of cloths){
      const p=c.m.geometry.attributes.position,a=reduced?.25:1
      for(let i=0;i<p.count;i++){
        const x=c.rest[i*3],y=c.rest[i*3+1],hang=(c.h/2-y)/c.h
        p.setZ(i,a*hang*(.13+.12*sin(t*1.25+c.phase+x*2.4)+.045*sin(t*2.9+x*5+y*4+c.phase)))
        p.setX(i,x+a*hang*.05*sin(t*.9+c.phase))
      }
      p.needsUpdate=true;c.m.geometry.computeVertexNormals()
      c.m.material.emissiveIntensity=night?.02:.46
    }
    foliage.emissiveIntensity=night?.02:.75;blossom.emissiveIntensity=night?.03:.9;dress.emissiveIntensity=night?0:.16
    for(const {b,g,c} of bulbs){b.material.color.copy(c).multiplyScalar(night?2.6:.55);g.material.opacity=night?.8:.0}
    lit.color.setScalar(night?1.4:.82);kitchenLight.intensity=night?14:5
    beads.forEach((b,i)=>{b.rotation.z=.035*sin(t*1.4+i*.5)*(reduced?.3:1);b.rotation.x=.05*sin(t*1.1+i*.4)})
    steam.forEach(s=>{const a=(s.userData.p+t*.07)%1;s.position.set(.2+.5*a*sin(t*.3+s.userData.p*9),2.1+a*2.1,-10.2+.2*a);s.scale.setScalar(.35+a*1.4);s.material.opacity=.2*sin(PI*a)})
    fall.forEach(([a,b,c,d],i)=>{const k=(b+t*(.035+.02*d))%1;o.position.set(-4+a*7.6+.35*sin(t*.8+d*9),3.4*(1-k),-1.4-c*8);o.rotation.set(t*(1+d)+a*9,t*.7+b*9,d*6);o.scale.setScalar(.7+d*.6);o.updateMatrix();petals.setMatrixAt(i,o.matrix)})
    petals.instanceMatrix.needsUpdate=true
    yardTop(t,.07)
    girl.position.y=.008*max(0,sin(t*1.9));small.rotation.set(.2+.03*sin(t*1.3),.13*sin(t*.7)+.12,.035*sin(t*.9))
    arms[0].a.rotation.set(-.35+.06*sin(t*1.7),0,-.22);arms[0].f.rotation.x=-.9
    arms[1].a.rotation.set(-.5+.05*sin(t*1.5),0,.3);arms[1].f.rotation.x=-.45
    locks(dt,{breeze:.5+.3*sin(t*1.1),wind:[.7,0,.3],gust:.9})
  }

  // `k` is how far the light has walked: 0 night and snow, 1 her hands.
  const draw=(renderer,aspect,film,dt)=>{
    now+=dt
    const moonlit=film.type==='moon',k=moonlit?0:clamp(film.k||0,0,1),melt=moonlit?0:clamp(film.melt||0,0,1),portrait=aspect<1
    const shadows=renderer.shadowMap.enabled,kind=renderer.shadowMap.type
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
    renderer.toneMappingExposure=1
    guitar.visible=!moonlit;phone.visible=cap.visible=moonlit;shafts.visible=motes.visible=!moonlit&&melt>0
    ceci.scarf.visible=moonlit
    signal.material.color.set(0x4dff8a);signalGlow.material.opacity=moonlit?.3:.5;signalLight.intensity=.35
    pane2.uniforms.time.value=reduced?now*.2:now;pane2.uniforms.moonlit.value=moonlit?1:0;pane2.uniforms.melt.value=melt
    air.time.value=now;air.gain.value=melt*(.25+.95*k)
    renderer.getDrawingBufferSize(air.pixel.size??=new T.Vector2());air.pixel.value=air.pixel.size.y
    const el=mix(.94,.43,smooth(k,0,1)),c=cos(el)
    sunDir.set(-.55*c,sin(el),-.835*c).normalize()
    if(moonlit||melt>0)yardAt(moonlit?1:0,now,dt)
    yard.visible=moonlit||melt>0
    if(moonlit){
      // Her patio at midnight, looking up, straight into the phone.
      room.visible=false;girl.visible=petals.visible=false
      sun.color.set(0xa9c6ff);sun.intensity=1.7;sun.position.copy(sun.target.position).addScaledVector(moonDir,20)
      ambient.color.set(0x7090e0);ambient.groundColor.set(0x5a3a30);ambient.intensity=.75
      const out=renderer.getRenderTarget()
      renderer.setRenderTarget(screenRT);renderer.render(world,far);renderer.setRenderTarget(out)
      room.visible=true;yard.visible=false;girl.visible=petals.visible=true
      sun.intensity=0;ambient.intensity=.6
    }else{
      sun.color.set(0xffc27a).lerp(new T.Color(0xff9d45),k);sun.intensity=melt*(3.4+2.6*k);sun.position.copy(sun.target.position).addScaledVector(sunDir,20)
      ambient.color.set(0x7f97ee).lerp(new T.Color(0xffd2a6),melt);ambient.groundColor.set(0x40241a).lerp(new T.Color(0x9a5a34),melt)
      ambient.intensity=mix(.8,.95,melt)
    }
    bounce.intensity=melt*(.35+1.5*k);phoneLight.intensity=moonlit?.07:0
    stove.intensity=(moonlit?5:6)*(.92+.08*sin(now*8.3)*sin(now*3.1))
    deskTop(moonlit?0:now,moonlit?0:.03);lamp.visible=true

    // Cecilia
    ceci.animate(now,false)
    if(moonlit){
      ceci.group.position.set(portrait?-.3:-.33,0,1.5);ceci.group.rotation.y=PI-.24
      const x=portrait?.02:.09
      phone.position.set(x,1.485+.004*sin(now*1.2),1.62);phone.rotation.set(-.1,portrait?0:-.05,.03)
      phoneLight.position.set(x-.12,1.45,1.8)
      ceci.group.updateMatrixWorld(true)
      const h=ceci.body.worldToLocal(new T.Vector3(x,1.395,1.612))
      hands[0](h.x,h.y,h.z,0,true);hands[1](.2,-.12,.12,0)
      ceci.head.rotation.set(-.16,.26,0)
      cam.fov=portrait?52:38
      const d=reduced?1:1-Math.exp(-(film.t||0)/9)
      cam.position.set(portrait?.02:.12,1.6-.02*d,mix(2.62,2.46,d));cam.lookAt(portrait?.1:.12,1.56+.03*d,0)
    }else{
      const x=portrait?.3:.47,near=!!film.near
      ceci.group.position.set(x,-.33,1.45);ceci.group.rotation.y=PI+.42
      for(let i=0;i<2;i++){ceci.legs[i].rotation.x=-1.45;ceci.knees[i].rotation.x=1.45}
      const strum=film.singing?sin(now*5.2)*.05:0
      hands[1](.292,.1,.2,.5,true);hands[0](-.1,.075+strum,.315,-.6,false)
      ceci.body.rotation.x=.05;ceci.head.rotation.set(mix(.14,-.03,melt)+.015*sin(now*1.1),mix(-.1,.12,melt),mix(.05,-.02,melt))
      const push=reduced?.4:smooth(k,0,1)
      cam.fov=portrait?58:42
      cam.position.set(mix(-.2,-.12,push),mix(1.68,1.6,push),mix(2.92,2.62,push));cam.lookAt(mix(.05,.06,push),mix(1.33,1.36,push),0)
      if(near){
        // The light gets there: strings, fingers, and then her face.
        const a=reduced?.6:smooth(k,.55,1)
        cam.fov=portrait?52:38
        cam.position.set(x-.72-(portrait?.25:0),mix(1.2,1.27,a),mix(.52,.46,a)-(portrait?.25:0));cam.lookAt(x-.1,mix(.86,.93,a),1.36)
      }
    }
    tresses(dt,{breeze:.15,gust:.3})
    // Room under the picture for the words.
    cam.aspect=aspect;cam.setViewOffset(1000*aspect,1000,0,moonlit?125:portrait?0:40,1000*aspect,1000)
    picture.render(renderer,world,cam)
    renderer.shadowMap.enabled=shadows;renderer.shadowMap.type=kind
    renderer.toneMappingExposure=1.19
  }
  draw.release=()=>{picture.release();screenRT.dispose();sun.shadow.map?.dispose();sun.shadow.map=null}
  return draw
}
