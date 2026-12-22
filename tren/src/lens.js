import * as T from 'three'

// A lens for small lit sets: multisampled half-float picture, a soft spill of light
// around the bright parts and one tone curve at the end.
const quad='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}'
export function lens({cut=.9,strength=.42,vignette=.28}={}){
  const solid=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4})
  const blur=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:false}))
  const page=new T.Scene(),sheet=new T.Mesh(new T.PlaneGeometry(2,2)),flat=new T.OrthographicCamera(-1,1,1,-1,0,1)
  sheet.frustumCulled=false;page.add(sheet)
  const spill=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:quad,
    uniforms:{map:{value:null},step:{value:new T.Vector2()},cut:{value:0}},
    fragmentShader:`varying vec2 vUv;uniform sampler2D map;uniform vec2 step;uniform float cut;
      vec3 take(vec2 p){vec3 c=min(texture2D(map,p).rgb,vec3(6.));if(cut>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(cut,cut*2.6,l);}return c;}
      void main(){vec3 c=take(vUv)*.196;
        c+=(take(vUv+step*1.41)+take(vUv-step*1.41))*.297;c+=(take(vUv+step*3.29)+take(vUv-step*3.29))*.0945;c+=(take(vUv+step*5.2)+take(vUv-step*5.2))*.0104;
        gl_FragColor=vec4(c,1.);}`})
  const develop=new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:quad,
    uniforms:{map:{value:solid.texture},bloom:{value:blur[0].texture},strength:{value:strength},vignette:{value:vignette}},
    fragmentShader:`varying vec2 vUv;uniform sampler2D map,bloom;uniform float strength,vignette;
      void main(){
        vec3 c=texture2D(map,vUv).rgb+texture2D(bloom,vUv).rgb*strength;
        vec2 d=vUv-.5;c*=1.-vignette*smoothstep(.12,.62,dot(d,d)*1.55);
        gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})
  const size=new T.Vector2()
  function pass(renderer,material,target){
    sheet.material=material
    renderer.setRenderTarget(target);renderer.render(page,flat)
  }
  return {uniforms:develop.uniforms,release(){for(const r of [solid,...blur])r.dispose()},render(renderer,world,cam){
    renderer.getDrawingBufferSize(size)
    if(size.x>1920)size.multiplyScalar(1920/size.x).round()
    const {x:w,y:h}=size
    if(solid.width!==w||solid.height!==h){solid.setSize(w,h);for(const b of blur)b.setSize(Math.max(2,w>>2),Math.max(2,h>>2))}
    const out=renderer.getRenderTarget()
    renderer.setRenderTarget(solid);renderer.render(world,cam)
    const bw=blur[0].width,bh=blur[0].height
    for(let i=0;i<4;i++){
      spill.uniforms.map.value=i?blur[0].texture:solid.texture
      spill.uniforms.cut.value=i?0:cut
      spill.uniforms.step.value.set((1+i*1.7)/bw,0);pass(renderer,spill,blur[1])
      spill.uniforms.cut.value=0;spill.uniforms.map.value=blur[1].texture
      spill.uniforms.step.value.set(0,(1+i*1.7)/bh);pass(renderer,spill,blur[0])
    }
    pass(renderer,develop,out)
  }}
}
