import * as T from 'three'

// A single copy per texture, including the two stations and the moving landscape.
const textures=new Map(),loads=new Map()
export function texture(name){
  if(!textures.has(name)){
    const map=new T.Texture()
    loads.set(name,new Promise(resolve=>{
      const loader=new T.ImageLoader()
      const url=import.meta.env.BASE_URL+name+'.webp'
      function loaded(image){
        map.image=image
        map.needsUpdate=true
        resolve()
      }
      // A cancelled request must not leave every instance permanently black.
      loader.load(url,loaded,undefined,()=>loader.load(url,loaded,undefined,()=>resolve()))
    }))
    map.colorSpace=T.SRGBColorSpace
    map.anisotropy=4
    if(name==='rail/paving')map.wrapS=map.wrapT=T.RepeatWrapping
    textures.set(name,map)
  }
  return textures.get(name)
}

// Cloned transforms need an upload even if the source is still decoding.
export function textureView(name){
  const view=texture(name).clone()
  loads.get(name).then(()=>{view.needsUpdate=true})
  return view
}

// Start decoding while the unlocked cover is up. Never block the story
// indefinitely on an unavailable image or a slow first visit.
export function stationArt(){
  const names=['rail/hall','rail/paving','cover/coach','valle','cover/engine','cover/front','rail/fir','interior','rostros']
  return Promise.all(names.map(name=>{
    texture(name)
    return loads.get(name)
  }))
}

// Fade the edge of a painted sky into the clear colour on wide or high angles.
export function skyPanel(name,color,sky,snowMist=0){
  const mat=new T.MeshBasicMaterial({map:texture(name),color,toneMapped:false,fog:false})
  mat.onBeforeCompile=shader=>{
    shader.uniforms.skyTint={value:sky}
    shader.uniforms.snowMist={value:snowMist}
    shader.defines={...shader.defines,USE_UV:''}
    shader.fragmentShader='uniform vec3 skyTint; uniform float snowMist;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      if (snowMist > 0.) {
        float luma = dot(diffuseColor.rgb, vec3(.213,.715,.072));
        vec3 frost = vec3(.079,.139,.214);
        vec3 muted = mix(diffuseColor.rgb, vec3(luma), .44);
        // The snow is densest around the lit houses, thinner at the peaks.
        float veil = snowMist * (1.0 - .54 * smoothstep(.48,.81,vUv.y));
        diffuseColor.rgb = mix(muted, frost, veil);
      }
      vec2 edge=min(vUv,1.-vUv);
      diffuseColor.rgb=mix(skyTint,diffuseColor.rgb,smoothstep(0.,.095,min(edge.x,edge.y)));
    `)
  }
  return mat
}

// Eight lower panes in cover/coach, measured on a 1024 × 342 reference.
// Read the existing mip chain through the glass only. The frame, snow,
// doors and upper lights keep the full resolution of the original paint.
function frostPanes(shader){
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',`
    vec2 atlas=vec2(1024.,342.);
    vec2 p=vec2(vMapUv.x,1.-vMapUv.y)*atlas;
    float pane=clamp(floor((p.x-83.4)/107.2),0.,7.);
    float dx=abs(p.x-(137.+107.2*pane));
    float glass=(1.-smoothstep(41.,44.,dx))*smoothstep(109.,122.,p.y)*(1.-smoothstep(191.,198.,p.y));
    // Keep distant windows stable as the train moves into the bend.
    vec2 footprint=fwidth(vMapUv)*atlas*2.;
    float lod=log2(max(8.,max(footprint.x,footprint.y)));
    if(glass>0.){
      vec2 d=vec2(2.4,2.2)/atlas;
      vec3 soft=textureLod(map,vMapUv+d,lod).rgb+textureLod(map,vMapUv-d,lod).rgb
               +textureLod(map,vMapUv+vec2(d.x,-d.y),lod).rgb+textureLod(map,vMapUv+vec2(-d.x,d.y),lod).rgb;
      diffuseColor.rgb=mix(diffuseColor.rgb,soft*.25+vec3(.004,.003,.003),glass);
    }
    #include <color_fragment>
  `)
}

// The title clones the material for each carriage's independent fade.
export class CoachSide extends T.MeshBasicMaterial{
  onBeforeCompile(shader){frostPanes(shader)}
}

// Keep the illuminated interiors of the title illustration. In the 3D
// prologue the enamel is midnight blue, so only recolour the dark red paint.
export function enamel(name){
  const mat=new T.MeshBasicMaterial({map:texture(name),toneMapped:false})
  mat.customProgramCacheKey=()=>name
  mat.onBeforeCompile=shader=>{
    if(name==='cover/coach')frostPanes(shader)
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 c=diffuseColor.rgb;
      float red=smoothstep(.0004,.0045,c.r-c.g)*(1.-smoothstep(.045,.16,c.g));
      float cold=smoothstep(-.002,.002,c.b-c.g*.72);
      diffuseColor.rgb=mix(c,vec3(c.b*.6,c.r*.48,c.r*.83),red*cold);
    `)
  }
  return mat
}

