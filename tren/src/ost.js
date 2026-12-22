const tracks = [
  ['anden','Correo de Zúrich'], ['hielo','La letra de la nieve'],
  ['gira','Para que baile'], ['foto','Papel de plata'],
  ['martes','Una silla más'], ['puente','La ventana en blanco'],
  ['vuelta','Sainte-Lyre'], ['llegada','Lo que estaba ahí'],
  ['zumbayllu','Gira, gira · Canción de Cecilia · 35 s'], ['para-cantar','Gira, gira · Para cantar'],
  ['viaducto','Luz en el viaducto · Portada'],
  ['cabos','La misma pregunta'], ['cruce','Antes de cruzar · Paso a nivel'],
  ['ratito','Un ratito más · La mañana en el banco']
]

function url(slug) {
  if (slug==='viaducto') return document.getElementById('opening').src
  return import.meta.env.BASE_URL + 'ost/' + slug + '.mp3?v=lyre8'
}

export function soundtrack(ctx) {
  const bus = ctx.createGain()
  const focus=ctx.createGain()
  bus.connect(focus).connect(ctx.destination)
  const offsets = new Map()
  const buffers = new Map()
  let current, pending, lingering
  // Decoded once: the opening cue is fetched while the station textures load.
  function load(name){
    if(!buffers.has(name)){
      buffers.set(name, fetch(url(name)).then(r=>{
        if(!r.ok) throw new Error('HTTP '+r.status)
        return r.arrayBuffer()
      }).then(bytes=>ctx.decodeAudioData(bytes)).catch(error=>{
        buffers.delete(name)
        console.warn('No se pudo cargar la pista', name, error)
        return null
      }))
    }
    return buffers.get(name)
  }
  // A cue that plays once and follows a film clock. It seeks instead of drifting when the
  // clock stops (hidden tab, slow frame) and lets its last chord ring after release.
  function cue(name){
    let buffer=null, source=null, gain=null, anchor=0, done=false
    load(name).then(b=>{buffer=b})
    function halt(seconds=.12){
      if(!source) return
      const now=ctx.currentTime
      gain.gain.cancelScheduledValues(now)
      gain.gain.setValueAtTime(gain.gain.value, now)
      gain.gain.linearRampToValueAtTime(0, now+seconds)
      source.stop(now+seconds+.02)
      source=null
    }
    const self={
      sync(at){
        if(done || !buffer) return
        if(at>=buffer.duration) return halt()
        const now=ctx.currentTime
        if(source && Math.abs(now-anchor-at)<.2) return
        halt()
        source=ctx.createBufferSource()
        gain=ctx.createGain()
        source.buffer=buffer
        source.connect(gain).connect(bus)
        gain.gain.setValueAtTime(0, now)
        gain.gain.linearRampToValueAtTime(1, now+(at>.3 ? .35 : .02))
        source.start(now, at)
        anchor=now-at
      },
      stop(seconds=.6){
        done=true
        halt(seconds)
        if(lingering===self) lingering=null
      },
      release(){
        done=true
        lingering=self
      }
    }
    return self
  }
  let deciding=false
  const slowRate=2 ** (-1.5 / 12)
  // Integrate the exponential glide so resuming a loop keeps its musical position.
  function position(track,now){
    const elapsed=now-track.start
    const drift=(track.rate-track.target)*track.tau*(1-Math.exp(-elapsed/track.tau))
    return track.offset+elapsed*track.target+drift
  }
  function decision(active){
    if(active===deciding)return
    deciding=active
    if(!current)return
    const now=ctx.currentTime
    const rate=current.source.playbackRate
    current.offset=position(current,now)
    current.start=now
    current.rate=rate.value
    current.target=active ? slowRate : 1
    current.tau=active ? .42 : .19
    rate.setTargetAtTime(current.target,now,current.tau)
  }
  function fade(seconds=1.15) {
    if (!current) return
    const now = ctx.currentTime
    const { name, source, gain } = current
    offsets.set(name, position(current,now) % source.buffer.duration)
    gain.gain.cancelScheduledValues(now)
    gain.gain.setValueAtTime(gain.gain.value, now)
    gain.gain.linearRampToValueAtTime(0, now + seconds)
    source.stop(now + seconds + .05)
    current = null
  }
  async function switchTo(name, seconds) {
    if (pending && pending.name === name) return
    if (name) lingering?.stop(1.2)
    pending?.cancel.abort()
    pending = null
    if (!name) {
      fade(seconds)
      return
    }
    if (current?.name === name) return
    const cancel = new AbortController()
    pending = {name, cancel}
    try {
      // A prefetched track starts at once. Its samples are handed over, not kept twice.
      const ready = await buffers.get(name)
      buffers.delete(name)
      async function download(){
        const response = await fetch(url(name), {signal:cancel.signal})
        if (!response.ok) throw new Error('HTTP '+response.status)
        return ctx.decodeAudioData(await response.arrayBuffer())
      }
      const buffer = ready || await download()
      if (cancel.signal.aborted) return
      const source = ctx.createBufferSource()
      const gain = ctx.createGain()
      source.buffer = buffer
      source.loop = true
      const now = ctx.currentTime
      const offset = offsets.get(name) || 0
      fade()
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(1, now + .92)
      source.connect(gain).connect(bus)
      const rate=deciding ? slowRate : 1
      source.playbackRate.value=rate
      source.start(now, offset)
      current = {name,source,gain,start:now,offset,rate,target:rate,tau:.42}
    } catch (error) {
      if (!cancel.signal.aborted) {
        fade()
        console.warn('No se pudo cargar la pista', name, error)
      }
    } finally {
      if (pending?.cancel === cancel) pending = null
    }
  }
  return {
    switchTo,
    cue,
    prefetch(name){if(current?.name!==name)load(name)},
    // The next time it plays, it plays from the first bar.
    rewind(name){if(current?.name!==name)offsets.delete(name)},
    decision,
    duck(amount){focus.gain.setTargetAtTime(amount,ctx.currentTime,.32)},
    level(value) {
      bus.gain.setTargetAtTime(value * .66, ctx.currentTime, .12)
    }
  }
}

