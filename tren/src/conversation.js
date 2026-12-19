// Only face-to-face exchanges. Keep the last listener in frame for Cecilia's reply,
// including when restoring a save in the middle of a conversation.
const speakers={'Señor de la corona':'king','Estudiante':'man','Revisora':'guide','Inés':'singer','Mamá de Vale':'clerk','Vale':'child','Mary':'author','Chica del cuaderno':'author'}
const encounters={
  despedidas:null,paneton:null,cuentos:null,revisora:'guide',viajera:'singer',cristal:null,tazas:'clerk',postal:null,nina:'child',
  trompo:'child',ventano:'guide',dibujo:null,apagon:null,espejo:null,mary:'author',
  pagina:'author',butaca:'singer',rojo:'guide',piano:null,ventana:null,mirador:null,tren:null
}
export function conversation(place,index,line){
  const {id,lines}=place
  if(typeof line!=='string'||!Object.hasOwn(encounters,id))return null
  if(id==='revisora'&&index===lines.length-1||id==='butaca'&&index>1||
     id==='dibujo'&&index<4||id==='tren'&&index>=lines.findIndex(l=>l.view==='coach'))return null
  if(id==='despedidas'&&index>5&&index<11)return 'child'
  if(id==='espejo'&&index>=lines.length-2)return 'child'
  if(id==='apagon'&&index<lines.findIndex(l=>l.dark===false)){
    // Let the chase camera show the hiding places and the blackout.
    if(index>7 && !line.startsWith('Chica del cuaderno|'))return null
  }
  for(let i=index;i>=0;i--){
    const cue=i===index?line:lines[i]
    if(typeof cue!=='string'){
      if(['aurora','selfie'].includes(cue.type))break
      continue
    }
    const speaker=cue.split('|')[0]
    if(speakers[speaker])return speakers[speaker]
  }
  return encounters[id]
}
