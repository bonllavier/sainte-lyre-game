// The script stays readable as plain text. The chat and both tickets share the same watermelon.
export function messageText(node,text){
  if(!text.includes('🍉'))return
  const parts=text.split('🍉')
  node.replaceChildren(parts[0])
  for(const part of parts.slice(1)){
    const icon=new Image()
    icon.src=import.meta.env.BASE_URL+'sandia.svg'
    icon.alt='Sandía de Thendo'
    icon.className='emote'
    node.append(icon,part)
  }
}
