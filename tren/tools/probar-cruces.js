// Ejecutar en el navegador con Vite y ?debug=1. Solo usa los controles del juego.
export async function probarCruces(){
  const find=selector=>document.querySelector(selector)
  const ride=find('#ride'),world=find('#world'),canvas=find('#ride > canvas')
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
  function check(ok,message){
    if(!ok)throw new Error(message)
  }
  async function until(ready,message){
    const start=performance.now()
    while(!ready()){
      check(performance.now()-start<45000,message)
      await frame()
    }
  }
  function visible(){
    return canvas.checkVisibility({opacityProperty:true,visibilityProperty:true})&&
      getComputedStyle(canvas).opacity==='1'&&!ride.classList.contains('flat')
  }
  function panel(){
    if(!find('#menu[open] .debugPanel'))find('.debugToggle').click()
    return document.querySelectorAll('.debugPanel .debugLinks')
  }
  check(find('.debugToggle')&&!find('#board').disabled,'Abre el panel local de pruebas')
  check(!matchMedia('(prefers-reduced-motion: reduce)').matches,'Activa las animaciones para probar los cruces')

  panel()[1].querySelector('button').click() // Paso a nivel
  await until(()=>find('#story .omit'),'No se inició la introducción')
  await until(()=>visible(),'El fundido inicial no muestra la escena')
  find('#story .omit').click()
  await until(()=>!find('#story .omit')&&visible(),'No apareció el andén')
  check(!ride.style.getPropertyValue('--opening-light'),'Quedó activo el fundido de la introducción')

  // El salto al salón da por terminadas las pistas de los coches anteriores.
  panel()[0].querySelectorAll('button')[3].click()
  await until(()=>!world.hidden&&find('.walk')&&visible(),'No se pudo entrar al salón')
  let car=4
  for(const dir of [-1,-1,-1,1,1,1]){
    const tramo=dir>0?3:1
    const label=car+' → '+(car+dir)
    find('[aria-label="Tramo '+tramo+'"]').click()
    find('.walk > button:'+(dir>0?'last':'first')+'-child').click()
    check(world.hidden,'No comenzó la animación de '+label)
    await until(()=>{
      check(visible(),'Se ocultó la escena 3D en '+label)
      return !world.hidden
    },'No terminó el cruce '+label)
    car+=dir
    check(find('.guide')?.textContent.includes('Coche 0'+car)&&
      find('[aria-label="Tramo '+(4-tramo)+'"][aria-pressed="true"]'),
      'Destino incorrecto en '+label)
  }
  return 'Andén y seis cruces verificados'
}
