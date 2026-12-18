"""Render the original score with mido, FluidSynth/FluidR3 GM and FFmpeg."""
from pathlib import Path
import random
import subprocess
import tempfile
import mido

DEST = Path(__file__).resolve().parents[1] / 'public' / 'ost'
BANK = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Bass, followed by a rootless voicing, bottom to top.
changes = {
    'D': [38, 54, 57, 61, 64], 'G': [31, 54, 57, 59, 62],
    'B': [35, 50, 54, 57, 61], 'A': [33, 52, 55, 59, 62],
    'F': [30, 52, 57, 59, 61], 'E': [40, 55, 59, 62, 66],
    'C': [36, 52, 55, 59, 62], 'H': [35, 51, 57, 60, 66],
    'T': [34, 53, 57, 60, 64], 'S': [33, 55, 58, 61, 64],
    'L': [38, 53, 57, 60, 64], 'M': [39, 55, 58, 62, 65],
    'P': [38, 50, 56, 57, 63], 'Q': [38, 52, 57, 59, 66],
    'R': [32, 51, 55, 58, 62], 'V': [37, 52, 57, 59, 64]
}
# Half-beat slots. A dash ties the preceding note. Dots leave space for the band.
home = [
    '. 69 76 - 74 - 71 -', '69 - - . 66 - . 64',
    '66 - 69 73 - 71 - 69', '64 - - - . . . .',
    '71 - 74 - 78 - 76 74', '73 - - 69 . 66 69 -',
    '67 - 71 74 - 76 78 -', '76 - - - . . 73 74'
]
answer = [
    '78 - - 76 74 71 - 69', '71 - - . 74 76 78 81',
    '80 - 76 - 73 - 71 69', '66 - - - . 64 66 69',
    '71 - 74 76 - 78 - 76', '74 - 71 - 67 - 64 -',
    '69 71 74 - 76 - 73 -', '74 - - - - . . .'
]
letter = [
    '. . 66 69 - 76', '74 - - 71 - .', '73 - 69 66 - .', '64 - - - . .',
    '64 67 71 - 74 -', '73 - 71 69 - .', '66 - 64 62 - 59', '61 - - - . .',
    '. 62 66 69 71 74', '76 - 74 71 - 69', '66 - 69 73 - 71', '69 - - . 66 64',
    '67 - - 71 74 76', '78 - 74 71 - .', '69 - 64 61 - .', '62 - - - - .'
]
frost = [
    '. . . 69 76 - - .', '75 - - . . . . .',
    '. . 70 - . 69 - .', '. . . . . . . .',
    '62 - - 65 69 - 76 -', '. 75 - . . . . .',
    '67 - . . 66 - . .', '63 - - - . . . .'
]
chase = [
    '62 69 76 - 75 - 69', '. 70 - 69 . 67 63',
    '62 - 65 . 69 72 -', '71 - 68 65 - . .',
    '69 - 76 74 - 72 69', '70 - . 74 77 - 75',
    '74 72 69 - 65 - 62', '61 - . 64 - 67 70'
]
crossing = [
    '. 69 76 74 - 71', '74 - 78 76 - 74', '73 - - 69 71 73', '76 - 73 - . .',
    '74 - 71 69 67 64', '66 69 73 - 71 -', '74 - . 76 78 81', '76 - - - . .',
    '78 - 76 74 71 69', '71 - 74 78 - 76', '73 74 76 - 69 -', '71 - - 66 - .',
    '67 71 74 - 76 -', '77 - 74 - 70 -', '69 64 61 - 64 -', '66 - - - . .'
]
traces = [
    '69 - - . . 76 - -', '74 - - - 70 - . .', '69 - 65 - 62 - - .', '. . . . . . . .',
    '67 - - 70 74 - . .', '71 - - . 67 - 64 -', '66 - . . 65 - . .', '61 - - - . . . .'
]
# Name, title, tempo, metre in eighths, changes, written melody and orchestration.
tracks = [
    ('anden','Dos chocolates',91,8,'DGBAGFEA DGBAGFEA GAFBECAD DGBAGFEA DGBAGFEA GAFBECAD',home+answer,'travel'),
    ('hielo','La mano en el cristal',62,8,'PMLR LTMP PMLR LTMP LMRP LTMS',frost,'mist'),
    ('foto','La primera foto',78,8,'GBT S GCEA GBT S GCEA LTM R GCEA'.replace(' ',''),traces,'memory'),
    ('martes','Los martes',72,6,'DGBF EGBS DGBF EGAD DGBF EGBS DGBF EGAD',letter,'letter'),
    ('revisor','El último billete',118,7,'LMTS LMPS LMTS LMPS LMTS LMPS LMTS LMPS LMTS LMPS LMTS LMPS',chase,'pulse'),
    ('puente','Viento sobre Weisstal',142,6,'BGFA EFB A GFAB ETSD BGFA EFB A GFAB ETSD BGFA EFB A GFAB ETSD'.replace(' ',''),crossing,'flight'),
    ('vuelta','El martes siguiente',84,8,'DGBAGFEA GAFBECAD DGBAGFEA GAFBECAD GAFBECAD',home+answer,'return')
]
# Program, volume, panorama and reverb send.
band = [(26,112,58,46),(24,98,31,34),(4,85,89,39),(32,106,62,12),
        (48,58,72,51),(0,91,73,42),(11,62,98,52),(53,47,45,62),
        (25,80,105,28),(0,82,64,26),(27,66,94,49),(89,49,46,56)]

