import {lyrics,phraseLength,draftLength} from './song.js'
export const papers=[
  ['It was a dark and stormy night.','Era una noche oscura y tormentosa.','Stolen. Badly. · Robada. Y mal.'],
  ['The monster was misunderstood.','El monstruo era un incomprendido.','My mum would love it. That’s the problem. · A mi madre le encantaría. Ese es el problema.'],
  ["Nobody on this train knows I'm scared.",'Nadie en este tren sabe que tengo miedo.','…'],
  ['Chapter one, in which nothing happens.','Capítulo uno, en el que no pasa nada.','Honest, at least. · Por lo menos es sincero.'],
  ['Milk, bread, two apples.','Leche, pan, dos manzanas.','Ignore that. · Ignora eso.']
]
export const hiding=[[.6,-1.3],[-1.1,1.3],[.35,4.7],[-.41,-6.9]]
const clamp=x=>Math.max(0,Math.min(1,x))
export function event(part,{s,scene,audio,story,button,add,panel,next,save,background,sound,base}){
  let update=null,key=null
  const card=(title,text,style='')=>panel(title,text,'task game '+style)
  const go=(c,text='Continuar →')=>button(c,text,next,'advance')
  const animate=(seconds,frame,end,maxStep=Infinity)=>{
    let t=0
    update=dt=>{
      t+=Math.min(dt,maxStep)
      frame(clamp(t/seconds),t)
      if(t>=seconds){update=null;end()}
    }
  }
  function select(c,labels,action){
    let i=0
    const opts=labels.map((label,j)=>button(c,label,()=>action(j)))
    key=k=>{
      if(k===' ')opts[i].click()
      else if(k.startsWith('Arrow')){
        i=(i+(['ArrowLeft','ArrowUp'].includes(k)?-1:1)+opts.length)%opts.length
        opts[i].focus()
      }else return false
      return true
    }
    return opts
  }
  function fadeMessage(title){
    const c=card('',title,'caption')
    return c.querySelector('p')
  }
  switch(part.type){
    case 'title':
      fadeMessage('Zúrich  ·  24 de diciembre  ·  20:36')
      animate(8,()=>{},next)
      break
    case 'depart':{
      story.replaceChildren()
      audio.hiss()
      audio.depart()
      if(!scene)fadeMessage('Junto a la ventanilla, Cecilia ve a un niño correr saludando a su papá. El niño tropieza. Cecilia se inclina hacia el cristal. Su mamá lo ayuda a levantarse y él vuelve a saludar.')
      const steps=[2.24,2.53,2.82,3.11,3.39,3.68,3.97,4.25,4.54,5.12]
      let i=0
      animate(part.seconds,(_,t)=>{
        if(t>=steps[i]){
          audio.platformStep(i===steps.length-1)
          i++
        }
      },next)
      break
    }
    case 'voicenote':{
      const c=card('Nota de voz','0:'+draftLength,'voice')
      const wave=add(c,'div','','wave')
      wave.setAttribute('aria-hidden','true')
      for(let i=0;i<72;i++)add(wave,'i').style.height=(6+55*Math.abs(Math.sin(.175*i)*Math.sin(5*i)))+'px'
      const duration=c.querySelector('p')
      const memo={take:0,listen:0,played:0,tap:0,off:0}
      if(scene)scene.memo=memo
      sound(null)
      let time=0,started=false,clock=null
      const ease=(t,a,b)=>{
        const u=clamp((t-a)/(b-a))
        return u*u*(3-2*u)
      }
      // Only the recording uses the audio clock. Picking up and pocketing
      // the phone must also work when audio is muted or still loading.
      update=dt=>{
        time+=Math.min(dt,.12)
        memo.take=ease(time,.04,1)
        memo.tap=ease(time,.94,1.08)-ease(time,1.08,1.2)
        if(!started&&(!scene||time>=1.76)){
          started=true
          audio.song('memo',s).then(read=>{clock=read})
        }
        if(clock!==null){
          memo.played=Math.max(memo.played,clock?.()??(memo.played+dt))
          const progress=clamp(memo.played/draftLength)
          wave.style.setProperty('--played',progress*100+'%')
          const remaining='0:'+String(Math.ceil(draftLength*(1-progress))).padStart(2,'0')
          if(duration.textContent!==remaining)duration.textContent=remaining
        }
        memo.listen=ease(time,1.16,1.82)*(1-ease(memo.played,draftLength+.12,draftLength+.74))
      }
      const erase=button(c,'Borrar',()=>{
        audio.stopSong()
        erase.disabled=true
        if(!scene){audio.note(295,0,.08);sound('anden');next();return}
        const {listen,take}=memo
        const press=.45*listen+.32*(1-take)
        animate(press+1.04,(_,t)=>{
          memo.listen=listen*(1-ease(t,0,.45))
          const after=t-press
          memo.take=(take+(1-take)*ease(t,0,.32))*(1-ease(after,.26,1.04))
          memo.tap=ease(after,0,.14)-ease(after,.14,.29)
          if(after>=.14&&!memo.off){
            memo.off=1
            audio.note(295,0,.08)
            c.classList.add('deleted')
          }
        },()=>{sound('anden');next()},.12)
      },'erase')
      key=k=>k===' '&&(erase.click(),true)
      break
    }
    case 'spin':{
      if(scene){scene.detail='trompo';scene.spin=0}
      const c=card('El zumbayllu  ·  '+(part.sing?'2 / 2':'1 / 2'),'Pulsa cuando la aguja pase por la franja verde.','dock')
      const bar=add(c,'div','','meter'),needle=add(bar,'i')
      let angle=-Math.PI/2,x=0
      update=dt=>{angle+=dt*2.7;x=Math.sin(angle);needle.style.left=(50+x*49)+'%'}
      const launch=button(c,part.sing?'Cantar y lanzar':'Lanzar',()=>{
        key=null;launch.remove();bar.remove()
        const duration=part.sing?draftLength:Math.round(9-5*Math.abs(x))
        s.spinRecord=Math.max(s.spinRecord||0,duration)
        if(part.sing){sound(null);audio.song('spin',s)}
        const out=c.querySelector('p')
        if(!scene)add(c,'div','◈','flatTop')
        let count=0
        animate(duration,(k,t)=>{
          if(scene)scene.spin=k
          if(Math.floor(t)!==count){
            count=Math.floor(t)
            if(part.sing)audio.note(790,0,.058,.07)
            if(count%3===1)audio.hum(.4)
          }
          out.textContent=part.sing?(t>=2*phraseLength?'súbela al tren…':lyrics[Math.floor(t/phraseLength)])+'  ·  '+count+' s':'Vale  ·  '+count+' s'
        },()=>{
          if(scene)scene.spin=1
          out.textContent=duration+' segundos   ·   Récord del tren  '+s.spinRecord+' s'
          sound('gira');save();go(c)
        })
      })
      key=k=>k===' '&&(launch.click(),true)
      break
    }
    case 'curve':{
      const c=card('¡La curva!','Sujeta las tazas y el panetón antes de que caigan. Usa ← → y espacio o toca cada objeto.','curve')
      const launch=button(c,'Prepararme',()=>{
        launch.remove();audio.brake()
        const table=add(c,'div','','table')
        const held=new Set()
        const objects=select(table,['Taza 1','Taza 2','Panetón','Trompo'],i=>{
          if(i===3||!objects[i].dataset.live)return
          held.add(i);objects[i].disabled=true;objects[i].classList.add('held')
          audio.note(1110+i*150,0,.36,.28)
        })
        objects.forEach((b,i)=>{b.className='item obj'+i;b.style.top=(3+i*24)+'%'})
        animate(6,(_,t)=>{
          objects.forEach((el,i)=>{
            if(held.has(i))return
            const k=clamp((t-i*1.16)/2.49)
            el.style.left=(5+94*k*k)+'%'
            if(k<1)el.dataset.live='true'
            else if(!el.disabled){
              el.disabled=true;el.hidden=true
              if(i<2){audio.porcelain();audio.say('¡Ay!')}
            }
          })
        },()=>{s.cups=held.size;s.cake=held.has(2);next()})
      })
      key=k=>k===' '&&(launch.click(),true)
      break
    }
    case 'papers':{
      const c=card('En la mesa de Mary','Desarruga al menos tres papeles. Elige un comienzo.','paperGame')
      const row=add(c,'div','','balls'),body=add(c,'div')
      const read=new Set()
      const opts=select(row,['I','II','III','IV','V'],i=>{
        audio.hiss(.18)
        read.add(i);opts[i].classList.add('open')
        body.replaceChildren()
        const page=add(body,'div','','crumple')
        add(page,'del',papers[i][0]);add(page,'p',papers[i][1])
        add(body,'small','Mary  ·  '+papers[i][2])
        if(read.size>=3)button(body,'Elegir este principio',()=>{s.maryLine=i;next()},'advance')
        else add(body,'b',read.size+' de 3')
      })
      break
    }
    case 'count':{
      const c=card('Vale se esconde','¡Cuenta hasta diez!','dock')
      select(c,['Contar con los ojos cerrados','Contar… mirando un poquito'],peek=>{
        key=null
        const label=fadeMessage('')
        if(!peek)story.classList.add('eyes')
        audio.steps(.7)
        if(scene)scene.chase={round:1,run:0,peek}
        let laugh=false
        animate(4,(k,t)=>{
          if(scene)scene.chase.run=k
          label.textContent=peek&&t>1.25&&t<3?'¡Tramposa! ¡Te vi mirando!':Math.min(10,1+Math.floor(t*2.5))
          if(!laugh&&t>1.25){laugh=true;audio.giggle(.6)}
        },()=>{story.classList.remove('eyes');next()})
      })
      break
    }
    case 'seek':{
      const r=part.round,[x,z]=hiding[r-1],target=Math.atan2(-x,2.2-z)
      let snored=false,yaw=0,misses=0,wait=0,elapsed=0
      const fourth=r===4
      const chase={round:r,run:r===1||fourth?1:0,yaw}
      if(scene)scene.chase=chase
      const c=card('Escondidas  ·  '+r+' / 4',fourth?'…':r===3?'¡Frío! ¡No mires atrás!':'¡Ya! Gira y prueba el flash.','dock seek')
      const label=c.querySelector('p')
      if(r===2){
        const listen=button(c,'Escuchar detrás del asiento',()=>{
          if(chase.found||snored)return
          snored=true;listen.remove()
          audio.hum(.82)
          label.textContent='Detrás del asiento no está Vale. Está Herr Baumann, roncando con la corona en su sitio.\nVale · ¡Frío! ¡Ese es el rey!'
          if(scene)scene.moment={type:'king',awake:false}
        })
      }
      const error=()=>Math.abs(Math.atan2(Math.sin(target-yaw),Math.cos(target-yaw)))
      const turn=step=>{
        if(wait>0||chase.found||fourth&&misses>=2)return
        if(scene)scene.moment=null
        yaw+=step;chase.yaw=yaw
        if(!fourth){
          label.textContent=error()<.25?'¡Caliente, caliente!':error()<.6?'¡Tibio!':'¡Frío!'
          audio.giggle(Math.sin(yaw-target)*.7)
        }
      }
      const sing=()=>{
        key=null
        const box=card('Silencio','Vale está escondida y tiene miedo. Si gritas o la deslumbras, se va a esconder más.')
        const feedback=add(box,'small')
        let tries=0
        const answer=i=>{
          if(i===1){
            audio.song("call",s)
            if(scene)scene.chase={round:4,run:1,yaw:0}
            next();return
          }
          if(i===2&&scene)scene.burst=.42
          feedback.textContent=i===0?'Vale no contesta. Se oye un sollozo ahogado.':'El flash la deslumbra. Se oye un llanto, pero no sabes de dónde viene.'
          if(++tries===3)button(box,'Saltar',()=>answer(1))
        }
        select(box,['Llamarla más fuerte','Cantar la canción del zumbayllu','Disparar el flash a todos lados'],answer)
      }
      const shoot=()=>{
        if(wait>0||chase.run<1||chase.found||fourth&&misses>=2)return
        if(scene)scene.moment=null
        audio.shutter();wait=.44
        if(scene)scene.burst=.42
        story.classList.remove('flashed');void story.offsetWidth;story.classList.add('flashed')
        if(!fourth&&error()<.25){
          chase.found=true;chase.reveal=0;audio.giggle(0)
          label.textContent='¡Aquí!'
          key=null;animate(1.35,k=>{chase.reveal=Math.min(1,k*2)},next)
        }else if(fourth){
          if(++misses===2){key=null;animate(.48,()=>{},sing)}
        }else{
          label.textContent='¡Frío! ¡Congelado!'
          if(++misses>=3)label.textContent=['¡Entre los asientos de la derecha! Ups.','¡Estoy cerca de la mesa! Ups.','¡No mires atrás!'][r-1]
          if(misses===3)button(c,'Saltar',()=>{chase.yaw=yaw=target;wait=0;shoot()})
        }
      }
      button(c,'◀',()=>turn(.2))
      button(c,'⚡ Flash',shoot)
      button(c,'▶',()=>turn(-.2))
      button(c,'↻ Mirar atrás',()=>turn(Math.PI))
      let drag
      story.onpointerdown=e=>{if(!e.target.closest('button'))drag=e.clientX}
      story.onpointermove=e=>{if(drag!=null&&Math.abs(e.clientX-drag)>10){turn((e.clientX-drag)*.006);drag=e.clientX}}
      story.onpointerup=story.onpointercancel=()=>{drag=null}
      key=k=>{
        if(k===' ')shoot()
        else if(k==='ArrowLeft'||k==='ArrowRight')turn(k==='ArrowLeft'?.2:-.2)
        else if(k==='ArrowDown')turn(Math.PI)
        else return false
        return true
      }
      if(chase.run<1)audio.steps(r===2?-.8:.6)
      update=dt=>{
        wait-=dt;elapsed+=dt
        if(chase.run<1)chase.run=clamp(elapsed/2.3)
        if(r===2&&!snored&&elapsed%3<dt)audio.hum(.82)
        if(!scene)c.style.borderColor=error()<.25&&!fourth?'#f4bc67':'#566276'
      }
      break
    }
    case 'rescue':{
      const c=card('Coche 03','Un farol rojo ilumina a Vale. Cuando Cecilia se acerca, la luz se aleja hacia la puerta. Es imposible distinguir quién lo lleva.','dock')
      if(scene){
        scene.chase={round:4,run:1,yaw:0,rescue:0}
        c.hidden=true
      }
      animate(7,k=>{if(scene)scene.chase.rescue=k},()=>{
        if(scene)c.querySelector('p').textContent='Vale levanta la mirada.'
        c.hidden=false
        go(c,'Acercarme →')
      },.12)
      break
    }
    case 'timer':{
      const c=card('Zürich HB · 22:52','El tren de vuelta sale en tres minutos.')
      select(c,['Bajar al andén','Quedarme en mi asiento'],i=>{s.stay=i;s.timedOut=false;next()})
      break
    }
    case 'selfie':{
      if(s.aurora.length>=4){next();break}
      const c=card('Foto de grupo','Pulsa varias veces para llegar al hueco antes de la foto. ¡Cuidado con el hielo!','dock')
      if(scene){scene.center();scene.groupPhoto={progress:0}}
      else background('foto-grupo')
      const start=button(c,'◎ Poner temporizador (10 s)',()=>{
        start.remove()
        let distance=0,sec=11,prior=0
        const run=button(c,'Correr',()=>{distance=clamp(distance+.094)})
        key=k=>k===' '&&(run.click(),true)
        animate(10,(k,t)=>{
          distance=clamp(distance-Math.max(0,Math.sin(3*t))*.039*(t-prior));prior=t
          const n=Math.ceil(10-10*k)
          if(n!==sec){audio.note(900,0,.08);sec=n}
          c.querySelector('p').textContent=n+' s  ·  '+Math.round(distance*100)+' %'
          if(scene)scene.groupPhoto.progress=distance

        },()=>{
          run.disabled=true;key=null
          s.pose=distance>=.8?2:distance>=.31?1:0
          const keep=src=>{
            s.aurora.push({src,caption:'La foto de grupo. Salgo yo.'});save()
            audio.shutter()
            if(scene){scene.exposure=false;scene.captureSize=null;scene.groupPhoto=null}
            const d=panel('Col de la Lyre','La foto de grupo. Salgo yo.','develop')
            add(d,'img','','print').src=src;go(d)
          }
          if(!scene){s.pose=1;return keep(base+'foto-grupo.webp')}
          scene.groupPhoto.pose=s.pose
          scene.exposure=true;scene.captureSize=[1200,750];scene.capture=keep
        })
      })
      key=k=>k===' '&&(start.click(),true)
      break
    }
    default:return null
  }
  return {tick:dt=>update?.(dt),press:k=>key?.(k)}
}
