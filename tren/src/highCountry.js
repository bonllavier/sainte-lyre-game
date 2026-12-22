import * as T from 'three'
import {texture} from './railwayArt.js'
import {vehicle,cabLength,carLength} from './railVehicle.js'

// The high valley above the fog: a sea of clouds, the range behind it and the viaduct.
// The night crossing (cloudSea.js) and the morning in Sainte-Lyre (daybreak.js) share this
// same place, so the bridge she crossed in the dark is the one she sees from the bench.
// Metres. The viaduct runs along X at z = 0 and the light always comes from -Z.
export const deckY=40
export const span=26,arch=10.2,bridge=338

const {sin,cos,PI,exp,abs,max,min,hypot,atan2}=Math
const {smoothstep:smooth,lerp:mix}=T.MathUtils

// Periodic gradient noise. Every scale of the landscape reads this lattice.
const perm=new Uint8Array(512)
{
  let seed=20261224
  const p=Array.from({length:256},(_,i)=>i)
  for(let i=255;i>0;i--){
    seed=seed*16807%2147483647
    const j=seed%(i+1);[p[i],p[j]]=[p[j],p[i]]
  }
  for(let i=0;i<512;i++)perm[i]=p[i&255]
}
const slopes=Array.from({length:16},(_,i)=>[cos(i*PI/8),sin(i*PI/8)])
function noise(x,y,period=256){
  const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j
  const wrap=n=>((n%period)+period)%period
  const a=wrap(i),b=wrap(i+1),c=wrap(j),d=wrap(j+1)
  const corner=(m,n,dx,dy)=>{const s=slopes[perm[perm[m]+n]&15];return s[0]*dx+s[1]*dy}
  const u=f*f*f*(f*(f*6-15)+10),v=g*g*g*(g*(g*6-15)+10)
  return 1.5*mix(mix(corner(a,c,f,g),corner(b,c,f-1,g),u),mix(corner(a,d,f,g-1),corner(b,d,f-1,g-1),u),v)
}

// R: broad swell. G: billows, round above and creased below. B: rock folds. A: fine grain.
let lattice
function grain(){
  if(lattice)return lattice
  const n=512,data=new Uint16Array(n*n*4),half=T.DataUtils.toHalfFloat
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=i/n,y=j/n
    let broad=0,puff=0,fold=0,fine=0
    for(let o=0,k=4,w=.55;o<4;o++,k*=2,w*=.5){
      broad+=w*noise(x*k,y*k,k)
      puff+=w*abs(noise(x*k*2+7.3,y*k*2+1.7,k*2))
      const r=1-abs(noise(x*k*2+3.1,y*k*2+9.2,k*2))
      fold+=w*r*r
    }
    for(let o=0,k=32,w=.55;o<3;o++,k*=2,w*=.5)fine+=w*noise(x*k,y*k,k)
    const at=(j*n+i)*4
    data[at]=half(broad);data[at+1]=half(puff*1.9);data[at+2]=half(fold);data[at+3]=half(fine)
  }
  lattice=new T.DataTexture(data,n,n,T.RGBAFormat,T.HalfFloatType)
  lattice.wrapS=lattice.wrapT=T.RepeatWrapping
  lattice.magFilter=T.LinearFilter
  lattice.minFilter=T.LinearMipmapLinearFilter
  lattice.generateMipmaps=true
  lattice.anisotropy=4
  lattice.needsUpdate=true
  return lattice
}

// Shared by the clouds and by everything that rises out of them, so the shoreline matches.
const common=`
  uniform sampler2D grain;
  uniform vec2 drift,scroll;
  uniform vec3 sunDir,lightCol,shadeCol,haze,glow;
  uniform float farness,sink;
  float sea(vec2 p,float l){
    p+=scroll;
    float a=textureLod(grain,p/5600.+drift*.13,max(l-1.7,0.)).r;
    float b=textureLod(grain,p/1350.+drift,l).g;
    return 20.*a+40.*b*(.8+.6*a)-26.-sink;
  }
  vec3 air(vec3 c,vec3 dir,float dist){
    float s=max(dot(dir,sunDir),0.);
    float low=1.-.55*smoothstep(.0,.35,dir.y);
    vec3 h=haze+glow*(pow(s,4.)*.42+pow(s,30.)*.5);
    return mix(c,h,(1.-exp(-dist/farness))*low);
  }
`
const output=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`

// Bend a built-in material into the same air as the painted distance.
export function submerge(mat,u){
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,u)
    s.vertexShader='varying vec3 vWorld;\n'+s.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec4 at=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        at=instanceMatrix*at;
      #endif
      vWorld=(modelMatrix*at).xyz;`)
    s.fragmentShader='varying vec3 vWorld;\n'+common+s.fragmentShader.replace('#include <opaque_fragment>',`
      #include <opaque_fragment>
      vec3 ray=vWorld-cameraPosition;
      float far=length(ray);
      ray/=far;
      gl_FragColor.rgb=air(gl_FragColor.rgb,ray,far);`)
  }
  mat.customProgramCacheKey=()=>'submerge'
  mat.needsUpdate=true
  return mat
}