def write_score(piece,path):
    slug,title,bpm,meter,chart,melody,feel=piece
    rng=random.Random(slug)
    bars=chart.replace(' ','')
    song=mido.MidiFile(ticks_per_beat=480)
    track=mido.MidiTrack()
    song.tracks.append(track)
    track.append(mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(bpm)))
    for channel,(program,volume,pan,reverb) in enumerate(band):
        track.append(mido.Message('program_change',channel=channel,program=program))
        for control,value in [(7,volume),(10,pan),(91,reverb),(93,17 if channel in (0,2,10) else 0)]:
            track.append(mido.Message('control_change',channel=channel,control=control,value=value))
    events=[]
    def play(ch,pos,n,duration,velocity):
        start=max(0,round(pos*240)+rng.randint(-6,6))
        end=start+round(duration*240)
        events.append((start,ch,n,round(velocity+rng.uniform(-3,3))))
        events.append((end,ch,n,0))
    for i,symbol in enumerate(bars):
        b=i*meter
        bass,*voicing=changes[symbol]
        section=i//8
        phrase=i%8
        final=i==len(bars)-1
        tender=feel in ('letter','return')
        drive=feel in ('pulse','flight')
        night=feel in ('mist','memory')
        strong=drive or (feel=='travel' and section in (1,2,4,5)) or (feel=='return' and section in (2,3))
        # Low strings and acoustic bass are phrased independently.
        play(3,b,bass,meter*.63 if not drive else 1.64,79 if strong else 65)
        if strong and not final:
            play(3,b+3,bass+12,1.36,73)
            if meter>=7: play(3,b+5,bass+7,1.24,66)
            next_bass=changes[bars[i+1]][0]
            play(3,b+meter-.65,next_bass+(1 if bass>next_bass else -1),.57,56)
        if night or (section in (1,3,5) and phrase not in (3,7)):
            for v in voicing[1:]:
                play(11 if night else 4,b+.12,v,meter-.27,51 if night else 48)
        if feel!='mist':
            for j,v in enumerate(voicing):
                play(5 if feel=='letter' else 2,b+.04*j,v,3.1 if strong else meter-.3,49+j*3)
                if strong: play(2,b+meter-2.56+j*.035,v,1.06,44+j*2)
        if not night or (phrase in (1,4,5)):
            picking=[0,2,1,3,2,1,3,1] if phrase%2 else [0,1,3,2,1,2,0,3]
            for k,j in enumerate(picking[:meter]):
                if (night and k%3) or (final and k>3) or (feel=='letter' and k==4): continue
                play(1,b+k,voicing[j],1.76 if not drive else .79,59 if k in (0,3) else 48)
                if strong and k in (1,4):
                    play(8,b+k+.49,voicing[(j+1)%4]+12,.43,41)
        if feel=='mist':
            play(5,b,bass+12,5,44)
            if phrase%2==0: play(6,b+5.5,voicing[2]+12,3.9,48)
        if strong and not final:
            for k in range(meter):
                play(9,b+k,42 if drive else 70,.28,45 if k%2 else 30)
                if k%2==0: play(9,b+k+.52,70,.23,30)
            for k in ([0,3.5,5] if meter==8 else [0,3.5]): play(9,b+k,36,.52,70 if drive else 56)
            for k in ([2,6] if meter==8 else [2,5]):
                play(9,b+k,38 if drive else 37,.36,65 if drive else 52)
            if phrase in (3,7):
                for k,n in enumerate([50,47,43]): play(9,b+meter-1.5+.49*k,n,.45,46+k*5)
            if phrase==0: play(9,b,49,2,39)
            if drive:
                for k in (0,1.5,3,4.5):
                    play(10,b+k,bass+12,.68,68)
        elif feel=='travel':
            for k in [0,1,2.5,4,5,6.5]: play(9,b+k,70,.32,33)
        # A rising fifth followed by two descending steps recurs throughout the score.
        line=melody[i%len(melody)].split()
        if feel=='return' and section==4: line=answer[phrase].split()
        if feel=='travel':
            line=(answer if section in (2,5) else home)[phrase].split()
            if section==0 and phrase in (2,4,6): line=['.']*meter
            if section==3: line=[
                '66 - 69 71 73 76 - 78','74 - 71 69 66 - . .',
                '. 64 66 69 71 74 73 69','67 - 64 - . 62 64 69',
                '71 74 78 81 - 78 76 74','73 - 69 71 76 73 - 69',
                '67 71 74 78 76 74 - 71','69 - - - . . 64 66'
            ][phrase].split()
        if feel=='pulse' and section==2: line=traces[phrase].split()[:7]
        if feel=='letter' and i<4: line=['.']*meter
        if final and feel=='return': line='74 - - - - - - -'.split()
        for j,item in enumerate(line):
            if not item.isdigit(): continue
            n=int(item)
            dur=1
            while j+dur<len(line) and line[j+dur]=='-': dur+=1
            lead=0
            if feel=='travel' and section==3: lead=5
            if feel=='letter': lead=5 if section<2 else 1
            if feel=='memory': lead=6 if section==0 else 0
            if feel=='mist': lead=0 if section==1 else 5
            if feel=='return' and section==0: lead=1
            if feel=='pulse' and section in (1,4): lead=5
            velocity=(84 if not night else 69)+(5 if dur>1 else -4)
            play(lead,b+j+.045,n,dur*.95,velocity)
            if strong and section>=1 and dur>1:
                play(7,b+j+.11,n-12,dur*.94,65)
            if lead==0 and dur>1:
                play(10,b+j+.81,n,dur*.64,34)
        if phrase in (3,7) and not final and not drive:
            for k,j in enumerate([3,2,1]): play(6,b+meter-2+k*.59,voicing[j]+12,1.3,44)
    last=0
    for tick,ch,n,v in sorted(events):
        track.append(mido.Message('note_on',channel=ch,note=n,velocity=v,time=tick-last))
        last=tick
    track.append(mido.MetaMessage('end_of_track',time=max(0,len(bars)*meter*240-last)))
    song.save(path)

