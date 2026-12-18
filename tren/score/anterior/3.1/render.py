"""Render the original score with mido, FluidSynth/FluidR3 GM and FFmpeg."""
from pathlib import Path
import random
import subprocess
import tempfile
import mido

DEST = Path(__file__).resolve().parents[1] / 'public' / 'ost'
BANK = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
# Concert pitches. Keep the four inner voices close across inversions.
changes = {
    'D69':    [38,54,57,59,64],
    'D/F#':   [30,54,57,62,64],
    'D/A':    [33,54,57,62,64],
    'Dmaj9':  [38,54,57,61,64],
    'Gmaj9':  [31,54,57,59,62],
    'Gmaj9/D': [38,54,57,59,62],
    'G/B':    [35,55,57,59,62],
    'G69':    [31,52,57,59,62],
    'Bm7':    [35,50,54,57,62],
    'Bm9':    [35,50,54,57,61],
    'Bm/A':   [33,54,59,62,66],
    'A/C#':   [37,52,57,59,64],
    'Aadd9':  [33,52,57,59,61],
    'G/A':    [33,52,55,59,62],
    'F#m7':   [30,52,57,61,66],
    'E/G#':   [32,52,56,59,64],
    'Em7':    [28,52,55,59,62],
    'Em/D':   [38,52,55,59,64],
    'Cmaj9':  [36,52,55,59,62],
    'Dm9':    [38,53,57,60,64],
    'Dm/F':   [41,53,57,60,62],
    'Bb/D':   [38,53,58,62,65],
    'Bbadd9': [34,53,58,60,62],
    'BbL':    [34,53,57,62,64],
    'Gm/D':   [38,53,55,58,62],
    'Ebmaj9': [39,53,55,58,62],
    'A7':     [33,52,55,57,61],
    'A7sus':  [33,52,55,57,62],
    'Dm7':    [38,53,57,60,62],
}
# Half-beat slots. A dash ties the preceding note. Dots leave space for the band.
home = [
    '. 69 76 - 74 - 71 -', '69 - - . 66 - . 64',
    '66 - 69 73 - 71 - 69', '64 - - - . . . .',
    '71 - 74 - 78 - 76 74', '73 - - 69 . 66 69 -',
    '67 - 71 74 - 76 78 -', '76 - - - . . 71 69'
]
answer = [
    '78 - - 76 74 71 - 69', '71 - - . 74 76 78 81',
    '80 - 76 - 73 - 71 68', '66 - - - . 64 66 69',
    '71 - 74 76 - 78 - 76', '74 - 71 - 67 - 64 -',
    '69 71 73 - 76 - 73 -', '74 - - - - . . .'
]
letter = [
    '. . 66 69 - 76', '74 - - 71 - .', '73 - 69 66 - .', '64 - - - . .',
    '64 67 71 - 74 -', '74 - 71 69 - .', '66 - 64 62 - 59', '61 - - - . .',
    '. 62 66 69 71 74', '76 - 74 71 - 69', '66 - 69 73 - 71', '69 - - . 66 64',
    '67 - - 71 74 76', '78 - 74 71 - .', '69 - 64 61 - .', '62 - - - - .'
]
frost = [
    '. . . 69 76 - - .', '74 - - . . . . .',
    '. . 70 - . 67 - .', '69 - - - . . . .',
    '62 - - 65 69 - 74 -', '. 76 - - . . . .',
    '74 - . . 70 - . .', '69 - - - . . . .'
]
spin = [
    '69 76 74 71 - .', '69 - 66 62 - .', '66 69 73 71 - 69', '64 - - . . .',
    '71 74 76 74 - 71', '69 - 66 64 - .', '67 71 74 76 74 71', '69 - - . . .',
    '69 76 74 71 - 69', '74 71 69 66 - .', '68 71 76 73 - 71', '69 - 66 64 - .',
    '71 - 74 78 76 74', '71 - 67 64 - .', '69 71 73 76 - 73', '74 - - - . .'
]
crossing = [
    '. 69 76 74 - 71', '74 - 78 76 - 74', '73 - - 69 71 73', '76 - 73 - . .',
    '74 - 71 69 67 64', '66 69 73 - 71 -', '74 - . 76 78 81', '76 - - - . .',
    '78 - 76 74 71 69', '71 - 74 78 - 76', '73 71 76 - 69 -', '71 - - 66 - .',
    '67 71 74 - 76 -', '77 - 74 - 70 -', '69 64 61 - 64 -', '66 - - - . .'
]
traces = [
    '69 - - . . 76 - -', '74 - - - 70 - . .', '69 - 65 - 62 - - .', '. . . . . . . .',
    '67 - - 70 74 - . .', '71 - - . 67 - 64 -', '67 - . . 64 - . .', '61 - - - . . . .'
]
# Each eight-bar line has its own changes, including the piano interlude.
outward = 'D69 Gmaj9 Bm9 G/A Gmaj9 F#m7 Em7 G/A'
pedal = 'D69 Gmaj9/D Bm9 G/A Gmaj9 A/C# Em7 G/A'
reply = 'Bm7 Bm/A E/G# D/F# Gmaj9 Em7 Aadd9 D69'
solo = 'Dmaj9 Gmaj9 Bm7 G/A Gmaj9 F#m7 Em7 G/A'
glass = 'Dm9 Bb/D Gm/D A7sus Dm7 BbL Ebmaj9 A7sus'
negative = 'D69 Bbadd9 Dm/F A7sus Gm/D Cmaj9 G/A A7'
note = 'D69 Gmaj9 Bm9 F#m7 Em7 Gmaj9 Bm7 Aadd9'
letter_end = 'D69 G69 Bm9 D/A Em7 Gmaj9 Aadd9 D69'
ridge = 'D69 Gmaj9 F#m7 Aadd9 Em7 Bm9 Gmaj9 G/A'
summit = 'D69 Gmaj9 Aadd9 Bm9 Em7 Bbadd9 Aadd9 D69'