function heavens(u){
  const mat=new T.ShaderMaterial({uniforms:u,side:T.BackSide,depthWrite:false,depthTest:false,
    vertexShader:`varying vec3 vDir;
      void main(){vDir=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.99999;}`,
    fragmentShader:common+`
      varying vec3 vDir;
      uniform vec3 zenith,middle,disc,cirrus;
      uniform float radius,stars,time,maria;
      float hash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
      void main(){
        vec3 d=normalize(vDir);
        float y=max(d.y,0.),s=dot(d,sunDir);
        vec3 c=mix(haze,middle,smoothstep(0.,.2,y));
        c=mix(c,zenith,smoothstep(.1,.72,y));
        // Pin-point stars on a cubic lattice. They thin out around the light and the horizon.
        vec3 g=d*190.,cell=floor(g);
        float seed=hash(cell);
        vec3 off=fract(g)-.5-.55*(vec3(hash(cell+7.),hash(cell+19.),hash(cell+31.))-.5);
        float size=.11+.17*fract(seed*91.);
        float pin=smoothstep(size,0.,length(off))*step(.976,seed);
        float quiet=smoothstep(.03,.3,y)*(1.-smoothstep(.9,.995,s));
        c+=pin*stars*quiet*(.55+.45*sin(time*(.7+3.*fract(seed*37.))+seed*90.))*mix(vec3(.75,.87,1.),vec3(1.,.9,.74),fract(seed*13.));
        // High, thin veils. The light runs along their edges.
        vec2 q=d.xz/(d.y+.16);
        float veil=texture2D(grain,vec2(q.x*.055+q.y*.02+time*.0004,q.y*.17)).r+.5*texture2D(grain,q*.21+time*.0009).a;
        veil=smoothstep(.02,.62,veil)*smoothstep(.02,.16,y)*(1.-smoothstep(.45,.9,y));
        c=mix(c,cirrus*(.45+1.5*pow(max(s,0.),10.)),veil*.52);
        float a=max(s,0.);
        c+=glow*(pow(a,5.)*.3+pow(a,48.)*.42+pow(a,900.)*.9);
        float edge=smoothstep(cos(radius),cos(radius*.95),s);
        vec3 side=normalize(cross(sunDir,vec3(0.,1.,0.))),top=cross(side,sunDir);
        vec2 m=vec2(dot(d,side),dot(d,top))/radius;
        float mares=smoothstep(.02,.42,texture2D(grain,m*.085+.42).r)*maria;
        c=mix(c,disc*(1.-.3*mares),edge);
        gl_FragColor=vec4(c,1.);
        ${output}
      }`})
  const dome=new T.Mesh(new T.SphereGeometry(10,48,32),mat)
  dome.frustumCulled=false
  dome.renderOrder=-10
  return dome
}