def render(piece):
    slug,title,*_=piece
    with tempfile.TemporaryDirectory() as tmp:
        mid=Path(tmp)/'score.mid'
        wav=Path(tmp)/'stereo.wav'
        write_score(piece,mid)
        subprocess.run(['fluidsynth','-ni','-q','-r','44100','-g','0.59','-o','synth.reverb.room-size=0.53','-o','synth.reverb.level=0.27','-F',str(wav),BANK,str(mid)],check=True)
        _,_,bpm,meter,chart,_,_=piece
        seconds=len(chart.replace(' ',''))*meter*30/bpm
        filters='pan=stereo|c0=0.85*c0+0.15*c1|c1=0.85*c1+0.15*c0,highpass=f=32,lowpass=f=15500,acompressor=threshold=0.12:ratio=2:attack=25:release=260,loudnorm=I=-17:TP=-1.6:LRA=10,aresample=44100'
        filters+=f',afade=t=out:st={seconds-1.55}:d=1.53,atrim=end={seconds}'
        subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-af',filters,'-ar','44100','-codec:a','libmp3lame','-b:a','160k','-metadata','title='+title,'-metadata','album=The Last Thendon · Los martes','-metadata','track='+str(tracks.index(piece)+1),str(DEST/(slug+'.mp3'))],check=True)
        print(title,flush=True)
if __name__=='__main__':
    DEST.mkdir(exist_ok=True)
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(render,tracks))