def form(*lines):
    assert all(len(row.split())==8 for row in lines)
    return ' '.join(lines).split()

tracks = [
    ('anden','Correo de Zúrich',91,8,form(outward,pedal,reply,solo,outward,reply),home+answer,'travel'),
    ('hielo','La letra de la nieve',62,8,form(glass,'Dm9 Bbadd9 Ebmaj9 A7sus Dm7 BbL Gm/D A7sus',glass),frost,'mist'),
    ('gira','Para que baile',92,6,form(outward,reply,pedal,reply),spin,'spin'),
    ('foto','Papel de plata',78,8,form(negative,'D/A Bb/D Dm7 A7sus Gm/D Em7 G/A A7',negative),traces,'memory'),
    ('martes','Una silla más',72,6,form(note,letter_end,'D69 G/B Bm9 A/C# Em/D Gmaj9 Bm7 Aadd9',letter_end),letter,'letter'),
    ('puente','La ventana en blanco',86,6,form(ridge,summit,ridge,summit),crossing,'flight'),
    ('vuelta','Sainte-Lyre',84,8,form(outward,reply,pedal,reply,
        'D69 Gmaj9 E/G# D/A G/B Em7 A/C# D69'),home+answer,'return')
]
# Program, volume, panorama and reverb send.
band = [(26,112,58,46),(24,98,31,34),(4,85,89,39),(32,106,62,12),
        (48,58,72,51),(0,91,73,42),(11,62,98,52),(53,47,45,62),
        (25,80,105,28),(0,82,64,26),(27,66,94,49),(89,49,46,56)]