// The fog is a real volume. After the solid world is drawn, every pixel walks into it up to
// the depth of whatever stands there. It asks at each step how much fog lies between it and
// the light. It is drawn at a lower resolution and laid over the picture with a soft bloom.
const quad=`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`
const top=34
function volume(u){
  return new T.ShaderMaterial({uniforms:u,depthTest:false,depthWrite:false,defines:{STEPS:72},
    vertexShader:quad,
    fragmentShader:common+`
      varying vec2 vUv;
      uniform sampler2D depthMap;
      uniform mat4 unproject,placeCam;
      uniform vec4 lamps[12];
      uniform vec3 lampCol;
      uniform vec4 train;
      uniform float bridgeOn,self,frame;
      vec2 warp;
      float puffs(vec3 q,float l){
        vec2 p=q.xz+scroll+warp+q.y*vec2(.55,.35);
        return 15.*textureLod(grain,p/250.+drift*2.1,l+2.4).g+6.5*textureLod(grain,p.yx/83.-drift*3.,l+4.).g-10.;
      }
      float curl(vec3 q,float l){
        vec2 p=q.xz+scroll-q.y*vec2(.4,.8);
        return 3.4*textureLod(grain,p/31.+drift*5.,l+5.).g+1.5*textureLod(grain,p.yx/12.-drift*7.,l+6.2).g-2.;
      }
      // Silhouette of the arches, the parapet and the coaches, seen from the light.
      float works(vec2 q,float soft){
        float y=q.y-${deckY.toFixed(1)};
        float deck=smoothstep(soft,-soft,abs(y+1.6)-2.7);
        float x=mod(q.x+${(span/2).toFixed(1)},${span.toFixed(1)})-${(span/2).toFixed(1)};
        float crown=y+4.3+${arch.toFixed(1)};
        float hole=crown>0.?length(vec2(x,crown))-${arch.toFixed(1)}:abs(x)-${arch.toFixed(1)};
        float pier=smoothstep(-soft,soft,hole)*smoothstep(soft,-soft,y+4.);
        float cars=smoothstep(soft,-soft,abs(q.x-(train.x+train.y)*.5)-abs(train.x-train.y)*.5)*smoothstep(soft,-soft,abs(y-2.9)-2.2);
        float reach=smoothstep(${(bridge+6).toFixed(1)},${bridge.toFixed(1)},abs(q.x));
        return max(max(deck,pier)*reach,cars);
      }
      void main(){
        vec4 v=unproject*vec4(vUv*2.-1.,1.,1.);
        vec3 look=v.xyz/v.w;
        vec3 ray=normalize(mat3(placeCam)*look);
        float z=textureLod(depthMap,vUv,0.).r;
        v=unproject*vec4(vUv*2.-1.,z*2.-1.,1.);
        float wall=z>=1.?1e6:length(v.xyz/v.w);
        vec3 o=cameraPosition;
        gl_FragColor=vec4(0.);
        // Enter through the ceiling of the fog. The curve of the earth is exaggerated.
        float t=o.y>${top.toFixed(1)}?(ray.y<0.?(o.y-${top.toFixed(1)})/-ray.y:1e6):0.;
        if(o.y>${top.toFixed(1)}&&ray.y<0.){
          // Solve against the falling ceiling: y - d²k
          float k=1.9e-6,b=-ray.y,c=o.y-${top.toFixed(1)};
          float disc2=b*b-4.*k*c;
          t=disc2>0.?(b-sqrt(disc2))/(2.*k):1e6;
          t=max(t,0.);
        }else if(ray.y>.02)return;
        if(t>wall||t>9000.)return;
        float jitter=fract(52.9829189*fract(dot(gl_FragCoord.xy+frame*5.588238,vec2(.06711056,.00583715))));
        t+=jitter*(.8+t*.004);
        warp=30.*textureLod(grain,((o+ray*t).xz+scroll)/900.+.7,2.).ra;
        vec2 along=normalize(sunDir.xz);
        float rise=max(sunDir.y,.02)/length(sunDir.xz);
        float ahead=max(dot(ray,sunDir),0.);
        float forward=.55+.9*pow(ahead,6.)+1.6*pow(ahead,40.);
        vec3 sum=vec3(0.);
        float clear=1.,open=1.,first=0.;
        for(int i=0;i<STEPS;i++){
          if(t>wall||clear<.02||t>9000.)break;
          vec3 q=o+ray*t;
          q.y+=t*t*1.9e-6;
          if(q.y>${top.toFixed(1)}+1.&&ray.y>=0.)break;
          float l=max(0.,log2(t/420.));
          float broad=sea(q.xz,l);
          float gapY=q.y-broad-14.;
          if(gapY>6.){t+=max(gapY*.75,1.2+t*.004);continue;}
          float h=broad+puffs(q,l);
          float inside=h-q.y;
          if(inside>-4.)inside+=curl(q,l);
          if(inside<0.){t+=clamp(-inside*.7,.7+t*.0022,30.);continue;}
          float stride=.9+t*.0045+inside*.12;
          if(first==0.){
            first=t;
            // Long shade from the next swell, the bridge and the train: once per ray.
            float cover=0.;
            for(int j=0;j<6;j++){
              float s=26.*pow(1.95,float(j));
              cover=max(cover,smoothstep(-8.,30.+s*.09,sea(q.xz+along*s,l+float(j)*.3)-q.y-s*rise+8.));
            }
            open=1.-cover*self;
          }
          float shadow=1.,warm=0.;
          if(bridgeOn>0.&&sunDir.z<0.&&q.z>2.){
            float k=-q.z/sunDir.z;
            shadow=1.-.92*bridgeOn*works((q+sunDir*k).xy,.6+k*.012)*exp(-k*.0009);
          }
          for(int j=0;j<12;j++){
            vec2 a=q.xz+scroll-lamps[j].xy;
            warm+=lamps[j].w*exp(-dot(a,a)/(lamps[j].z*lamps[j].z));
          }
          float dens=(1.-exp(-inside*.32))*.16/(1.+t*.0016);
          float a=1.-exp(-dens*stride);
          // Two looks towards the light. Billows darken one another and their edges shine.
          vec3 u1=q+sunDir*7.,u2=q+sunDir*24.;
          float s1=sea(u1.xz,l)+puffs(u1,l)-u1.y,s2=sea(u2.xz,l)+puffs(u2,l)-u2.y;
          float lit=exp(-max(0.,s1+1.)*.2-max(0.,s2+3.)*.045);
          lit=lit*.8+.2*exp(-inside*.12);
          float sky=.35+.65*exp(-inside*.09);
          float lift=smoothstep(-30.,22.,q.y);
          vec3 c=shadeCol*sky*(.6+.6*lift)+lightCol*lit*(.24+.76*open)*shadow*forward*(.62+.38*lift);
          // The villages keep their lamps on under the fog. It glows where it is thin.
          float below=exp(-max(0.,q.y+16.)*.05);
          c+=lampCol*warm*below*1.5;
          if(train.w>0.){
            float x=clamp(q.x,min(train.x,train.y),max(train.x,train.y))-q.x;
            c+=lampCol*train.w*exp(-(x*x+q.z*q.z)/1500.)*lift;
          }
          sum+=clear*a*air(c,ray,t);
          clear*=1.-a;
          t+=stride;
        }
        // The last kilometres are a single bright bank.
        gl_FragColor=vec4(sum,1.-clear);
      }`})
}