// The light pools are periodic with the ironwork. The view ray intersects the
// reflected lamp height, broken up by ice in the paving. No reflection camera.
export function paving(scene){
  const material=new T.MeshBasicMaterial({map:texture('rail/paving')})
  material.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 platform;\n'+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      platform=(modelMatrix*vec4(transformed,1.)).xyz;
    `)
    shader.fragmentShader='varying vec3 platform;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 p=platform.xz;
      vec3 stone=diffuseColor.rgb;
      float grit=clamp(stone.b*7.,0.,1.);
      vec2 d=vec2(p.x-2.64,mod(p.y+1.,10.)-5.);
      float pool=exp(-dot(d,d)*.157);
      vec2 ray=(p-cameraPosition.xz)/max(.18,cameraPosition.y);
      vec2 r=d+ray*3.8;
      r+=vec2(1.5,3.2)*(grit-.47);
      r.y=mod(r.y+5.,10.)-5.;
      float shine=exp(-r.x*r.x*2.-r.y*r.y*.65);
      float edge=smoothstep(.45,1.,abs(p.x-3.5)*.3+grit*.43);
      float windows=exp(-abs(p.x)*.83)*(.45+.35*cos(p.y*4.+grit));
      diffuseColor.rgb=stone*(vec3(.48,.66,.95)+vec3(1.2)*edge)
        +vec3(1.,.46,.135)*(pool*(.16+grit*.58)+shine*(.18+grit*.85)+windows*.5)
        +vec3(.038,.064,.104)*edge*grit;
      diffuseColor.rgb*=.52+.48*smoothstep(0.,.52,length(vec2(p.x-5.9,d.y)));
      // The lamps on both arcades sit over the four-metre pier spacing.
      // Ground the stone bases and break up the amber reflections in the ice.
      float wall=p.x<0.?p.x+15.4:9.28-p.x;
      if(wall<3.5){
        float lateral=mod(p.y+2.,4.)-2.;
        float shadow=smoothstep(.37,.93,length(vec2(wall*.9,lateral)));
        float lamp=exp(-1.6*(wall-.85)*(wall-.85)-1.15*lateral*lateral);
        float reflection=mod(p.y+2.+ray.y*2.87+grit*.24,4.)-2.;
        float offset=wall-ray.x*2.87*sign(p.x)-.72;
        float glint=exp(-7.*reflection*reflection-1.4*offset*offset);
        diffuseColor.rgb=(diffuseColor.rgb+vec3(1.,.44,.12)*(lamp*(.14+.35*grit)+glint*.54))
          *(.29+.71*shadow)*smoothstep(-.28,.58,wall);
        vec2 bench=abs(vec2(p.x-6.75,d.y+3.));
        diffuseColor.rgb*=.41+.59*smoothstep(.0,.54,length(max(bench-vec2(.24,1.23),0.)));
      }
    `)
  }
  const geometry=new T.PlaneGeometry(9.4,272)
  const uv=geometry.attributes.uv
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*1.26,uv.getY(i)*36)
  const floor=new T.Mesh(geometry,material)
  floor.position.set(4.7,.001,-100);floor.rotation.x=-Math.PI/2
  scene.add(floor)
  const opposite=new T.Mesh(new T.PlaneGeometry(2.58,272),material)
  const tiles=opposite.geometry.attributes.uv
  for(let i=0;i<tiles.count;i++)tiles.setXY(i,tiles.getX(i)*.35,tiles.getY(i)*36)
  opposite.rotation.x=-Math.PI/2
  opposite.position.set(-14.69,.001,-100)
  scene.add(opposite)
}

