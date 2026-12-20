import * as T from 'three'
import {texture} from './railwayArt.js'

// One 20 m section for both halls. Across each bay, s runs from -150 to
// 150. Heights follow the rows of the 1536 × 512 stonework atlas. Depth is
// measured in metres from the masonry towards the platform.
export function arcade(fine){
  const positions=[],uv=[],colors=[],indices=[]
  let centre
  function vertex(s,row,depth,x,y,light=1){
    positions.push(depth,6.44*(1-row/512),centre+s/75)
    uv.push(x/1536,1-y/512)
    colors.push(light,light,light)
    return positions.length/3-1
  }
  // Connect successive pairs along a moulding or the curve of a vault.
  function strip(pairs){
    for(let i=1;i<pairs.length;i++){
      const [a,b]=pairs[i-1],[c,d]=pairs[i]
      indices.push(a,b,c,c,b,d)
    }
  }
  const segments=fine?16:8
  const angles=Array.from({length:segments+1},(_,i)=>Math.PI*i/segments)
  // The five panes have slightly different widths and painted interiors.
  for(const [bay,[cx,rx]] of [[186,111],[490,105],[773,101],[1065,104],[1353,111]].entries()){
    centre=bay*4-8
    const wall=(s,y,d=0,l=1)=>vertex(s,y,d,490+s*.96,y,l)
    const pane=(s,y,l=1)=>vertex(s,y,-.43,cx+s*rx/108,y,l)
    // Recessed glass and a dark contact shadow under the stone surround.
    const sill=[-108,-98,0,98,108]
    strip(sill.map(s=>[pane(s,512,.52),pane(s,216,Math.abs(s)===108?.48:1.14)]))
    const fan=pane(0,216)
    let last
    for(const a of angles){
      const s=108*Math.cos(a),h=96*Math.sin(a)
      const edge=pane(s,216-h,.52)
      if(last!==undefined)indices.push(fan,last,edge)
      last=edge
    }
    // The same cross-section runs up the jambs and over the arch.
    const outline=(radius,depth,shade)=>{
      // Sample across a strip of stone on the return to avoid stretching a
      // single column of texels all the way back to the window.
      const sample=depth<0?127:radius
      const point=(c,h)=>vertex(radius*c,216-(radius-12)*h,depth,490+sample*c*.96,216-(sample-12)*h,shade)
      const end=c=>vertex(radius*c,512,depth,490+sample*c*.96,512,shade)
      return [end(1),...angles.map(a=>point(Math.cos(a),Math.sin(a))),end(-1)]
    }
    const profiles=[[108,-.43,.25],[108,.045,.78]]
    if(fine)profiles.push([111,.105,1.42],[114,.105,.9],[115,.058,.61],[135,.058,1.15])
    profiles.push([138,0,.68])
    const paths=profiles.map(p=>outline(...p))
    for(let i=1;i<paths.length;i++){
      strip(paths[i].map((v,j)=>[paths[i-1][j],v]))
    }
    const outer=paths.at(-1)
    strip(angles.map((a,i)=>[outer[i+1],wall(138*Math.cos(a),0,0,.83)]))
    for(const k of [-1,1])strip([0,216,512].map(y=>[wall(k*138,y,0,.68),wall(k*150,y,0,.38)]))
    // Projecting keystone, including the two exposed returns.
    const key=[[78,19,.24],[120,12,.16]]
    strip(key.map(([y,w,d])=>[wall(-w,y,d,1.32),wall(w,y,d,1.32)]))
    for(const k of [-1,1])strip(key.map(([y,w,d])=>[wall(k*w,y,d,.73),wall(k*w,y,0,.48)]))
    for(const [y,w,d] of key)strip([0,d].map(offset=>[wall(-w,y,offset),wall(w,y,offset)]))
    // Each pier is shared by two neighbouring bays. The narrow stone
    // sample on its shaft leaves the lantern to the actual iron fixture.
    const pier=fine?[
      [0,36,.38],[23,36,.38],[32,25,.24],[65,25,.24],[68,30,.32],
      [82,30,.32],[89,22,.15],[202,22,.15],[209,35,.43],[220,35,.43],
      [230,26,.31],[243,26,.31],[248,22,.26],[385,22,.26],
      [390,27,.34],[399,27,.34],[417,32,.4],[424,36,.48],
      [435,36,.48],[441,31,.37],[486,31,.37],[492,34,.44],[512,34,.44]
    ]:[[0,28,.32],[202,22,.15],[212,35,.43],[248,22,.26],[385,22,.26],[424,36,.48],[512,34,.44]]
    const post=(k,[y,w,d],back=false)=>{
      const shaft=y===248||y===385
      const x=shaft?317+(back?-5:5)*k:339+(back?-17:w)*k
      return vertex(-150+k*w,y,back?0:d,x,y,back?.29:1.1)
    }
    strip(pier.map(p=>[post(-1,p),post(1,p)]))
    for(const k of [-1,1])strip(pier.map(p=>[post(k,p,true),post(k,p)]))
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  return geometry
}

export function stationHall(scene,{part,box,pipe,detail}){
  const stone=new T.MeshBasicMaterial({map:texture('rail/hall'),vertexColors:true,toneMapped:false,side:T.DoubleSide})
  const full=arcade(true),distant=arcade(false)
  const iron=0x231f24,brass=0xc58a46,snow=0xa3bfd9
  const shade=new T.CylinderGeometry(.11,.29,.18,6,1,true)
  const glass=new T.CylinderGeometry(.225,.155,.41,6,2,true)
  const tint=[]
  for(let i=0;i<glass.attributes.position.count;i++){
    const y=glass.attributes.position.getY(i)
    const color=new T.Color(y>.15?0xffac50:y<-.15?0xffc972:0xfff8c2)
    tint.push(color.r,color.g,color.b)
  }
  glass.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  const light=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
  // Opposite platform, clear of the outermost rail and sleepers.
  box(0x475263,-14.69,-.63,-104,2.59,1.24,280)
  box(0x7f8da2,-13.38,-.1,-104,.1,.29,280)
  for(const x of [9.28,-15.4]){
    const dir=x>0?-1:1
    const material=stone.clone()
    material.color.set(dir>0?0xd0c1c7:0xe1dae0)
    for(let i=0;i<14;i++){
      const z=26-20*i
      // Cull each span independently. Both levels keep the same recess
      // and front silhouette, with fewer mouldings beyond the first 30 m.
      const section=new T.LOD()
      section.position.set(x,3.22,z)
      section.rotation.y=dir===1?0:Math.PI
      for(const geo of [full,distant]){
        const mesh=new T.Mesh(geo,material)
        mesh.position.y=-3.22
        section.addLevel(mesh,geo===full?0:30,.1)
      }
      scene.add(section)
      box(0x232431,x+dir*.21,6.22,z,.46,.17,20)
      box(snow,x+dir*.28,6.32,z,.42,.06,20)
      for(let j=0;j<5;j++){
        const door=z+dir*(j*4-8),pier=door-dir*2
        box(0x5a5356,x-dir*.12,.013,door,.69,.046,2.89)
        box(iron,x-dir*.377,3.72,door,.086,.085,2.88)
        box(iron,x-dir*.38,1.33,door,.073,2.66,.047)
        for(const [y,w] of [[1.19,1.02],[3.81,.98]])box(snow,x+dir*.37,y,pier,.26,.051,w)
        // Wall sconces with a hanging bracket, bronze cap and luminous glass.
        const front=x+dir*.72
        box(iron,x+dir*.44,3.42,pier,.61,.065,.079)
        box(iron,front,3.33,pier,.058,.26,.058)
        part(shade,iron,front,3.17,pier,1,1,1)
        part(glass,0xffffff,front,2.87,pier,1,1,1,0,light)
        box(brass,front,2.64,pier,.33,.084,.33)
        detail(true)
        pipe(iron,front,2.56,pier,.13,.14,.13)
        for(const k of [-1,1]){
          box(iron,front+dir*.115,2.87,pier+k*.147,.045,.445,.041)
          box(brass,x-dir*.326,.75,door+k*.075,.052,.31,.034)
        }
        detail(false)
      }
    }
  }
}