def write_score(piece,path):
    slug,title,bpm,meter,chart,melody,feel=piece
    rng=random.Random(slug)
    bars=chart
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
        start=max(i*meter*240,round(pos*240)+rng.randint(-6,6))
        end=start+round(duration*240)
        if ch != 9:
            end=min(end,(i+1)*meter*240-5)
        events.append((start,ch,n,round(velocity+rng.uniform(-3,3))))
        events.append((end,ch,n,0))
    for i,symbol in enumerate(bars):
        b=i*meter
        bass,*voicing=changes[symbol]
        section=i//8
        phrase=i%8
        final=i==len(bars)-1
        tender=feel in ('letter','return')
        drive=False
        night=feel in ('mist','memory')
        strong=(feel=='spin' and section==2) or (feel=='travel' and section in (1,2,4,5)) or (feel=='return' and section in (2,3))
        # Low strings and acoustic bass are phrased independently.
        play(3,b,bass,2.68 if strong else meter*.82,79 if strong else 65)
        if strong and not final:
            play(3,b+3,bass+12,1.36,73)
            if meter>=7:
                # Use an actual chord tone in the low voice, even on slash chords.
                target=changes[bars[i+1]][0]
                walk=[v-shift for v in voicing for shift in (12,24) if 30<=v-shift<=46 and v-shift != bass]
                play(3,b+5,min(walk,key=lambda n:abs(n-target)),1.18,57)
        if night or (section in (1,3,5) and phrase not in (3,7)):
            for v in voicing[1:]:
                play(11 if night else 4,b+.12,v,meter-.27,51 if night else 48)
        if feel!='mist':
            for j,v in enumerate(voicing):
                play(2,b+.04*j,v,3.1 if strong else meter-.3,49+j*3)
                if strong: play(2,b+meter-2.56+j*.035,v,1.06,44+j*2)
        if not night or (phrase in (1,4,5)):
            picking=[0,2,1,3,2,1,3,1] if phrase%2 else [0,1,3,2,1,2,0,3]
            for k,j in enumerate(picking[:meter]):
                if (night and k%3) or (final and k>3) or (feel=='letter' and k==4): continue
                play(8,b+k,voicing[j],1.49 if not drive else .79,53 if k in (0,3) else 42)

        if feel=='mist':
            play(5,b,bass+12,5,44)
            if phrase in (2,6): play(6,b+5.5,voicing[1]+12,1.85,39)
        if feel=='spin' and not final:
            for k in (0,1,2,3,4,5): play(9,b+k,70,.25,48 if k%3==0 else 29)
        elif strong and not final:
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
        if feel=='letter' and i<4: line=['.']*meter
        if final and feel=='return': line='74 - - - - - - -'.split()
        assert len(line)==meter, (slug,i,line)
        for j,item in enumerate(line):
            if not item.isdigit(): continue
            n=int(item)
            dur=1
            while j+dur<len(line) and line[j+dur]=='-': dur+=1
            lead=0
            if feel=='spin': lead=[6,1,0,6][section]
            if feel=='flight': lead=5 if section%2==0 else 1
            if feel=='travel' and section==3: lead=5
            if feel=='letter': lead=5 if section<2 else 1
            if feel=='memory': lead=6 if section==0 else 0
            if feel=='mist': lead=0 if section==1 else 5
            if feel=='return' and section==0: lead=1
            velocity=(84 if not night else 69)+(5 if dur>1 else -4)
            velocity+=(-4,0,4,-5,1,5,3,-6)[phrase]
            play(lead,b+j+.045,n,dur*(.96 if dur>1 else .85),velocity)
            if strong and section in (3,5) and dur>2:
                play(7,b+j+.11,n-12,dur*.94,65)
            if lead==0 and dur>=3:
                play(10,b+j+.81,n,dur*.64,34)
        if phrase in (3,7) and not final and not drive and line[-2:]==['.','.']:
            for k,j in enumerate([3,2,1]): play(6,b+meter-2+k*.59,voicing[j]+12,1.3,44)
    last=0
    for tick,ch,n,v in sorted(events):
        track.append(mido.Message('note_on',channel=ch,note=n,velocity=v,time=tick-last))
        last=tick
    track.append(mido.MetaMessage('end_of_track',time=max(0,len(bars)*meter*240-last)))
    song.save(path)

def render(piece, bounces=None):
    from espacio import stems, mix
    slug,title,*_=piece
    with tempfile.TemporaryDirectory() as tmp:
        mid=Path(tmp)/'score.mid'
        wav=Path(tmp)/'stereo.wav'
        if bounces is None:
            write_score(piece,mid)
            bounces = stems(mid, BANK)
        _,_,bpm,meter,chart,_,_=piece
        seconds=len(chart)*meter*30/bpm
        mix(bounces,slug,seconds,wav)
        filters='highpass=f=32,lowpass=f=15500,acompressor=threshold=0.12:ratio=2:attack=25:release=260,loudnorm=I=-17:TP=-1.6:LRA=10,aresample=44100'
        filters+=f',afade=t=out:st={seconds-1.25}:d=1.24,atrim=end={seconds}'
        subprocess.run(['ffmpeg','-v','error','-y','-i',str(wav),'-af',filters,'-ar','44100','-codec:a','libmp3lame','-b:a','160k','-metadata','title='+title,'-metadata','album=El tren de Sainte-Lyre','-metadata','track='+str(tracks.index(piece)+1),str(DEST/(slug+'.mp3'))],check=True)
        print(title,flush=True)
if __name__=='__main__':
    DEST.mkdir(exist_ok=True)
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(max_workers=3) as pool:
        list(pool.map(render,tracks))