// The title can play before the railway AudioContext is created.
export function coverTheme(settings) {
  const cover = document.getElementById('cover')
  const button = document.getElementById('coverSong')
  const modal = document.getElementById('music')
  const song = document.getElementById('opening')
  let enabled = true, frame, blocked = false
  try { enabled = localStorage.getItem('lyre-cover-music') !== 'off' } catch {}
  const visible = ()=>!cover.inert && !cover.hidden && !document.getElementById('menu').open && !modal.open && !document.hidden
  function label() {
    const on = !song.paused
    button.textContent = on ? 'Ⅱ Silenciar tema' : blocked && enabled ? '♫ Toca para oír' : '♫ Activar tema'
    button.title = !on && blocked && enabled
      ? 'El navegador requiere un toque en la portada o una tecla para reproducir la música'
      : 'Luz en el viaducto'
    button.setAttribute('aria-pressed',String(on))
  }
  song.addEventListener('playing',()=>{blocked=false;label()})
  song.addEventListener('pause',label)
  label()
  async function start(explicit=false) {
    cancelAnimationFrame(frame)
    const {sound,music} = settings()
    if (!visible() || !enabled || (!explicit && (!sound || !music))) return
    song.volume = (music || .61)*.6
    try { if (song.paused) await song.play() }
    catch (e) {
      if (e.name==='NotAllowedError') blocked=true
      else if (e.name!=='AbortError') console.warn('Tema de portada',e)
    }
    label()
  }
  function stop(fade=false) {
    cancelAnimationFrame(frame)
    if (!fade || song.paused) { song.pause(); label(); return }
    const begin = performance.now(), level = song.volume
    function tick(now) {
      const k = Math.max(0,Math.min(1,(now-begin)/950))
      song.volume = level*(1-k)
      if (k<1) frame=requestAnimationFrame(tick)
      else { song.pause(); label() }
    }
    frame=requestAnimationFrame(tick)
  }
  button.onclick=()=>{
    enabled=song.paused
    try { localStorage.setItem('lyre-cover-music',enabled?'on':'off') } catch {}
    if (enabled) start(true)
    else stop()
  }
  const gift = document.getElementById('gift')
  const open = document.getElementById('openGift')
  open.disabled=false
  open.onclick=()=>{
    open.disabled=true
    // Unlock audio synchronously, while Chrome still has the click gesture.
    cover.inert=false
    start()
    // The raised card reveals the valley around the envelope's top edge.
    const envelope = open.querySelector('.envelope')
    const width = envelope.offsetWidth, height = envelope.offsetHeight
    const zoom = Math.max(1.5*gift.clientWidth/width, 2.6*gift.clientHeight/height)
    envelope.style.setProperty('--zoom',zoom)
    envelope.style.setProperty('--center',open.offsetHeight/2+'px')
    gift.classList.add('unsealed')
    cover.classList.add('unfold')
    const reveal = cover.getAnimations().find(a=>a.animationName==='landscape')
    Promise.allSettled(reveal?[reveal.finished]:[]).then(()=>{
      gift.remove()
      cover.classList.remove('unfold')
      const board=document.getElementById('board')
      const target=board.disabled?document.getElementById('gallery'):board
      target.focus({preventScroll:true})
    })
  }
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) stop()
    else if (visible()) start()
  })
  return {start,stop}
}

export function player(theme) {
  const modal = document.getElementById('music')
  const audio = modal.querySelector('audio')
  const list = modal.querySelector('ol')
  let index = 0
  function select(i) {
    index = i
    const [slug,title] = tracks[i]
    audio.src = url(slug)
    audio.setAttribute('aria-label',title)
    for (const [j,row] of Array.from(list.children).entries()) {
      row.querySelector('button').setAttribute('aria-pressed',String(i===j))
    }
    audio.play().catch(()=>{})
  }
  for (const [i,[slug,title]] of tracks.entries()) {
    const row = document.createElement('li')
    const play = document.createElement('button')
    play.textContent = title
    play.onclick = ()=>select(i)
    const download = document.createElement('a')
    download.href = url(slug)
    download.download = String(i+1).padStart(2,'0')+' - '+title+'.mp3'
    download.setAttribute('aria-label','Descargar '+title)
    download.textContent = '↓ MP3'
    row.append(play,download)
    list.append(row)
  }
  audio.onended = ()=>{if (index+1<tracks.length) select(index+1)}
  document.getElementById('listen').onclick = ()=>{
    theme.stop()
    modal.showModal()
    if (!audio.getAttribute('src')) select(tracks.findIndex(([slug])=>slug==='viaducto'))
    else audio.play().catch(()=>{})
  }
  modal.querySelector('header button').onclick = ()=>modal.close()
  modal.onclose = ()=>{audio.pause();theme.start()}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause()})
}
