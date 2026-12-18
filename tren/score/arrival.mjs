import {execFileSync} from 'node:child_process'
import {render} from '../src/song.js'
const path='public/ost/'
const bank=new Float32Array(execFileSync('ffmpeg',['-loglevel','error','-i',path+'timbres.mp3','-f','f32le','-'],{maxBuffer:60000000}).buffer)
function encode(name,pcm){
  execFileSync('ffmpeg',['-loglevel','error','-y','-ar','22050','-ac','1','-f','f32le','-i','-','-b:a','128k',path+name+'.mp3'],{input:pcm})
}
// Demo only. In the game the listener chooses both the harmony and final four notes.
for(const [name,mode] of [['zumbayllu','full'],['para-cantar','backing']]){
  encode(name,Buffer.from(render(bank,mode,1,[66,64,62,57]).buffer))
}
