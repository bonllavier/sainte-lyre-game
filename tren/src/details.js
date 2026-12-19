import * as T from 'three'

// Positions are on the same tables and seats the player passes in the aisle.
export const views={
  asiento:[[.06,1.38,-3.4],[1.04,1,-4.66]],
  curve:[[1.02,1.94,-3.97],[1.022,.82,-3.96]],
  cristal:[[.12,1.39,-3.95],[1.7,1.46,-3.95]],
  pagina:[[-.67,1.29,1.39],[-1.21,.84,1.26]],
  ventana:[[-.08,1.44,1.32],[-1.52,1.42,1.32]],
  trompo:[[.11,1.25,1.5],[.88,.93,1.26]],
  piano:[[.69,1.73,-4.31],[.036,1.08,-5.34]]
}
export function details(group,room){
  const mesh=(g,c,x,y,z)=>{
    const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.72}))
    m.position.set(x,y,z);group.add(m);return m
  }
  const box=(c,x,y,z,w,h,d)=>mesh(new T.BoxGeometry(w,h,d),c,x,y,z)
  const sign=(text,w,h,x,y,z)=>{
    const canvas=document.createElement('canvas')
    canvas.width=512;canvas.height=256
    const ctx=canvas.getContext('2d')
    ctx.fillStyle='#eddeb9';ctx.fillRect(0,0,512,256)
    ctx.strokeStyle='#a37b40';ctx.lineWidth=5;ctx.strokeRect(12,12,488,232)
    ctx.textAlign='center';ctx.font='italic 96px Georgia';ctx.fillStyle='#5c3522'
    ctx.fillText(text,text==='11'?174:256,160,470)
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
    if(text==='11'){
      const stamp=new Image()
      stamp.onload=()=>{ctx.drawImage(stamp,246,46,165,165);map.needsUpdate=true}
      stamp.src=import.meta.env.BASE_URL+'sandia.svg'
    }
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
    plane.position.set(x,y,z);group.add(plane);return plane
  }
  if(room==='coach'){
    sign('12',.4,.19,1.074,1.46,-4.739).rotation.y=-.22
    const reserve=sign('Reservado · Zúrich → Sainte-Lyre',.79,.15,1.074,1.26,-4.74)
    const portrait=new T.TextureLoader().load(import.meta.env.BASE_URL+'cecilia.webp')
    portrait.colorSpace=T.SRGBColorSpace
    const material=new T.MeshBasicMaterial({map:portrait,transparent:true,opacity:.34,depthWrite:false,blending:T.AdditiveBlending})
    const reflection=new T.Mesh(new T.CircleGeometry(.33,48),material)
    reflection.rotation.y=-Math.PI/2
    reflection.position.set(1.65,1.45,-3.78)
    group.add(reflection)
    const coat=box(0x741831,1.05,.853,-4.42,.51,.62,.105)
    const ticket=sign('11',.16,.087,.894,1.13,-4.357)
    return (_,st)=>{
      reserve.visible=!st.sleeping
      reflection.visible=st.detail==='cristal'
      coat.visible=st.coat
      ticket.visible=st.coat
    }
  }
  if(room==='night'){
    box(0xdfbd89,-1.12,.808,1.25,.43,.066,.45)
    box(0xffedce,-1.12,.848,1.25,.32,.018,.4)
    for(let i=0;i<17;i++)box(0x573f35,-1.22+i*.014,.858,1.25,.003,.002,.21+.08*Math.sin(i*4))
    box(0x543223,-1.10,.864,1.09,.2,.009,.009).rotation.y=.24
    box(0x9e3144,-.928,.86,1.25,.026,.008,.402)
    let inscription
    return (_,st)=>{
      if(inscription||!st.maryLine)return
      inscription=sign(st.maryLine,.36,.064,-1.25,.862,1.25)
      inscription.rotation.order='YXZ'
      inscription.rotation.set(-Math.PI/2,Math.PI/2,0)
    }
  }
  if(room==='music'){
    // Frost on the outside of the glass, and behind it the aurora as the eye sees it: a reddish smudge.
    const canvas=document.createElement('canvas')
    canvas.width=256;canvas.height=128
    const ctx=canvas.getContext('2d')
    const glow=ctx.createRadialGradient(128,70,4,128,70,120)
    glow.addColorStop(0,'rgba(255,170,175,.85)');glow.addColorStop(.5,'rgba(190,120,150,.35)');glow.addColorStop(1,'rgba(0,0,0,0)')
    ctx.fillStyle=glow;ctx.fillRect(0,0,256,128)
    const smudge=new T.Mesh(new T.PlaneGeometry(1.5,.75),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending}))
    smudge.rotation.y=Math.PI/2;smudge.position.set(-2.4,1.62,1.32);group.add(smudge)
    const fog=new T.Mesh(new T.PlaneGeometry(1.36,.84),new T.MeshBasicMaterial({color:0xd3e6f5,transparent:true,opacity:.5}))
    fog.rotation.y=Math.PI/2;fog.position.set(-1.66,1.42,1.32);group.add(fog)
  }
  if(room==='dining'){
    for(let j=0;j<2;j++){
      const x=j?.89:1.28
      mesh(new T.CylinderGeometry(.104,.074,.14,20),0xfff6db,x,.915,-4.21)
      mesh(new T.CylinderGeometry(.098,.098,.006,20),0x582716,x,.988,-4.21)
    }
    mesh(new T.CylinderGeometry(.175,.145,.025,20),0xf9e5c3,.98,.866,-3.77)
    box(0xb76222,.95,.938,-3.78,.167,.124,.1)
    for(let i=0;i<5;i++)box(0x70a227,1.068,.902,-3.82+i*.025,.022,.025,.022)
    const spin=new T.Group()
    group.add(spin);spin.position.set(.86,.845,1.32)
    const wood=mesh(new T.LatheGeometry([[0,0],[.012,.027],[.081,.10],[.085,.12],[.065,.14],[.019,.15],[.015,.18],[0,.18]].map(a=>new T.Vector2(...a)),24),0xc76733,0,0,0)
    spin.add(wood)
    for(const [y,c] of [[.109,0x13595b],[.122,0xffd669]]){
      const band=mesh(new T.TorusGeometry(.083,.006,6,24),c,0,y,0)
      band.rotation.x=Math.PI/2;spin.add(band)
    }
    const mark=box(0x573023,0,.144,.033,.015,.008,.053)
    spin.add(mark)
    return (t,st)=>{
      const k=st.spin??1
      spin.position.y=.846+.08*Math.max(0,(k-.96)*25)
      spin.rotation.set(.08*Math.cos(6*t),k*93,.12*Math.sin(6*t)+1.49*Math.max(0,(k-.96)*25))
    }
  }
}
