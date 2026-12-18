"""Offline stereo spaces. Two sample-aligned bounces keep drums and bass direct."""
from pathlib import Path
import subprocess
import mido

RATE = 44100

def stems(mid, bank):
    song = mido.MidiFile(mid)
    paths = []
    for rhythm in (False, True):
        stem = Path(mid).with_name('rhythm' if rhythm else 'melodic')
        paths.append(stem.with_suffix('.wav'))
        part = mido.MidiFile(ticks_per_beat=song.ticks_per_beat)
        # Muted notes retain their delta time, including rests at the very end.
        part.tracks.append(mido.MidiTrack(
            m.copy(velocity=0) if m.type=='note_on' and (m.channel in (3,9)) != rhythm else m
            for m in song.tracks[0]))
        part.save(stem.with_suffix('.mid'))
        subprocess.run(['fluidsynth','-ni','-q','-r',str(RATE),'-g','0.59',
                        '-R','0','-C','0','-F',paths[-1],bank,stem.with_suffix('.mid')],check=True)
    return paths

import numpy as np
from scipy import signal
from scipy.io import wavfile

# Late decay (RT60 s), pre-delay ms, return RMS dB relative to melody,
# return high-pass / low-pass Hz, slow delay modulation depth ms.
rooms = {
    'anden':   (1.65, 29, -12, 205, 6300, 0),
    'hielo':   (3.85, 45,  -7, 250, 7100, 1.6),
    'foto':    (2.45, 32,  -9, 220, 4300, 0),
    'martes':  (1.55, 36, -12, 180, 5300, 0),
    'gira':    (1.80, 25, -11, 240, 6100, 0),
    'puente':  (2.05, 42, -10, 310, 7000, 0.85),
    'vuelta':  (2.70, 38,  -9, 215, 5650, 0),
}

def impulse(rt, delay, side, rng):
    t = np.arange(round(rt*RATE))/RATE
    # Air absorbs the brightest part faster than the lower midrange.
    diffuse = rng.normal(size=t.size)
    dark = signal.sosfilt(signal.butter(2,2700,fs=RATE,output='sos'),diffuse)
    tail = dark*10**(-3*t/rt) + (diffuse-dark)*10**(-5.6*t/rt)
    tail *= 1-np.exp(-t/.027)
    tail /= np.linalg.norm(tail)
    for ms, level in zip(((3,16,29,49) if side else (0,12,34,43)),(.24,-.16,.13,.09)):
        tail[round(ms*.001*RATE)] += level
    return np.pad(tail.astype('f'), (round(delay*.001*RATE),0))

def drift(audio, depth, side):
    # Only the diffuse return moves. The original attack stays in tune.
    for start in range(0,len(audio),RATE*5):
        end = min(start+RATE*5,len(audio))
        x = np.arange(start,end)
        offset = depth*.001*RATE*np.sin(2*np.pi*(.19+.037*side)*x/RATE+side*2.1)
        yield np.interp(
            x+offset, np.arange(max(0,start-128),min(len(audio),end+128)),
            audio[max(0,start-128):end+128])

def mix(paths,slug,seconds,output):
    rt, delay, db, low, high, depth = rooms[slug]
    length = round(seconds*RATE)
    def read(path):
        sr, samples = wavfile.read(path)
        assert sr==RATE and samples.dtype==np.int16
        return np.pad(samples[:length].astype('f')/32768,((0,max(0,length-len(samples))),(0,0)))
    direct, rhythm = map(read,paths)
    rng = np.random.default_rng(1977)
    send = signal.sosfilt(signal.butter(2,[low,high],btype='bandpass',fs=RATE,
                                       output='sos'),direct.mean(axis=1)).astype('f')
    wet = np.empty_like(direct)
    for side in (0,1):
        result = signal.oaconvolve(send,impulse(rt,delay,side,rng))[:length]
        wet[:,side] = np.concatenate(list(drift(result,depth,side))) if depth else result
        wet[:,side] *= direct.std()*10**(db/20)/max(wet[:,side].std(),1e-8)
    # Narrow only the dry stems. Leave room for the stereo reflections at the edges.
    direct += rhythm
    audio = direct*.71 + direct.mean(axis=1,keepdims=True)*.29 + wet
    wavfile.write(output,RATE,audio.astype('f'))