// Height of the range at a point. A pyramid stands to the left, the pass opens to the right.
const pass=.2
function ridges(x,z){
  let sum=0,w=.6,k=1/1700,carry=1
  for(let i=0;i<7;i++){
    let r=1-abs(noise(x*k+i*7.1,z*k-i*3.7));r*=r
    sum+=w*r*carry
    carry=min(1,r*1.3);w*=.43;k*=2.07
  }
  return sum
}
function spire(x,z,cx,cz,height,width,turn){
  const dx=x-cx,dz=z-cz,r=hypot(dx,dz)
  if(r>width*2.4)return -1e4
  // Four faces that meet in sharp ridges, slightly concave towards the base.
  const a=atan2(dz,dx)+turn+.16*noise(x/420,z/420)
  const face=.72+.28*abs(cos(a*2))
  const d=r*face/width
  return height*(1-1.22*d+.3*d*d)+210*(ridges(x*1.25+400,z*1.25)-.62)*smooth(r,60,900)
}
export function terrain(x,z){
  const r=hypot(x,z),a=atan2(x,-z)
  const gap=smooth(abs(a-pass),.1,.62)
  const rock=ridges(x,z)
  const range=smooth(r,900,2700)*(.16+.84*gap)
  let y=-250+range*(240+820*Math.pow(rock,1.35)*(.55+.9*smooth(noise(x/2300+4,z/2300),-.5,.6)))
  // Lower, bluer summits close the pass many kilometres away.
  y=max(y,-260+smooth(r,4300,6400)*(300+420*rock)*(1-.55*(1-gap)))
  y=max(y,spire(x,z,-1250,-3300,1330,1500,.5),spire(x,z,2350,-3900,1080,1500,1.2))
  // Wooded spurs carry the line at both ends of the bridge.
  for(const side of [-1,1]){
    const d=side*x-bridge+14+.12*z+20*noise(z/70,side*3.3)
    if(d<-90)continue
    const flank=smooth(d,-14,150)*(96+34*noise(x/130,z/130))+46*(rock-.5)*smooth(d,0,60)
    y=max(y,mix(-150,flank-6,smooth(d,-60,12))*exp(-(z*z)/(360*360))-90*(1-exp(-(z*z)/(360*360))))
  }
  return y
}
function range(u){
  const sides=460,rings=230,index=[]
  const points=new Float32Array((rings+1)*(sides+1)*3)
  for(let i=0;i<=rings;i++){
    const r=250*Math.pow(28,i/rings)
    for(let j=0;j<=sides;j++){
      const a=(j/sides*2-1)*1.62,x=r*sin(a),z=-r*cos(a)+120
      const k=i*(sides+1)+j
      points.set([x,terrain(x,z),z],k*3)
      if(i&&j)index.push(k-sides-2,k-sides-1,k-1,k-1,k-sides-1,k)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(points,3))
  geo.setIndex(index);geo.computeVertexNormals()
  const mat=new T.ShaderMaterial({uniforms:u,
    vertexShader:`varying vec3 vWorld,vN;
      void main(){vWorld=(modelMatrix*vec4(position,1.)).xyz;vN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
    fragmentShader:common+`
      varying vec3 vWorld,vN;
      uniform vec3 peakDir,peakCol,peakShade,rockCol;
      uniform float line,bands;
      float fold(vec2 q,float l){return textureLod(grain,q/1900.,l).b*.72+textureLod(grain,q.yx/520.+.4,l+1.8).b*.24+textureLod(grain,q/140.,l+3.4).a*.06;}
      vec3 plane;
      float relief(vec3 p,float l){return fold(p.zy*vec2(1.,.62),l)*plane.x+fold(p.xz+31.,l)*plane.y+fold(p.xy*vec2(1.,.62)+57.,l)*plane.z;}
      void main(){
        vec3 ray=vWorld-cameraPosition;
        float dist=length(ray);ray/=dist;
        float l=max(0.,log2(dist/1400.)),e=1.6+dist*.0021;
        vec3 n=normalize(vN);
        plane=pow(abs(n),vec3(3.));plane/=plane.x+plane.y+plane.z;
        float r=relief(vWorld,l);
        vec3 grad=vec3(relief(vWorld+vec3(e,0.,0.),l)-r,relief(vWorld+vec3(0.,e,0.),l)-r,relief(vWorld+vec3(0.,0.,e),l)-r)/e;
        n=normalize(n-grad*(95.+dist*.012));
        // Snow settles on the ledges. The steep faces show ribs of dark rock.
        float snow=smoothstep(-.1,.2,n.y-.4+(.6-r)*.3);
        vec3 base=mix(rockCol*(.55+.8*r),vec3(.93,.96,1.),snow);
        float day=smoothstep(line-70.,line+90.,vWorld.y+(r-.5)*150.);
        float lit=smoothstep(-.05,.85,dot(n,peakDir))*day;
        vec3 c=base*(peakShade*(.62+.38*n.y)+peakCol*lit);
        c+=peakCol*pow(1.-max(dot(n,-ray),0.),4.)*.1*day;
        c=air(c,ray,dist);
        float bank=sea(vWorld.xz,1.);
        vec3 mist=air(mix(shadeCol,lightCol,.36),ray,dist);
        c=mix(c,mist,smoothstep(bank+34.+dist*.03,bank-6.,vWorld.y));
        // Loose strips of fog cling half way up the walls.
        float strip=textureLod(grain,vec2(vWorld.x/2600.+drift.x*.6,vWorld.y/420.),0.).r;
        c=mix(c,mist,bands*smoothstep(.12,.55,strip)*smoothstep(620.,60.,vWorld.y));
        gl_FragColor=vec4(c,1.);
        ${output}
      }`})
  const mesh=new T.Mesh(geo,mat)
  mesh.frustumCulled=false
  return mesh
}

function viaduct(u){
  const root=new T.Group()
  const base=-96
  const shape=new T.Shape()
  const half=span/2,crown=-4.3-arch
  shape.moveTo(-half,0);shape.lineTo(-half,base);shape.lineTo(-arch,base);shape.lineTo(-arch,crown)
  shape.absarc(0,crown,arch,PI,0,true)
  shape.lineTo(arch,base);shape.lineTo(half,base);shape.lineTo(half,0);shape.closePath()
  const geo=new T.ExtrudeGeometry(shape,{depth:5.2,bevelEnabled:false,curveSegments:26})
  geo.translate(0,0,-2.6)
  const uv=geo.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/6.5,uv.getY(i)/6.5)
  const stone=submerge(new T.MeshStandardMaterial({map:texture('rail/paving'),color:0xd2c4b8,roughness:.95}),u)
  stone.color.multiplyScalar(2.4)
  const white=submerge(new T.MeshStandardMaterial({color:0xdce8fa,roughness:.9}),u)
  const count=Math.ceil(2*bridge/span)
  const walls=new T.InstancedMesh(geo,stone,count)
  const cube=new T.BoxGeometry(),m=new T.Matrix4(),q=new T.Quaternion()
  const rails=[],caps=[]
  const box=(list,x,y,z,w,h,d)=>list.push(m.compose(new T.Vector3(x,y,z),q,new T.Vector3(w,h,d)).clone())
  for(let i=0;i<count;i++){
    const x=(i+.5)*span-count*span/2
    walls.setMatrixAt(i,m.makeTranslation(x,deckY,0))
    for(const side of [-1,1]){
      const z=side*2.75
      box(rails,x,deckY+.62,z,span,.95,.5)
      box(caps,x,deckY+1.15,z,span+.04,.2,.66)
      box(rails,x,deckY-.35,side*2.86,span,.5,.72)
      box(caps,x,deckY-.06,side*2.98,span,.12,.5)
      // Buttresses on every pier, with a refuge and a cap of snow.
      box(rails,x-half,deckY-24,side*2.85,3.2,48,1.1)
      box(rails,x-half,deckY+.5,side*3.05,3.4,1.5,1.2)
      box(caps,x-half,deckY+1.34,side*3.05,3.6,.26,1.4)
    }
  }
  root.add(walls)
  for(const [list,mat] of [[rails,stone],[caps,white]]){
    const mesh=new T.InstancedMesh(cube,mat,list.length)
    list.forEach((a,i)=>mesh.setMatrixAt(i,a))
    root.add(mesh)
  }
  const bed=new T.Mesh(cube,white)
  bed.scale.set(count*span,.1,5);bed.position.y=deckY+.03
  root.add(bed)
  // The rails the train leaves behind it.
  const steel=submerge(new T.MeshStandardMaterial({color:0x18213a,roughness:.4,metalness:.4}),u)
  for(const z of [-.76,.76]){
    const rail=new T.Mesh(cube,steel)
    rail.scale.set(count*span,.15,.1);rail.position.set(0,deckY+.14,z);root.add(rail)
  }
  return root
}

// The Nocturne, engine first. `head` is the X of the leading coupling.
function nocturne(coaches){
  const images={engine:texture('cover/engine'),coach:texture('cover/coach'),front:texture('cover/front')}
  const root=new T.Group()
  const cab=vehicle(true,images),coach=vehicle(false,images)
  const cars=[cab,...Array.from({length:coaches},(_,i)=>i?coach.clone():coach)]
  let end=0
  cars.forEach((car,i)=>{
    const length=i?carLength:cabLength
    car.rotation.y=PI/2
    car.position.x=end-length/2
    // Leave out the soft contact shadows. They float above the snow at this scale.
    car.children[0].visible=false
    root.add(car);end-=length
  })
  root.position.y=deckY+.08
  root.userData.length=-end
  return root
}

export const night={
  sun:[.34,.36,-1],peak:[.86,.62,.34],
  zenith:0x030b26,middle:0x0b2a63,haze:0x2f5f9c,glow:0x5f8fd0,light:0x9dbdf0,shade:0x0e2352,
  peakCol:0x93b6ee,peakShade:0x12295c,rock:0x2c3a5e,cirrus:0x4d78b8,disc:0xfffbea,
  radius:.036,stars:1.6,maria:1,farness:5200,line:-900,bands:.3,lamp:0xffa03c,self:.9
}

// The bank of fog that closes over the lens. The balcony ends in it and the cloud sea starts in
// it, so both read the same picture and the same clock.
export const fogBank=`
  vec3 bank(vec3 c,vec2 p,float veil,float clock,vec3 tint){
    float n=texture2D(grain,p*vec2(.42,.26)+vec2(clock*.05,0.)).r*.5+texture2D(grain,p*.9+vec2(clock*.09,.3)).g*.4;
    return mix(c,tint*(.8+.35*n),smoothstep(0.,1.,clamp(veil*1.7-.55+n*.75*(1.-veil),0.,1.)));
  }`
export const fogTint=0x8fb0dc,fogClock=()=>performance.now()/1000%2000
export {grain}
export function highCountry({coaches=8,look=night}={}){
  const world=new T.Scene()
  const color=hex=>new T.Color(hex)
  const u={
    grain:{value:grain()},drift:{value:new T.Vector2()},scroll:{value:new T.Vector2()},
    sunDir:{value:new T.Vector3()},peakDir:{value:new T.Vector3()},
    lightCol:{value:color(0)},shadeCol:{value:color(0)},haze:{value:color(0)},glow:{value:color(0)},
    zenith:{value:color(0)},middle:{value:color(0)},cirrus:{value:color(0)},disc:{value:color(0)},
    peakCol:{value:color(0)},peakShade:{value:color(0)},rockCol:{value:color(0)},lampCol:{value:color(0)},
    farness:{value:1},radius:{value:.04},stars:{value:1},maria:{value:1},line:{value:0},bands:{value:0},
    time:{value:0},sink:{value:0},self:{value:1},bridgeOn:{value:1},train:{value:new T.Vector4(0,0,0,0)},
    lamps:{value:[[-300,420,95,.9],[-190,330,70,.7],[210,300,110,1],[330,410,80,.8],[60,560,70,.55],[-90,-420,120,.8],
      [420,-560,130,.9],[-620,-240,110,.7],[640,120,95,.8],[150,-900,150,.8],[-420,-1050,170,.7],[880,-1200,190,.8]]
      .map(v=>new T.Vector4(...v))}
  }
  const bridgeWork=viaduct(u),train=nocturne(coaches)
  const sky=heavens(u),peaks=range(u)
  world.add(sky,peaks,bridgeWork,train)
  const sun=new T.DirectionalLight(0xffffff,1),fill=new T.HemisphereLight(0xffffff,0x334466,1)
  world.add(sun,sun.target,fill)
  const slots={lightCol:'light',shadeCol:'shade',haze:'haze',glow:'glow',zenith:'zenith',middle:'middle',
    cirrus:'cirrus',disc:'disc',peakCol:'peakCol',peakShade:'peakShade',rockCol:'rock',lampCol:'lamp'}
  // Set one palette, or a blend of two. Times of day are only colours and one direction.
  const other=color(0),aim=new T.Vector3()
  function paint(a,b=a,k=0){
    for(const [slot,name] of Object.entries(slots))u[slot].value.set(a[name]).lerp(other.set(b[name]),k)
    for(const name of ['farness','radius','stars','maria','line','bands','self'])u[name].value=mix(a[name],b[name],k)
    u.sunDir.value.set(...a.sun).normalize().lerp(aim.set(...b.sun).normalize(),k).normalize()
    u.peakDir.value.set(...a.peak).normalize().lerp(aim.set(...b.peak).normalize(),k).normalize()
  }
  paint(look)
  // `way` is 1 towards +X and -1 towards -X. The first coupling stands at `head`.
  function place(head,way=1){
    train.position.x=head
    train.rotation.y=way>0?0:PI
    u.train.value.set(head-way*train.userData.length,head,0,u.train.value.w)
  }
  // Three pictures: the solid world, the fog in front of it and the light that spills over.
  const solid=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4})
  solid.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType)
  const plain={type:T.HalfFloatType,depthBuffer:false}
  const mist=new T.WebGLRenderTarget(4,4,plain),blur=[0,1].map(()=>new T.WebGLRenderTarget(4,4,plain))
  Object.assign(u,{depthMap:{value:solid.depthTexture},unproject:{value:new T.Matrix4()},placeCam:{value:new T.Matrix4()},frame:{value:0}})
  const page=new T.Scene()
  const sheet=new T.Mesh(new T.PlaneGeometry(2,2))
  sheet.frustumCulled=false
  page.add(sheet)
  const fogPass=volume(u)
  const spill=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:quad,
    uniforms:{map:{value:null},fog:{value:null},step:{value:new T.Vector2()},cut:{value:0}},
    fragmentShader:`varying vec2 vUv;uniform sampler2D map,fog;uniform vec2 step;uniform float cut;
      vec3 take(vec2 p){vec3 c=texture2D(map,p).rgb;if(cut>0.){vec4 f=texture2D(fog,p);c=min(c*(1.-f.a)+f.rgb,vec3(5.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(cut,cut*2.4,l);}return c;}
      void main(){vec3 c=take(vUv)*.196;
        c+=(take(vUv+step*1.41)+take(vUv-step*1.41))*.297;c+=(take(vUv+step*3.29)+take(vUv-step*3.29))*.0945;c+=(take(vUv+step*5.2)+take(vUv-step*5.2))*.0104;
        gl_FragColor=vec4(c,1.);}`})
  const develop=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:quad,
    uniforms:{map:{value:solid.texture},fog:{value:mist.texture},bloom:{value:blur[0].texture},texel:{value:new T.Vector2()},veil:{value:0},veilCol:{value:color(fogTint)},strength:{value:.5},grain:u.grain,clock:{value:0}},
    fragmentShader:`varying vec2 vUv;uniform sampler2D map,fog,bloom,grain;uniform vec2 texel;uniform float veil,strength,clock;uniform vec3 veilCol;${fogBank}
      void main(){
        // A small tent hides the grain left by the walk through the fog.
        vec4 f=texture2D(fog,vUv)*.36;
        f+=(texture2D(fog,vUv+texel)+texture2D(fog,vUv-texel)+texture2D(fog,vUv+vec2(texel.x,-texel.y))+texture2D(fog,vUv+vec2(-texel.x,texel.y)))*.16;
        vec3 c=texture2D(map,vUv).rgb*(1.-f.a)+f.rgb;
        c+=texture2D(bloom,vUv).rgb*strength;
        // A bank of fog swallows the lens at both ends of the crossing.
        if(veil>0.)c=bank(c,vUv,veil,clock,veilCol);
        gl_FragColor=vec4(c,1.);
        ${output}
      }`})
  const size=new T.Vector2()
  let count=0
  function render(renderer,cam,t,low=false){
    renderer.getDrawingBufferSize(size)
    if(size.x>1920)size.multiplyScalar(1920/size.x).round()
    const {x:w,y:h}=size,k=low?.5:min(.72,1150/w),fw=max(2,Math.round(w*k)),fh=max(2,Math.round(h*k))
    if(solid.width!==w||solid.height!==h||mist.width!==fw){
      solid.setSize(w,h);mist.setSize(fw,fh)
      for(const b of blur)b.setSize(max(2,w>>2),max(2,h>>2))
    }
    u.time.value=t
    develop.uniforms.clock.value=fogClock()
    u.drift.value.set(t*.00042,t*.00017)
    cam.updateMatrixWorld()
    u.unproject.value.copy(cam.projectionMatrixInverse)
    u.placeCam.value.copy(cam.matrixWorld)
    u.frame.value=count++%8
    const tone=renderer.toneMapping
    function pass(material,target){
      sheet.material=material
      renderer.setRenderTarget(target)
      renderer.render(page,pageCam)
    }
    const out=renderer.getRenderTarget()
    renderer.setRenderTarget(solid);renderer.render(world,cam)
    pageCam.position.copy(cam.position)
    pass(fogPass,mist)
    const bw=blur[0].width,bh=blur[0].height
    spill.uniforms.fog.value=mist.texture
    for(let i=0;i<3;i++){
      spill.uniforms.map.value=i?blur[0].texture:solid.texture
      spill.uniforms.cut.value=i?0:.62
      spill.uniforms.step.value.set((1+i*1.6)/bw,0);pass(spill,blur[1])
      spill.uniforms.cut.value=0
      spill.uniforms.map.value=blur[1].texture
      spill.uniforms.step.value.set(0,(1+i*1.6)/bh);pass(spill,blur[0])
    }
    develop.uniforms.texel.value.set(.75/fw,.75/fh)
    renderer.toneMapping=tone
    pass(develop,out)
  }
  const pageCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
  return {world,u,sun,fill,bridge:bridgeWork,train,peaks,paint,place,render,release(){for(const r of [solid,mist,...blur])r.dispose();sun.shadow.map?.dispose();sun.shadow.map=null},screen:develop.uniforms}
}

// Wisps between the lens and the subject. They give the still landscape its speed.
export function wisps(parent,count,colour){
  const c=document.createElement('canvas')
  c.width=c.height=256
  const g=c.getContext('2d')
  let seed=77
  const rand=()=>(seed=seed*16807%2147483647)/2147483647
  for(let i=0;i<90;i++){
    const a=rand()*PI*2,d=rand()*62,r=22+rand()*42
    const x=128+cos(a)*d*1.2,y=128+sin(a)*d*.62
    const puff=g.createRadialGradient(x,y,0,x,y,r)
    puff.addColorStop(0,'rgba(255,255,255,.085)');puff.addColorStop(1,'rgba(255,255,255,0)')
    g.fillStyle=puff;g.fillRect(0,0,256,256)
  }
  const map=new T.CanvasTexture(c)
  const list=Array.from({length:count},()=>{
    const s=new T.Sprite(new T.SpriteMaterial({map,color:colour,transparent:true,depthWrite:false,fog:false,rotation:rand()*6}))
    s.userData={x:rand(),y:rand(),z:rand(),size:.6+rand()*.9}
    parent.add(s)
    return s
  })
  return list
}