// Static props share geometry and material. Limit the fine ironwork to the
// nearest spans; keep the silhouette and lights all the way into the fog.
export function kit(scene){
  const cube=new T.BoxGeometry(),rod=new T.CylinderGeometry(.5,.5,1,10)
  const solid=new T.MeshPhongMaterial({specular:0x574e45,shininess:27})
  const lit=new T.MeshBasicMaterial()
  const batches=new Map(),dummy=new T.Object3D()
  const groups=[]
  let fine=false
  function part(geo,color,x,y,z,w,h,d,angle=0,mat=solid){
    const range=d>55?600:fine?18:52,index=Math.floor((z+8)/range)
    const id=[geo.id,mat.id,index,range].join(':')
    if(!batches.has(id))batches.set(id,{geo,mat,items:[],range,index})
    dummy.position.set(x,y,z);dummy.scale.set(w,h,d)
    dummy.rotation.set(0,0,angle);dummy.updateMatrix()
    batches.get(id).items.push([dummy.matrix.clone(),color])
  }
  function beam(col,x,y,z,X,Y,width,depth=width){
    part(cube,col,(x+X)/2,(y+Y)/2,z,Math.hypot(X-x,Y-y),width,depth,Math.atan2(Y-y,X-x))
  }
  return {
    part,beam,rod,box:(...args)=>part(cube,...args),
    bulb:(...args)=>part(cube,...args,0,lit),
    pipe:(...args)=>part(rod,...args),
    detail(value){fine=value},
    finish(){
      for(const {geo,mat,items,range,index} of batches.values()){
        const mesh=new T.InstancedMesh(geo,mat,items.length)
        items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,new T.Color(c))})
        mesh.computeBoundingSphere()
        scene.add(mesh)
        groups.push({mesh,range,z:(index+.5)*range-8})
      }
      batches.clear()
      return (z,low,forward)=>{
        for(const b of groups){
          const distance=b.z-z
          const reach=b.range===18?(low?10:21):forward&&distance>0?13:85
          b.mesh.visible=Math.abs(distance)<b.range/2+reach
        }
      }
    }
  }
}

// Cutout firs in staggered depth bands. Depth testing (rather than sorting
// translucent sprites) keeps the view through glass and the aurora intact.
export function firs(parent,trees,color=0xa6bad5){
  const mesh=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({
    map:texture('rail/fir'),alphaTest:.47,side:T.DoubleSide,color,toneMapped:false
  }),trees.length)
  const dummy=new T.Object3D()
  trees.forEach(([x,y,z,height,angle=0],i)=>{
    dummy.position.set(x,y+height*.5,z)
    dummy.rotation.y=angle
    dummy.scale.set((.53+.09*Math.sin(i*7))*height,height,1)
    dummy.updateMatrix()
    mesh.setMatrixAt(i,dummy.matrix)
  })
  parent.add(mesh)
  return mesh
}

// Fold repeated static props into their parent's space. Keep animated groups
// separate so their transforms (e.g. the pinned cylinder) still run normally.
export function batchStatic(root,exclude){
  const sets=new Map()
  root.updateWorldMatrix(true,true)
  const inverse=root.matrixWorld.clone().invert()
  function collect(node){
    if(node===exclude)return
    if(node.isMesh&&!node.isInstancedMesh){
      const key=node.geometry.id+':'+node.material.id
      if(!sets.has(key))sets.set(key,[])
      sets.get(key).push(node)
    }
    node.children.forEach(collect)
  }
  collect(root)
  for(const items of sets.values()){
    if(items.length<2)continue
    const batch=new T.InstancedMesh(items[0].geometry,items[0].material,items.length)
    items.forEach((item,i)=>{
      batch.setMatrixAt(i,new T.Matrix4().multiplyMatrices(inverse,item.matrixWorld))
      item.removeFromParent()
    })
    root.add(batch)
  }
}
