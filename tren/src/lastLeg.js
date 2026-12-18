import './lastLeg.css'

// The printed script alternates translation order. Always put Spanish first.
export function translated(text,who){
  const pair=text.match(/^(.+?)  \[(.+)\]$/)
  if(pair){
    const [,a,b]=pair
    return /^(Für |Ich |Gegen |Keinen |Dieses )/.test(a)?[b,a]:[a,b]
  }
  if(text.includes('  ·  ')&&['Mary','Cecilia','Chica del cuaderno'].includes(who))
    return text.split('  ·  ').reverse()
  return [text]
}
export function subtitle(el,original){
  if(!original)return
  const small=document.createElement('em')
  small.className='translation'
  small.textContent=original
  el.append(small)
}
export function threads({s,add,button,panel,audio,next}){
  const pairs=[
    ['Una sandía de tres pepitas tatuada en la muñeca','Así marcaba mis cuadernos de niña'],
    ['Un billete viejo · Zúrich → Sainte-Lyre · 24.12 · Asiento 11','Mi asiento es el 11'],
    ['Gafas redondas y finas en el reflejo','Las mías'],
    ['«Qué sol hacía ese verano», al ver la foto','La foto del último verano en el barrio'],
    ['Se le escapó «Ceci»','Así me llama Mateo'],
    ['Toca mi canción en el piano y se para en el mismo sitio','Yo también me paro ahí'],
    ['Su abuelita le preguntaba siempre «¿Y luego?» (Vale)','La mía también']
  ]
  if(s.panetonSolved)pairs.push(['Aparta las frutitas verdes del panetón','Yo también'])
  const card=panel('Atar cabos  /  Cuaderno','Elige un recuerdo de cada lado para tender un hilo.','cork')
  const board=add(card,'div','','threads')
  const left=add(board,'div'),right=add(board,'div')
  add(left,'b','Ella');add(right,'b','Yo')
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  board.append(svg)
  const chosen=[],linked=[]
  const hint=card.querySelector('p')
  hint.ariaLive='polite'
  function redraw(){
    svg.replaceChildren()
    const box=board.getBoundingClientRect()
    for(const [a,b] of linked){
      const path=document.createElementNS(svg.namespaceURI,'path')
      const y=node=>node.getBoundingClientRect().top-box.top+node.offsetHeight/2
      const center=linked.length===pairs.length?' L'+box.width/2+' '+box.height*.46:''
      path.setAttribute('d','M'+(left.offsetWidth-4)+' '+y(a)+center+' L'+(board.clientWidth-right.offsetWidth+4)+' '+y(b))
      svg.append(path)
    }
  }
  function pin(side,i){
    const node=button(side?right:left,pairs[i][side],()=>{
      chosen[side]?.classList.remove('pinned')
      chosen[side]=node
      node.classList.add('pinned')
      const [a,b]=chosen
      if(!a||!b)return
      chosen.length=0
      a.classList.remove('pinned');b.classList.remove('pinned')
      if(a.dataset.pair!==b.dataset.pair){
        node.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],180)
        hint.textContent='Ese hilo queda suelto. Prueba otra pareja.'
        return
      }
      linked.push([a,b]);a.disabled=b.disabled=true
      audio.note([370,220,392,220,330,440,370,294][(linked.length-1)%8],0,1.2,.24)
      hint.textContent=linked.length+' de '+pairs.length+' hilos'
      if(linked.length===pairs.length){
        hint.textContent='Todos los hilos van al mismo sitio.'
        const silhouette=add(board,'div','','silhouette')
        silhouette.innerHTML='<svg viewBox="0 0 80 150"><path fill="#2c1c1c" d="M18 9Q35 -2 59 9L54 17H63V20H51Q51 33 43 36L57 41 68 78 61 82 49 58 56 110 47 110 47 144 39 144 36 110 32 144 22 144 24 110 14 110 22 54 9 88 3 85 16 42 30 35Q20 30 24 18Z"/><path fill="#ffbf58" stroke="#422315" stroke-width="3" d="M58 90L65 81 72 90V110H58Z"/></svg>'
        button(card,'¿Quién es la revisora? →',next,'advance')
        card.scrollTop=card.scrollHeight
      }
      redraw()
    })
    node.dataset.pair=i
  }
  pairs.forEach((_,i)=>pin(0,i))
  // A permutation of the actual deck, including any optional cards.
  pairs.forEach((_,i)=>pin(1,(i*5+3)%pairs.length))
  add(card,'aside','Sale borrosa en todas mis fotos. ¿Por qué?')
  if(s.lights.length>=3)add(card,'aside','Se le quebró la voz al saludar a mi abuelita. ¿Por qué?')
  // The board can wrap after a rotation or font load.
  let width,height
  return {press:()=>false,tick(){
    if(width!==board.offsetWidth||height!==board.offsetHeight){
      width=board.offsetWidth;height=board.offsetHeight;redraw()
    }
  }}
}
export function pagePhoto({s,add,panel,audio,button,next}){
  const card=panel('Página tres','¿Le sacas una foto?','finder')
  button(card,'Seguir sin foto',next)
  button(card,'◎  Hacer una foto',()=>{
    audio.shutter()
    const c=document.createElement('canvas'),ctx=c.getContext('2d')
    c.width=800;c.height=500
    const img=new Image()
    card.querySelectorAll('button').forEach(b=>b.disabled=true)
    function develop(){
      if(!card.isConnected)return
      if(img.naturalWidth)ctx.drawImage(img,0,0,800,500)
      ctx.translate(380,309);ctx.rotate(-.09)
      ctx.fillStyle='#ffeaca';ctx.fillRect(-280,-152,560,304)
      ctx.fillStyle='#423533';ctx.font='italic 23px Georgia'
      ;['III','Nadie en este tren sabe que tengo miedo.','Mentira. Ella lo sabía.','Y se quedó igual.','— Mary'].forEach((t,i)=>ctx.fillText(t,-207,-97+i*49))
      ctx.fillStyle='#a31d2b';ctx.fillRect(-260,-172,24,372)
      s.photos.tercera=c.toDataURL('image/jpeg',.9)
      const photo=panel('Página tres','La correa roja y la aurora.','develop')
      add(photo,'img','','print').src=s.photos.tercera
      button(photo,'Guardar en el cuaderno',next,'advance')
    }
    img.onload=img.onerror=develop
    img.src=s.aurora[0]?.src||'foto-grupo.webp'
  },'advance')
}
